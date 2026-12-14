import { getStripe } from '@/lib/stripe';
import { stripeWebhook } from '@/lib/stripe-webhook';

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return Response.json({ error: 'Webhook non configuré' }, { status: 500 });
  return stripeWebhook(request, stripe, secret);
}
