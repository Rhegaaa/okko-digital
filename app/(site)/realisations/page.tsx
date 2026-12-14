import { Examples, Showcase } from '@/components/site/showcase';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/realisations',
  title: 'Démonstrations de logiciels et automatisations — OKKO Digital',
  description:
    'Essayez un planning de tournée et préparez des relances de devis. Deux exemples interactifs imaginés par le studio OKKO Digital avec des données fictives.',
});
export default function Page() {
  return (
    <>
      <div className="wrap page-title">
        <h1>Démonstrations</h1>
        <p className="intro">
          Essayez les outils avec des données fictives. Vous pouvez tout modifier, puis recommencer en
          rechargeant la page.
        </p>
      </div>
      <Examples full />
      <Showcase />
    </>
  );
}
