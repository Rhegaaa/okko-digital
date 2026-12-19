import { markets } from '@/lib/markets';
import { SITE } from '@/lib/constants';
import { SERVICES } from '@/lib/services-data';
import { SEO_PAGES } from '@/lib/seo-pages-data';
import { publishedGrowth } from '@/lib/growthpilot/public';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const articles = await publishedGrowth();
  return [
    '/',
    '/services',
    '/guides',
    ...markets.map((p) => '/' + p.slug),
    ...SEO_PAGES.map((page) => page.path),
    ...articles.map((row) => '/guides/' + row.slug),
    '/realisations',
    '/a-propos',
    '/contact',
    ...SERVICES.map((s) => '/services/' + s.slug),
  ].map((path) => ({ url: SITE.url + path }));
}
