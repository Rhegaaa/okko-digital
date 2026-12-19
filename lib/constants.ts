export const SITE = {
  name: 'OKKO Digital',
  phone: '+33781979176',
  phoneLabel: '+33 7 81 97 91 76',
  tagline: 'Le numérique, à votre mesure.',
  url: 'https://okko-digital.fr',
  email: 'contact@okko-digital.fr',
  city: 'Savigny (74520), France',
  legal: {
    owner: 'Lorenzo Catenaccio',
    form: 'Entrepreneur individuel (EI), micro-entreprise',
    siren: '105 374 490',
    siret: '105 374 490 00016',
    address: '74520 Savigny, France',
    host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
  },
};

export const SERVICE_LABELS: Record<string, string> = {
  PRESENCE_LOCALE: 'Visibilité sur Google',
  SITE_WEB: 'Création de sites internet',
  AUTOMATISATION: 'Automatisation & IA',
  SOLUTION_METIER: 'Logiciels sur mesure',
  AUTRE: 'Autre',
};

export const SERVICE_OPTIONS = Object.entries(SERVICE_LABELS).map(([value, label]) => ({ value, label }));

export const CLIENT_STATUS_LABELS: Record<string, string> = { ACTIF: 'Actif', EN_PAUSE: 'En pause', ANCIEN: 'Ancien' };
export const PROSPECT_STATUS_LABELS: Record<string, string> = {
  NOUVEAU: 'Nouveau',
  A_CONTACTER: 'À contacter',
  CONTACTE: 'Contacté',
  RENDEZ_VOUS: 'Rendez-vous',
  DEVIS_ENVOYE: 'Devis envoyé',
  GAGNE: 'Gagné',
  PERDU: 'Perdu',
};
export const PROSPECT_STATUS_ORDER = ['NOUVEAU', 'A_CONTACTER', 'CONTACTE', 'RENDEZ_VOUS', 'DEVIS_ENVOYE', 'GAGNE', 'PERDU'];
export const PROJECT_STATUS_LABELS: Record<string, string> = {
  A_PREPARER: 'À préparer',
  EN_COURS: 'En cours',
  EN_ATTENTE_CLIENT: 'En attente client',
  A_VALIDER: 'À valider',
  TERMINE: 'Terminé',
};
export const TASK_STATUS_LABELS: Record<string, string> = { A_FAIRE: 'À faire', EN_COURS: 'En cours', TERMINE: 'Terminé' };
export const TASK_PRIORITY_LABELS: Record<string, string> = { NORMALE: 'Normale', IMPORTANTE: 'Importante', URGENTE: 'Urgente' };
export const QUOTE_STATUS_LABELS: Record<string, string> = {
  BROUILLON: 'Brouillon',
  ENVOYE: 'Envoyé',
  ACCEPTE: 'Accepté',
  REFUSE: 'Refusé',
  EXPIRE: 'Expiré',
};
export const SUBSCRIPTION_STATUS_LABELS: Record<string, string> = {
  ACTIF: 'Actif',
  PAIEMENT_EN_RETARD: 'Paiement en retard',
  ANNULE: 'Annulé',
  TERMINE: 'Terminé',
  INCOMPLET: 'Incomplet',
};
export const CONTACT_STATUS_LABELS: Record<string, string> = {
  NOUVEAU: 'Nouveau',
  TRAITE: 'Traité',
  CONVERTI: 'Converti',
  ARCHIVE: 'Archivé',
};
export const NOTE_TYPE_LABELS: Record<string, string> = {
  INTERNE: 'Note interne',
  APPEL: 'Appel',
  REUNION: 'Réunion',
  EMAIL: 'Email',
  AUTRE: 'Autre',
};

export const PLAN_LABELS: Record<string, string> = {
  REPUTATION: 'OKKO Réputation',
  PRESENCE: 'OKKO Présence',
  SECURITE: 'OKKO Sécurité',
};

export function toOptions(map: Record<string, string>) {
  return Object.entries(map ?? {}).map(([value, label]) => ({ value, label }));
}

export function formatEuro(cents?: number | null) {
  const v = (cents ?? 0) / 100;
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: v % 1 === 0 ? 0 : 2 }).format(v);
}

export function formatDate(d?: Date | string | null, opts?: Intl.DateTimeFormatOptions) {
  if (!d) return '—';
  const date = typeof d === 'string' ? new Date(d) : d;
  if (Number.isNaN(date?.getTime?.())) return '—';
  return new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: 'short', year: 'numeric', ...(opts ?? {}) }).format(date);
}
