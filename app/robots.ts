import { SITE } from '@/lib/constants';
export default function robots() {
  const preview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
  return preview
    ? { rules: { userAgent: '*', disallow: '/' } }
    : {
        rules: { userAgent: '*', allow: '/', disallow: ['/control', '/api'] },
        sitemap: SITE.url + '/sitemap.xml',
      };
}
