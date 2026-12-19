import { Directory, Rates } from '@/components/site/markets';
import { ServicesIndex } from '@/components/services/services-index';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/services',
  title: 'Expertises du studio digital en Haute-Savoie — OKKO Digital',
  description:
    'Logiciels, sites internet, référencement Google ou automatisation. Découvrez les quatre expertises du studio et choisissez celle qui répond à votre besoin.',
});
export default function Services() {
  return (
    <>
      <ServicesIndex standalone />
      <Rates />
      <Directory />
    </>
  );
}
