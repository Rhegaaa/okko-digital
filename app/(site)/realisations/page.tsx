import { WebExamples } from '@/components/site/web-examples';
import Link from 'next/link';
import { Examples, Showcase } from '@/components/site/showcase';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/realisations',
  title: 'Démos de sites, logiciels et automatisations — OKKO Digital',
  description:
    'Testez trois maquettes de sites, un planning d’intervention et la relance de devis. Exemples interactifs avec des données fictives.',
});
export default function Page() {
  return (
    <>
      <div className="wrap page-title">
        <h1>Démonstrations.</h1>
        <p className="intro">
          Explorez un site, organisez une tournée ou préparez vos relances avec des données fictives.
        </p>
      </div>
      <WebExamples />
      <section className="wrap related">
        <h2>Votre commerce sur Google</h2>
        <p>
          Une fiche présente la boutique ouverte le lundi, mais son site indique une fermeture. Voici comment
          vérifier les informations qui guident les clients jusqu’à votre porte.
        </p>
        <Link className="under" href="/audit-fiche-google">
          Voir le déroulement du diagnostic
        </Link>
      </section>
      <Examples />
      <Showcase />
    </>
  );
}
