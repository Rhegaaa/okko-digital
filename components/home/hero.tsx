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
    'OKKO Digital est un studio indépendant en Haute‑Savoie. Nous créons des sites pour attirer de nouveaux clients et des logiciels pour gérer vos devis et vos plannings.',
    'Parler de mon projet',
    '/contact',
  ],
  [
    'Du devis',
    'au chantier.',
    'Un rendez-vous change ? Modifiez le planning une seule fois. Le technicien voit le nouvel horaire sur son téléphone et vous évitez les appels en chaîne.',
    'Tester la démo',
    '/realisations',
  ],
  [
    'Votre travail,',
    'en images.',
    'Un futur client découvre vos réalisations, vérifie que vous intervenez chez lui et vous demande un devis depuis son téléphone.',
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
          <source media="(max-width: 700px)" srcSet="/images/studio-small.webp" />
          <Image
            unoptimized
            fetchPriority="high"
            src="/images/studio.webp"
            width={1536}
            height={1024}
            alt="Maquettes fictives d’un site d’architecture sur ordinateur et d’un planning de tournée sur téléphone"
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
        {index === 0 && <span className="demo-caption">Maquettes fictives</span>}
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
