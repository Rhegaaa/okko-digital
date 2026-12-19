import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';
import { headers } from 'next/headers';
import { live, testDatabase } from '@/lib/environment';
import './studio.css';
import { SITE } from '@/lib/constants';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const ga = live ? process.env.NEXT_PUBLIC_GA_ID : testDatabase ? process.env.OKKO_TEST_GA_ID : undefined;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: 'OKKO Digital',
        url: SITE.url,
        email: SITE.email,
        telephone: SITE.phone,
        areaServed: ['Haute-Savoie', 'Genève'],
        slogan: SITE.tagline,
        logo: SITE.url + '/images/okko-encadre.png',
        founder: { '@type': 'Person', name: 'Lorenzo Catenaccio', jobTitle: 'Fondateur' },
        address: {
          '@type': 'PostalAddress',
          postalCode: '74520',
          addressLocality: 'Savigny',
          addressRegion: 'Haute-Savoie',
          addressCountry: 'FR',
        },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE.url}/#service`,
        name: 'OKKO Digital',
        url: SITE.url,
        email: SITE.email,
        description:
          'Studio indépendant de création de logiciels, sites internet et automatisations pour artisans, commerces et PME en Haute-Savoie.',
        image: `${SITE.url}/images/partage.webp`,
        parentOrganization: { '@id': `${SITE.url}/#organization` },
        areaServed: ['Haute-Savoie', 'Genevois', 'Saint-Julien-en-Genevois', 'Annemasse', 'Annecy'],
        knowsAbout: [
          'Fiche Google Business Profile',
          'Création de sites web',
          'Automatisation',
          'Logiciels métier sur mesure',
        ],
        address: {
          '@type': 'PostalAddress',
          postalCode: '74520',
          addressLocality: 'Savigny',
          addressRegion: 'Haute-Savoie',
          addressCountry: 'FR',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: SITE.url,
        name: 'OKKO Digital',
        publisher: { '@id': `${SITE.url}/#organization` },
        inLanguage: 'fr-FR',
      },
    ],
  };
  return (
    <div className="studio">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <SiteHeader />
      <main id="contenu">{children}</main>
      <SiteFooter ga={ga && /^G-[A-Z0-9]+$/.test(ga) && ga !== 'G-XXXXXXXXXX' ? ga : undefined} />
      <script
        nonce={nonce}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
