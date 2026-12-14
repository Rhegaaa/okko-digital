import Link from 'next/link';
import { headers } from 'next/headers';
import { SITE } from '@/lib/constants';
import { getSeoPage, type SeoPage } from '@/lib/seo-pages-data';
import { articleSchema, SOURCES } from '@/lib/growthpilot/content';
import type { growthBySlug } from '@/lib/growthpilot/public';

type Reading = Pick<SeoPage, 'heading' | 'intro' | 'sections' | 'faq' | 'related'>;
export function SeoPageView({ page, children }: { page: Reading; children?: React.ReactNode }) {
  return (
    <article className="wrap legal reading">
      <Link href="/guides">Les guides Google</Link>
      <h1>{page.heading}</h1>
      <p className="intro">{page.intro}</p>
      {page.sections.map((s, i) => (
        <section key={i}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p, j) => (
            <p key={j}>{p}</p>
          ))}
          {!!s.items?.length && (
            <ul>
              {s.items.map((item, k) => (
                <li key={k}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {children}
      {!!page.faq.length && (
        <section>
          <h2>Questions fréquentes</h2>
          {page.faq.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </section>
      )}
      <h2>Pour aller plus loin</h2>
      {page.related.map((path) => {
        const target = getSeoPage(path);
        return target ? (
          <p key={path}>
            <Link href={target.path}>{target.title.split(' |')[0]}</Link>
          </p>
        ) : null;
      })}
      <p>
        <Link href="/services/presence-locale">Notre accompagnement sur Google</Link>
      </p>
      <p>
        <Link href="/contact?projet=PRESENCE_LOCALE" data-growth-cta>
          Demander un diagnostic de ma fiche
        </Link>
      </p>
    </article>
  );
}

export async function GrowthArticleView({
  row,
}: {
  row: NonNullable<Awaited<ReturnType<typeof growthBySlug>>>;
}) {
  const a = articleSchema.parse(row.body);
  const sources = SOURCES.filter((s) => a.sections.some((section) => section.sourceIds.includes(s.id)));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: SITE.url + '/guides/' + row.slug,
    datePublished: row.publishedAt?.toISOString(),
    dateModified: row.updatedAt.toISOString(),
    inLanguage: 'fr-FR',
    author: { '@id': SITE.url + '/#organization' },
    publisher: { '@id': SITE.url + '/#organization' },
    citation: sources.map((s) => s.url),
  };
  return (
    <SeoPageView page={{ ...a, heading: a.title, related: [row.opportunity.commercialPath] }}>
      <h2>Points à vérifier</h2>
      <ul>
        {a.checklist.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <h2>Sources</h2>
      {sources.map((s) => (
        <p key={s.id}>
          <a href={s.url}>{s.title}</a>
        </p>
      ))}
      <p>
        Mis à jour le{' '}
        {row.updatedAt.toLocaleDateString('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' })}
      </p>
      <script
        type="application/ld+json"
        nonce={(await headers()).get('x-nonce') ?? undefined}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </SeoPageView>
  );
}
