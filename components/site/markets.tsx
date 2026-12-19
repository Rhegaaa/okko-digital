import Link from 'next/link';
import { headers } from 'next/headers';
import { SITE } from '@/lib/constants';
import { markets, type Market } from '@/lib/markets';
import { SERVICES, getService } from '@/lib/services-data';

export function ContactLinks({
  type = '',
  subject = 'Mon projet',
  quote = false,
}: {
  type?: string;
  subject?: string;
  quote?: boolean;
}) {
  const path = '/contact?projet=' + (type || 'AUTRE');
  return (
    <div className="reach">
      {quote && (
        <Link className="action" href={path}>
          Demander un devis
        </Link>
      )}
      <a className="under" href={'tel:' + SITE.phone}>
        {SITE.phoneLabel}
      </a>
      <a className="under" href={'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subject)}>
        {SITE.email}
      </a>
      <Link className="under" href={path + '&rappel=oui'}>
        Être rappelé
      </Link>
    </div>
  );
}

export function MarketLinks({ service, exclude }: { service: string; exclude?: string }) {
  return (
    <ul className="market-links">
      {markets
        .filter((p) => p.service === service && p.slug !== exclude)
        .map((p) => (
          <li key={p.slug}>
            <Link prefetch={false} href={'/' + p.slug}>
              {p.title}
            </Link>
          </li>
        ))}
    </ul>
  );
}
export function Rates() {
  return (
    <section className="wrap rates" id="tarifs">
      <h2>Quel budget prévoir ?</h2>
      <p>
        Prix de départ indicatifs pour la France et la Suisse. Le devis précise le périmètre, les délais,
        l’hébergement et les éventuels frais de licence avant tout engagement.
      </p>
      {[
        [
          'Site vitrine',
          '690 €',
          '990 CHF',
          'Une page, vos textes et images, adaptation mobile et formulaire.',
        ],
        [
          'Site professionnel',
          '1 190 €',
          '1 690 CHF',
          'Jusqu’à cinq pages, présentation de vos réalisations et prise de contact.',
        ],
        ['Fiche Google', '199 €', '290 CHF', 'Diagnostic et corrections convenues pour un établissement.'],
        [
          'Automatisation',
          '390 €',
          '590 CHF',
          'Une tâche répétitive avec une règle simple et un essai sur données fictives.',
        ],
        [
          'Maintenance',
          '39 €/mois',
          '59 CHF/mois',
          'Suivi technique facultatif, selon la technologie et les interventions prévues.',
        ],
      ].map(([label, eu, ch, info]) => (
        <div className="rate" key={label}>
          <div>
            <h3>{label}</h3>
            <p>{info}</p>
          </div>
          <strong>{eu}</strong>
          <strong>{ch}</strong>
        </div>
      ))}
      <p>Logiciels métier, intégrations, rédaction et commerce en ligne sur devis.</p>
      <ContactLinks quote />
    </section>
  );
}
export function Directory() {
  return (
    <section className="wrap directory" id="projets">
      <h2>Votre projet en pratique</h2>
      <div className="groups">
        {SERVICES.map((s) => (
          <div key={s.slug}>
            <h3>
              <Link href={'/services/' + s.slug}>{s.name}</Link>
            </h3>
            <MarketLinks service={s.slug} />
          </div>
        ))}
      </div>
    </section>
  );
}
export async function MarketPage({ page: p }: { page: Market }) {
  const s = getService(p.service)!;
  const url = SITE.url + '/' + p.slug;
  const parent = '/services/' + s.slug;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: p.title,
        url,
        description: p.description,
        areaServed: p.area,
        provider: { '@id': SITE.url + '/#organization' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          ['Accueil', '/'],
          [s.name, parent],
          [p.title, '/' + p.slug],
        ].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + path })),
      },
    ],
  };
  return (
    <article className="market">
      <header className="wrap leadin">
        <Link className="under" href={parent}>
          {s.name}
        </Link>
        <h1>{p.title}</h1>
        <p className="intro">{p.intro}</p>
        <ContactLinks type={s.serviceType} subject={p.title} quote />
      </header>
      <div className="market-body">
        <div className="wrap story">
          <aside>
            <small>Exemple fictif</small>
            <h2>{p.example}</h2>
            <p>{p.caseText}</p>
            <Link
              className="under"
              href={
                s.slug === 'automatisation'
                  ? '/realisations#relances'
                  : s.slug === 'sites-web'
                    ? '/realisations#sites'
                    : '/realisations'
              }
            >
              Explorer les démonstrations
            </Link>
          </aside>
          <div>
            <section>
              <h2>{p.first}</h2>
              <p>{p.firstText}</p>
            </section>
            <section>
              <h2>{p.second}</h2>
              <p>{p.secondText}</p>
            </section>
            <details>
              <summary>{p.question}</summary>
              <p>{p.answer}</p>
            </details>
            <Link className="under" href="/services#tarifs">
              Consulter les tarifs
            </Link>
          </div>
        </div>
      </div>
      <nav className="wrap related" aria-label="Autres projets">
        <h2>À découvrir aussi</h2>
        <MarketLinks service={p.service} exclude={p.slug} />
      </nav>
      <script
        type="application/ld+json"
        nonce={(await headers()).get('x-nonce') ?? undefined}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </article>
  );
}
