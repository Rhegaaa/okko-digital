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
export default async function Page({ searchParams }: { searchParams: Promise<{ projet?: string }> }) {
  const { projet } = await searchParams;
  return (
    <div className="wrap split contact-page">
      <div>
        <h1>Parlons de votre projet.</h1>
        <p className="intro">
          Dites-nous ce qui vous prend du temps ou ce que vos clients ne trouvent pas. Lorenzo vous répondra
          pour préciser vos priorités et préparer un devis.
        </p>
        <a className="under" href={'mailto:' + SITE.email}>
          {SITE.email}
        </a>
      </div>
      <ContactForm key={projet} initial={projet} preview={isolated} />
    </div>
  );
}
