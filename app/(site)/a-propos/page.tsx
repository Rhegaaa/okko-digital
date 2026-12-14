import Link from 'next/link';
import Image from 'next/image';
import { Mail } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/a-propos',
  title: 'Le studio indépendant à Savigny — OKKO Digital',
  description:
    'Rencontrez Lorenzo Catenaccio et découvrez comment OKKO Digital accompagne les artisans, commerçants et PME du Genevois et de Haute-Savoie.',
});
export default function Studio() {
  return (
    <article className="wrap">
      <div className="split">
        <div>
          <h1>Le studio en Haute‑Savoie.</h1>
          <p className="intro">
            Je suis Lorenzo Catenaccio, fondateur d’OKKO Digital à Savigny. Je conçois des sites et des
            logiciels pour les artisans, les commerces et les PME.
          </p>
          <p>
            Vous échangez directement avec moi, du premier croquis à la mise en service. Vous pouvez essayer
            une maquette et corriger le parcours avant que je développe l’ensemble. Je travaille dans le
            Genevois, autour de Saint-Julien-en-Genevois, d’Annemasse et d’Annecy, ainsi qu’à distance.
          </p>
          <Link className="action" href="/contact">
            <span className="action-icon">
              <Mail aria-hidden="true" />
            </span>
            Écrire à Lorenzo
          </Link>
        </div>
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/relief-small.webp" />
          <Image
            className="photo"
            unoptimized
            src="/images/relief.webp"
            alt="Illustration du relief alpin prolongé par un maillage numérique"
            width={1706}
            height={922}
          />
        </picture>
      </div>
      <div className="story">
        <h2>Comment se passe un projet ?</h2>
        <div>
          <section>
            <h3>Un premier échange</h3>
            <p>
              Montrez-moi une demande récente ou un geste que vous répétez chaque jour. Nous identifions
              ensemble ce qui prend du temps et ce qu’il faut conserver.
            </p>
          </section>
          <section>
            <h3>Une proposition chiffrée</h3>
            <p>
              Je précise le périmètre, le calendrier, le prix et les éventuels frais récurrents. Si une
              adaptation de votre outil suffit, nous commençons par là.
            </p>
          </section>
          <section>
            <h3>Un essai avec votre équipe</h3>
            <p>
              Vous testez une première version sur des cas concrets. Nous vérifions les exceptions, comme une
              annulation de dernière minute ou un devis modifié.
            </p>
          </section>
          <section>
            <h3>La prise en main</h3>
            <p>
              Nous vérifions ensemble la livraison, les accès et les sauvegardes. Je vous explique comment
              utiliser la solution et nous définissons le suivi dont vous avez besoin.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
