import { SITE } from '@/lib/constants';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          Sites web et logiciels <span>en Haute-Savoie et à Genève.</span>
        </h1>
        <p>
          Je suis Lorenzo, fondateur d’OKKO Digital à Savigny. J’aide les artisans et les PME à recevoir des
          demandes de devis, à se faire connaître sur Google et à automatiser leur suivi client.
        </p>
        <div className="actions">
          <Link prefetch={false} className="action" href="/contact">
            Demander un devis
          </Link>
          <a className="under" href={'tel:' + SITE.phone}>
            {SITE.phoneLabel}
          </a>
          <Link className="under" href="/services#tarifs">
            Voir les tarifs
          </Link>
        </div>
        <div className="hero-extras">
          <Link className="under" href="/realisations#sites">
            Essayer les démos
          </Link>
          <Link className="under" href="/contact?rappel=oui">
            Être rappelé
          </Link>
        </div>
      </div>
      <figure>
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/studio-small.webp" />
          <Image
            unoptimized
            fetchPriority="high"
            loading="eager"
            src="/images/studio.webp"
            width={1536}
            height={1024}
            alt="Site d’architecture sur ordinateur et planning d’interventions sur téléphone"
          />
        </picture>
        <figcaption>Maquettes fictives de site et de logiciel métier</figcaption>
      </figure>
    </section>
  );
}
