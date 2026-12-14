import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          Le numérique, <span>à votre mesure.</span>
        </h1>
        <p>
          Nous créons votre site internet et gérons votre fiche Google pour attirer des clients. Nous
          développons vos logiciels sur mesure et intégrons l’IA pour automatiser vos tâches.
        </p>
        <div className="actions">
          <Link prefetch={false} className="action" href="/contact">
            Parler de mon projet
          </Link>
          <a className="under" href="#expertises">
            Nos expertises
          </a>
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
