'use client';
import { useState } from 'react';
import { MapPin, Search } from 'lucide-react';

export function LocalSearch() {
  const [detail, show] = useState(true);
  return (
    <section className="dashboard local-search" aria-label="Exemple fictif de résultat de recherche locale">
      <div>
        <Search /> Menuisier à Saint-Julien-en-Genevois
      </div>
      <h3>Atelier du Faubourg</h3>
      <p aria-live="polite">{detail ? 'Menuiserie sur mesure · Placards, portes et escaliers' : 'Artisan'}</p>
      <div>
        <MapPin />
        {detail ? 'Saint-Julien-en-Genevois et alentours' : 'Haute-Savoie'}
      </div>
      <p>
        {detail
          ? 'Du lundi au vendredi de 8 h à 18 h. Devis à domicile sur rendez-vous.'
          : 'Horaires non renseignés.'}
      </p>
      <button className="mini" onClick={() => show(!detail)}>
        {detail ? 'Voir la fiche initiale' : 'Voir la fiche complétée'}
      </button>
    </section>
  );
}
