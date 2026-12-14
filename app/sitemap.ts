import { SITE } from '@/lib/constants';
import { SERVICES } from '@/lib/services-data';
export default function sitemap() {
  return [
    '/',
    '/services',
    '/realisations',
    '/a-propos',
    '/contact',
    ...SERVICES.map((s) => '/services/' + s.slug),
  ].map((path) => ({ url: SITE.url + path }));
}
