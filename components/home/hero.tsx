'use client';
import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  MessageCircleMore,
  Monitor,
  PanelsTopLeft,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { WebExample } from '@/components/site/web-example';

const slides = [
  [
    'Le numérique,',
    'à votre mesure.',
    <>
      En Haute‑Savoie, notre studio crée votre <strong>site internet</strong> et gère votre{' '}
      <strong>fiche Google</strong> pour attirer des clients. Nous développons vos{' '}
      <strong>logiciels sur mesure</strong> et intégrons <strong>l’IA</strong> à vos outils pour automatiser
      les tâches répétitives.
    </>,
    'Parler de mon projet',
    '/contact',
    MessageCircleMore,
  ],
  [
    'Du devis',
    'au chantier.',
    'Un rendez-vous change ? Modifiez le planning une seule fois. Le technicien voit le nouvel horaire sur son téléphone et vous évitez les appels en chaîne.',
    'Tester la démo',
    '/realisations',
    PanelsTopLeft,
  ],
  [
    'Votre travail,',
    'en images.',
    'Un futur client découvre vos réalisations, vérifie que vous intervenez chez lui et vous demande un devis depuis son téléphone.',
    'Créer mon site',
    '/services/sites-web',
    Monitor,
  ],
] as const;

export function Hero() {
  const [index, show] = useState(0);
  const [title, end, body, label, href, Icon] = slides[index];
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
              <span className="action-icon">
                <Icon aria-hidden="true" />
              </span>
              {label}
            </Link>
            <a className="explore" href="#expertises">
              <LayoutGrid aria-hidden="true" />
              Nos expertises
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
            <i>
              <b style={{ transform: `translateX(${index * 100}%)` }} />
            </i>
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
