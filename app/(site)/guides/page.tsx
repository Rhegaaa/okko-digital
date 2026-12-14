import { publishedGrowth } from '@/lib/growthpilot/public';
import Link from 'next/link';
import { SEO_PAGES } from '@/lib/seo-pages-data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  path: '/guides',
  title: 'Guides pratiques pour votre fiche Google — OKKO Digital',
  description:
    'Des conseils pour optimiser votre fiche Google Business Profile, tenir vos horaires à jour, demander des avis et répondre aux commentaires de vos clients.',
});
export default async function GuidesPage() {
  const articles = await publishedGrowth();
  const pages = [
    ...SEO_PAGES.filter((p) => p.kind === 'guide'),
    ...articles.map((a) => ({ path: '/guides/' + a.slug, heading: a.title, description: a.description })),
  ];
  return (
    <article className="wrap legal reading">
      <h1>Les guides Google.</h1>
      <p className="intro">
        Des conseils pratiques pour gérer votre fiche, garder vos informations à jour et répondre à vos
        clients.
      </p>
      {pages.map((page) => (
        <section key={page.path}>
          <h2>
            <Link prefetch={false} href={page.path}>
              {page.heading}
            </Link>
          </h2>
          <p>{page.description}</p>
        </section>
      ))}
      <h2>Nos services Google</h2>
      {SEO_PAGES.filter((p) => p.kind === 'service').map((p) => (
        <p key={p.path}>
          <Link href={p.path}>{p.title.split(' |')[0]}</Link>
        </p>
      ))}
    </article>
  );
}
