import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { prisma } from '@/lib/db';
import { upsertSubscriptionFromStripe, upsertPaymentFromInvoice } from '@/lib/stripe';

import { formatEuro } from '@/lib/constants';

export async function stripeWebhook(request: Request, stripe: Stripe, secret: string) {
  const signature = request.headers.get('stripe-signature');
  if (!signature) return NextResponse.json({ error: 'Signature manquante' }, { status: 400 });

  let event: Stripe.Event;
  try {
    const raw = await request.text();
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return NextResponse.json({ error: 'Signature invalide' }, { status: 400 });
  }

  try {
    const checkout = event.type === 'checkout.session.completed' ? event.data.object : null;
    const subId =
      typeof checkout?.subscription === 'string' ? checkout.subscription : checkout?.subscription?.id;
    const subscription = subId ? await stripe.subscriptions.retrieve(subId) : null;
    await prisma.$transaction(async (tx) => {
      await tx.stripeEvent.create({ data: { id: event.id, type: event.type } });
      const createNotification = (data: { type: string; title: string; message: string; link: string }) =>
        tx.notification.create({ data });
      switch (event.type) {
        case 'checkout.session.completed': {
          const session = event.data.object as Stripe.Checkout.Session;
          if (subscription) await upsertSubscriptionFromStripe(subscription, tx);
          await createNotification({
            type: 'stripe',
            title: 'Nouveau paiement Stripe',
            message: `Session finalisée${session.customer_details?.email ? ` — ${session.customer_details.email}` : ''}${session.amount_total ? ` — ${formatEuro(session.amount_total)}` : ''}`,
            link: '/control/abonnements',
          });
          break;
        }
        case 'customer.subscription.created':
        case 'customer.subscription.updated': {
          const sub = event.data.object as Stripe.Subscription;
          await upsertSubscriptionFromStripe(sub, tx);
          if (sub.cancel_at_period_end) {
            await createNotification({
              type: 'stripe',
              title: 'Résiliation programmée',
              message: `Abonnement ${sub.id} se terminera en fin de période.`,
              link: '/control/abonnements',
            });
          }
          break;
        }
        case 'customer.subscription.deleted': {
          const sub = event.data.object as Stripe.Subscription;
          await upsertSubscriptionFromStripe(sub, tx);
          await createNotification({
            type: 'stripe',
            title: 'Abonnement résilié',
            message: `Abonnement ${sub.id} terminé.`,
            link: '/control/abonnements',
          });
          break;
        }
        case 'invoice.paid':
        case 'invoice.payment_succeeded': {
          const inv = event.data.object as Stripe.Invoice;
          await upsertPaymentFromInvoice(inv, tx);
          break;
        }
        case 'invoice.payment_failed': {
          const inv = event.data.object as Stripe.Invoice;
          await upsertPaymentFromInvoice(inv, tx);
          await createNotification({
            type: 'alerte',
            title: 'Échec de paiement',
            message: `Facture ${inv.number ?? inv.id} — ${formatEuro(inv.amount_due ?? 0)}${inv.customer_email ? ` — ${inv.customer_email}` : ''}`,
            link: '/control/finances',
          });
          break;
        }
        default:
          break;
      }
    });
  } catch {
    // Acknowledge only events whose effects have committed, including concurrent duplicates.
    const committed = await prisma.stripeEvent.findUnique({ where: { id: event.id } }).catch(() => null);
    if (committed) return NextResponse.json({ received: true, duplicate: true });
    console.error('stripe.processing.failed', event.type);
    return NextResponse.json({ error: 'Traitement différé' }, { status: 503 });
  }
  return NextResponse.json({ received: true });
}
