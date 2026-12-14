import Link from 'next/link';
import { SITE } from '@/lib/constants';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/mentions-legales',
  title: 'Mentions légales — OKKO Digital',
  description:
    'Éditeur du site OKKO Digital, direction de publication, hébergement et droits de propriété intellectuelle.',
  noindex: true,
});
export default function Page() {
  return (
    <article className="wrap legal">
      <h1>Mentions légales</h1>
      <h2>Éditeur</h2>
      <p>
        Lorenzo Catenaccio, entrepreneur individuel (EI) sous le régime de la micro-entreprise, exerce sous le
        nom commercial OKKO Digital.
      </p>
      <p>
        {SITE.legal.address}
        <br />
        <a href={'mailto:' + SITE.email}>{SITE.email}</a>
      </p>
      <p>
        SIREN {SITE.legal.siren}
        <br />
        SIRET {SITE.legal.siret}
      </p>
      <p>Lorenzo Catenaccio assure la direction de la publication.</p>
      <h2>Hébergement</h2>
      <p>
        {SITE.legal.host}. <a href="https://vercel.com/contact">Contacter Vercel</a>.
      </p>
      <h2>Contenus et démonstrations</h2>
      <p>
        Les textes, images, interfaces et marques restent la propriété de leurs titulaires respectifs. Les
        données des démonstrations sont fictives. Elles ne décrivent ni des entreprises clientes ni des
        résultats obtenus.
      </p>
      <h2>Vie privée</h2>
      <p>
        Consultez notre <Link href="/confidentialite">politique de confidentialité</Link> et les informations
        sur les <Link href="/cookies">cookies</Link>.
      </p>
    </article>
  );
}
