'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { SERVICE_OPTIONS } from '@/lib/constants';

export function ContactForm({
  initial,
  preview,
  callback = false,
}: {
  callback?: boolean;
  initial?: string;
  preview: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    if (callback) body.message = 'Rappel demandé — ' + String(body.message);
    setPending(true);
    setError('');
    setSuccess('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(18000),
      });
      const result = await response.json();
      if (response.ok && (result.ok || result.simulation)) {
        if (!result.simulation) document.dispatchEvent(new Event('okko-lead'));
        setSuccess(
          result.simulation
            ? 'Simulation réussie. Aucune donnée enregistrée, aucun e-mail envoyé.'
            : callback
              ? 'Votre demande de rappel est enregistrée.'
              : 'Merci, votre demande est enregistrée. Lorenzo vous répondra par e-mail.',
        );
      } else setError(result.error || 'Enregistrement impossible. Réessayez ou écrivez-nous directement.');
    } catch {
      setError('Nous ne pouvons pas confirmer la réception. Réessayez ou écrivez-nous par e-mail.');
    } finally {
      setPending(false);
    }
  }
  return (
    <form className="enquiry" onSubmit={send} method="post" action="/api/contact">
      {preview && (
        <p className="simulation">
          Prévisualisation · Utilisez des données fictives. Le formulaire simule l’envoi.
        </p>
      )}
      <label>
        Votre besoin
        <select
          name="projectType"
          defaultValue={SERVICE_OPTIONS.some((o) => o.value === initial) ? initial : 'AUTRE'}
        >
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.value === 'AUTRE' ? 'À définir ensemble' : o.label}
            </option>
          ))}
        </select>
      </label>
      <div className="pair">
        <label>
          Nom *<input name="name" autoComplete="name" minLength={2} maxLength={120} required />
        </label>
        <label>
          Entreprise
          <input name="company" autoComplete="organization" maxLength={160} />
        </label>
        <label>
          E-mail *
          <input type="email" name="email" autoComplete="email" spellCheck={false} required maxLength={200} />
        </label>
        <label>
          Téléphone{callback ? ' *' : ''}
          <input
            required={callback}
            minLength={callback ? 8 : undefined}
            type="tel"
            name="phone"
            autoComplete="tel"
            maxLength={40}
          />
        </label>
      </div>
      <label hidden>
        Site à laisser vide
        <input autoComplete="off" tabIndex={-1} name="website" />
      </label>
      <label>
        {callback ? 'Votre besoin et vos disponibilités *' : 'Votre projet *'}
        <textarea
          name="message"
          rows={4}
          minLength={10}
          maxLength={callback ? 4960 : 5000}
          required
          placeholder={
            callback
              ? 'Un site pour mon garage. Disponible après 14 h.'
              : 'Nous gérons nos devis sur papier et aimerions…'
          }
        />
      </label>
      <p>
        * Champs obligatoires. Décrivez votre besoin en 10 caractères minimum. OKKO Digital utilise ces
        informations pour vous répondre et préparer votre devis.{' '}
        <Link href="/confidentialite">Vos droits et la conservation des données</Link>
      </p>
      <div role="status">{success}</div>
      {error && <p role="alert">{error}</p>}
      {!success && (
        <button className="action" disabled={pending}>
          {pending
            ? 'Envoi en cours…'
            : preview
              ? 'Simuler l’envoi'
              : callback
                ? 'Demander un rappel'
                : 'Envoyer ma demande'}
        </button>
      )}
    </form>
  );
}
