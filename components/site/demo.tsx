'use client';
import { useState } from 'react';
import { CalendarDays, Check, Clock3, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

const days = [
  [
    ['08:00', 'Maintenance', 'Savigny'],
    ['09:30', 'Diagnostic', 'Viry'],
    ['11:00', 'Pose', 'Valleiry'],
    ['14:00', 'Entretien', 'Annecy'],
    ['16:30', 'Réglage', 'Annecy'],
  ],
  [
    ['08:30', 'Installation', 'Annemasse'],
    ['10:00', 'Réglage', 'Gaillard'],
    ['13:30', 'Entretien', 'Archamps'],
    ['16:00', 'Diagnostic', 'Viry'],
  ],
  [
    ['09:00', 'Visite technique', 'Annecy'],
    ['11:30', 'Dépannage', 'Cranves-Sales'],
    ['14:00', 'Installation', 'Bonne'],
  ],
];
const dates = ['Lun. 12 oct.', 'Mar. 13 oct.', 'Mer. 14 oct.'];
export function Dashboard() {
  const [day, setDay] = useState(1);
  const [counts, setCounts] = useState([3, 2, 0]);
  const count = counts[day];
  const list = days[day];
  const total = list.length;
  const running = Number(total > count);
  const metrics = [
    ['Prévues', total, CalendarDays],
    ['Terminées', count, Check],
    ['En cours', running, Clock3],
  ] as const;
  return (
    <section className="dashboard" aria-label="Planning fictif">
      <div className="dash-top">
        <h3>Interventions</h3>
        <div>
          <button aria-label="Jour précédent" disabled={!day} onClick={() => setDay(day - 1)}>
            <ChevronLeft />
          </button>
          <strong aria-live="polite">{dates[day]}</strong>
          <button aria-label="Jour suivant" disabled={day === 2} onClick={() => setDay(day + 1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="stats" aria-live="polite">
        {metrics.map(([label, value, Icon]) => (
          <div key={label}>
            <Icon />
            <b>{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="progression">
        <span style={{ width: (100 * count) / total + '%' }} />
        <i style={{ width: (100 * running) / total + '%' }} />
      </div>
      <table>
        <caption className="sr-only">Tournée du {dates[day]}</caption>
        <thead>
          <tr>
            <th>Heure</th>
            <th>Prestation</th>
            <th>Lieu</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {list.map(([time, job, city], i) => (
            <tr key={time}>
              <td>{time}</td>
              <td>
                {job}
                <small>{city}</small>
              </td>
              <td>{city}</td>
              <td>
                <span className={count > i ? 'done' : count === i ? 'running' : ''}>
                  {count > i ? 'Terminée' : count === i ? 'En cours' : 'Planifiée'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="dash-bottom">
        <button onClick={() => setCounts([3, 2, 0])} aria-label="Réinitialiser la tournée">
          <RotateCcw />
        </button>
        {running ? (
          <button className="mini" onClick={() => setCounts(counts.map((v, i) => (i === day ? v + 1 : v)))}>
            Terminer l’intervention de {list[count][0]}
          </button>
        ) : (
          <strong role="status">Tournée terminée</strong>
        )}
      </div>
    </section>
  );
}

export function Reminder() {
  const [delay, change] = useState(7);
  const [preview, setPreview] = useState(false);
  const quotes = [
    ['D-408', 12, 'En attente'],
    ['D-411', 8, 'Accepté'],
    ['D-419', 5, 'En attente'],
    ['D-423', 2, 'En attente'],
  ] as const;
  const follow = quotes.filter(([, days, status]) => status === 'En attente' && days >= delay);
  return (
    <section className="dashboard reminders" aria-label="Simulation de relance">
      <label>
        Relancer après{' '}
        <select
          value={delay}
          onChange={(e) => {
            change(Number(e.target.value));
            setPreview(false);
          }}
        >
          {[2, 5, 7, 14].map((d) => (
            <option key={d} value={d}>
              {d} jours
            </option>
          ))}
        </select>
      </label>
      {quotes.map(([ref, age, status]) => (
        <div className="quote" key={ref}>
          <strong>{ref}</strong>
          <span>Il y a {age} jours</span>
          <span>{status === 'Accepté' ? status : age >= delay ? 'À relancer' : status}</span>
        </div>
      ))}
      <button
        className="mini"
        disabled={!follow.length}
        onClick={() => setPreview(!preview)}
        aria-expanded={preview}
      >
        {preview ? 'Masquer les brouillons' : 'Préparer les relances (' + follow.length + ')'}
      </button>
      <div aria-live="polite">
        {!follow.length && <p>Aucun devis à relancer pour ce délai.</p>}
        {preview &&
          follow.map(([ref]) => (
            <p key={ref}>
              Bonjour, avez-vous pu consulter le devis {ref} ? Je reste disponible pour en discuter avec vous.
            </p>
          ))}
      </div>
    </section>
  );
}
