'use client';
import { useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { WebExample } from '@/components/site/web-example';

const slides = [
  [
    'Le numérique,',
    'à votre mesure.',
    'Studio digital indépendant en Haute-Savoie, nous créons vos logiciels et sites internet, améliorons votre visibilité et automatisons vos tâches.',
    'Parler de mon projet',
    '/contact',
  ],
  [
    'Du devis',
    'au chantier.',
    'Un planning partagé, des interventions à jour et les coordonnées de chaque client sous la main. Essayez notre exemple de logiciel métier.',
    'Tester la démo',
    '/realisations',
  ],
  [
    'Votre travail,',
    'en images.',
    'Votre site présente vos projets et invite vos futurs clients à vous contacter, depuis leur bureau ou leur téléphone.',
    'Créer mon site',
    '/services/sites-web',
  ],
];

export function Hero() {
  const [index, show] = useState(0);
  const [title, end, body, label, href] = slides[index];
  return (
    <section className={'hero slide-' + index} aria-label="À la une">
      {index === 0 && (
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/relief-small.webp" />
          <Image
            unoptimized
            fetchPriority="high"
            src="/images/relief.webp"
            width={1706}
            height={922}
            alt=""
          />
        </picture>
      )}
      <div className="wrap landscape">
        <div className="pitch" aria-live="polite">
          <h1>
            {title}
            <br />
            <span>{end}</span>
          </h1>
          <p>{body}</p>
          <div className="actions">
            <Link prefetch={false} className="action sand" href={href}>
              {label}
              <ArrowUpRight />
            </Link>
            <a className="under" href="#expertises">
              Nos expertises
              <ArrowDown />
            </a>
          </div>
        </div>
        {index > 0 && (
          <div className="featured-demo">
            {index === 1 ? (
              <figure>
                <Image
                  src="/images/interventions.webp"
                  width={1154}
                  height={867}
                  alt="Aperçu du planning des interventions avec suivi des statuts"
                  unoptimized
                  loading="eager"
                />
                <figcaption>Démonstration conceptuelle · Données fictives</figcaption>
              </figure>
            ) : (
              <WebExample />
            )}
          </div>
        )}
        <div className="controls">
          <span aria-hidden>
            0{index + 1}
            <i />
            03
          </span>
          <button aria-label="Diapositive précédente" onClick={() => show((index + 2) % 3)}>
            <ChevronLeft />
          </button>
          <button aria-label="Diapositive suivante" onClick={() => show((index + 1) % 3)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
