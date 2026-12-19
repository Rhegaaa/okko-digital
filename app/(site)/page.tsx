import { Hero } from '@/components/home/hero';
import { ServicesIndex } from '@/components/services/services-index';
import { StudioLandscape } from '@/components/site/studio-landscape';
import { Showcase } from '@/components/site/showcase';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  path: '/',
  title: 'Sites web et logiciels en Haute-Savoie et à Genève | OKKO Digital',
  description:
    'Logiciels sur mesure, sites internet, visibilité Google et automatisation pour artisans, commerces et PME du Genevois, d’Annemasse à Genève.',
});
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesIndex />
      <Showcase limit={2} />
      <StudioLandscape />
    </>
  );
}
