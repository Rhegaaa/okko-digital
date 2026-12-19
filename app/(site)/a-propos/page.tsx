import { StudioLandscape } from '@/components/site/studio-landscape';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/a-propos',
  title: 'Le studio indépendant à Savigny — OKKO Digital',
  description:
    'Rencontrez Lorenzo Catenaccio et découvrez comment OKKO Digital accompagne les artisans, commerçants et PME du Genevois et de Haute-Savoie.',
});
export default function Studio() {
  return (
    <article>
      <StudioLandscape detail />
      <div className="wrap story">
        <h2>Votre projet, étape par étape.</h2>
        <div>
          <section>
            <h3>Du chantier au bureau</h3>
            <p>
              Avant de créer OKKO, j’ai obtenu mon CFC suisse d’installateur en chauffage. Quand je prépare un
              outil de suivi, je pense au technicien qui termine sa tournée et à la personne qui doit
              reprendre ses notes pour facturer.
            </p>
          </section>
          <section>
            <h3>Un premier échange</h3>
            <p>
              Nous partons d’une difficulté concrète. Je me déplace dans le Genevois, autour de
              Saint-Julien-en-Genevois, d’Annemasse et d’Annecy. Nous pouvons aussi travailler à distance.
            </p>
          </section>
          <section>
            <h3>Un devis détaillé</h3>
            <p>
              Je précise le prix, les délais et les éventuels frais récurrents. Si une adaptation de votre
              outil suffit, je vous le dis.
            </p>
          </section>
          <section>
            <h3>Une maquette à essayer</h3>
            <p>Vous testez le parcours avec votre équipe. Vos retours guident la suite du développement.</p>
          </section>
          <section>
            <h3>La prise en main</h3>
            <p>
              Nous vérifions les accès et les sauvegardes. Je vous montre comment utiliser la solution et nous
              définissons le suivi.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
