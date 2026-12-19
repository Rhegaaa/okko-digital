'use client';
import Image from 'next/image';
import { useState } from 'react';
const cases = [
  [
    'Chauffagiste',
    'Atelier Thermique',
    'Un chauffage prêt pour l’hiver.',
    'artisan_hands.webp',
    'Entretien annuel',
    'Indiquez le modèle de la chaudière et la date de la dernière visite.',
    'Remplacement',
    'Préparez votre surface à chauffer et votre énergie actuelle.',
  ],
  [
    'Hébergement',
    'Maison des Cimes',
    'Quelques jours au grand air.',
    'chalet.webp',
    'Préparer le séjour',
    'Choisissez vos dates et précisez le nombre de voyageurs.',
    'Accès au chalet',
    'Un parking est prévu à l’entrée du chemin. Les arrivées commencent à 16 h.',
  ],
  [
    'Commerce',
    'Comptoir du Salève',
    'Les producteurs de notre vallée.',
    'relief.webp',
    'Commander un panier',
    'Choisissez un panier pour deux ou quatre et retirez-le samedi matin.',
    'Horaires du marché',
    'Retrouvez le stand le mercredi et le samedi de 8 h à 13 h.',
  ],
];
export function WebExamples() {
  const [active, set] = useState(0);
  const [label, brand, title, image, a, b, c, d] = cases[active];
  return (
    <section className="wrap websamples" id="sites">
      <h2>Trois sites à essayer</h2>
      <p>Maquettes fictives. Sélectionnez un métier puis ouvrez les rubriques pour tester la navigation.</p>
      <div className="sample-nav" role="group" aria-label="Choisir un métier">
        {cases.map(([name], i) => (
          <button type="button" key={name} aria-pressed={i === active} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div key={label} className={'sample sample-' + active} aria-live="polite">
        <Image unoptimized width={760} height={550} alt="" src={'/images/' + image} />
        <div>
          <small>{brand}</small>
          <h3>{title}</h3>
          <details>
            <summary>{a}</summary>
            <p>{b}</p>
          </details>
          <details>
            <summary>{c}</summary>
            <p>{d}</p>
          </details>
        </div>
      </div>
    </section>
  );
}
