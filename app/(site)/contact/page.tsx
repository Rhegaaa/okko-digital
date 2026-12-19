import { pageMeta } from '@/lib/seo';
import { SITE } from '@/lib/constants';
import { isolated } from '@/lib/environment';
import { ContactForm } from '@/components/site/contact-form';
export const metadata = pageMeta({
  path: '/contact',
  title: 'Contact et demande de devis — OKKO Digital',
  description:
    'Décrivez votre besoin à Lorenzo, à Savigny en Haute-Savoie. Un premier échange pour définir votre projet de site, de logiciel ou de visibilité et préparer un devis.',
});
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ projet?: string; rappel?: string }>;
}) {
  const { projet, rappel } = await searchParams;
  const callback = rappel === 'oui';
  return (
    <div className="wrap split contact-page">
      <div>
        <h1>{callback ? 'Demander un rappel' : 'Parlons de votre projet.'}</h1>
        <p className="intro">
          {callback
            ? 'Indiquez votre numéro et le moment où vous êtes disponible. Lorenzo vous rappellera pour préciser votre besoin.'
            : 'Décrivez votre besoin, votre commune et votre échéance. Lorenzo vous répondra pour préparer votre devis.'}
        </p>
        <div className="reach">
          <a className="under" href={'tel:' + SITE.phone}>
            {SITE.phoneLabel}
          </a>
          <a className="under" href={'mailto:' + SITE.email}>
            {SITE.email}
          </a>
        </div>
      </div>
      <ContactForm
        callback={callback}
        key={String(projet) + String(callback)}
        initial={projet}
        preview={isolated}
      />
    </div>
  );
}
