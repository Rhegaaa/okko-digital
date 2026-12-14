import Link from 'next/link';
import { SITE } from '@/lib/constants';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/confidentialite',
  title: 'Politique de confidentialité — OKKO Digital',
  description:
    'Comprendre les traitements de vos demandes de contact et données clients, leurs destinataires et les modalités d’exercice de vos droits.',
  noindex: true,
});
export default function Page() {
  return (
    <article className="wrap legal">
      <h1>Confidentialité</h1>
      <p className="intro">
        Lorenzo Catenaccio EI, exerçant sous le nom OKKO Digital, est responsable des traitements décrits ici.
      </p>
      <h2>Contact et devis</h2>
      <p>
        Votre nom, votre e-mail, votre besoin et votre message servent à répondre à votre demande.
        L’entreprise et le téléphone sont facultatifs. Sans les champs obligatoires, nous ne pouvons pas
        traiter la demande en ligne. Évitez les informations sensibles.
      </p>
      <p>
        Pour un devis, nous préparons à votre demande la conclusion d’un contrat. Pour les autres échanges
        professionnels, notre intérêt légitime est de répondre aux personnes qui nous contactent. Le
        formulaire ne vous inscrit à aucune liste marketing.
      </p>
      <h2>Suivi des prestations</h2>
      <p>
        Si vous devenez client, nous utilisons les coordonnées, devis, documents, rendez-vous, interventions
        et références de paiement nécessaires à l’exécution du contrat et à nos obligations comptables. Le
        site ne vous demande pas de numéro de carte.
      </p>
      <h2>Protection du service</h2>
      <p>
        Pour prévenir les abus, nous utilisons des journaux techniques et des compteurs pseudonymisés dérivés
        de l’adresse IP et de l’e-mail, valables 15 minutes. Notre intérêt légitime est de sécuriser le site.
        La mesure d’audience facultative repose sur votre accord. <Link href="/cookies">En savoir plus</Link>.
      </p>
      <h2>Accès et prestataires</h2>
      <p>
        Seules les personnes habilitées et les prestataires nécessaires à chaque opération ont vocation à
        recevoir ces données. Le site utilise Vercel pour l’hébergement, une base PostgreSQL pour le suivi des
        dossiers et, selon les fonctions activées, Resend pour les e-mails, Amazon S3 pour les documents,
        Stripe pour les paiements et Google pour la connexion privée ou la mesure d’audience.
      </p>
      <p>
        Certains prestataires sont américains. Des traitements peuvent avoir lieu hors de l’Espace économique
        européen. Les régions et garanties contractuelles propres à ces comptes restent à confirmer avant
        publication. Vous pouvez nous demander les garanties applicables et une copie de celles-ci.
      </p>
      <h2>Durées proposées avant publication</h2>
      <p>
        Pour une demande sans suite, nous proposons de supprimer les messages et la fiche de suivi après 12
        mois sans échange. Pour un contrat, la durée de la relation s’applique, puis seules les pièces
        nécessaires à la preuve ou aux obligations légales doivent être archivées avec des accès restreints.
        Les pièces comptables sont à conserver 10 ans à partir de la clôture de l’exercice.
      </p>
      <h2>Exercer vos droits</h2>
      <p>
        Écrivez à <a href={'mailto:' + SITE.email}>{SITE.email}</a> pour demander l’accès à vos données, leur
        rectification, leur effacement, la limitation du traitement, vous y opposer ou exercer votre droit à
        la portabilité lorsque ces droits s’appliquent. Vous pouvez retirer votre consentement à tout moment,
        sans effet rétroactif. Vous pouvez également{' '}
        <a href="https://www.cnil.fr/fr/plaintes">saisir la CNIL</a>.
      </p>
    </article>
  );
}
