import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  path: '/cookies',
  title: 'Cookies et mesure d’audience — OKKO Digital',
  description:
    'Quels cookies utilise OKKO Digital et comment choisir ou retirer votre accord à la mesure d’audience ?',
  noindex: true,
});
export default function Page() {
  return (
    <article className="wrap legal">
      <h1>Cookies</h1>
      <h2>Navigation et sécurité</h2>
      <p>
        Le formulaire fonctionne sans cookies publicitaires. En cas d’erreur de chargement, le navigateur peut
        garder un horodatage dans l’onglet pour empêcher les rechargements en boucle. Les démonstrations ne
        conservent pas vos modifications après rechargement.
      </p>
      <p>
        L’espace privé utilise les cookies techniques d’Auth.js pour protéger les échanges, vérifier la
        connexion et maintenir une session de huit heures renouvelable. Les préférences d’affichage de cet
        espace peuvent être conservées dans le navigateur.
      </p>
      <h2>Audience facultative</h2>
      <p>
        Lorsque Google Analytics est configuré, le site vous demande votre accord avant de charger le service.
        Google peut alors recevoir des informations de navigation, comme les pages consultées, votre appareil
        et des identifiants de navigateur. Les cookies _ga et _ga_* ont une durée demandée de 180 jours. Les
        fonctions de personnalisation publicitaire sont désactivées. Avec votre accord, nous mesurons aussi
        les clics sur les liens d’appel, de messagerie et de rappel, ainsi que les confirmations de
        formulaire. Ces événements ne transmettent pas les champs saisis. Avec ce même accord, le studio
        comptabilise par jour les clics vers le diagnostic depuis les guides et services Google ainsi que les
        demandes reçues. Ces compteurs internes ne contiennent ni votre nom ni votre adresse e-mail.
      </p>
      <p>
        Accepter ou refuser est facultatif. En l’absence de choix, la mesure reste désactivée. Le cookie
        technique okko-choice-v1 conserve votre choix pendant 180 jours. Vous pouvez le modifier ou retirer
        votre accord via « Gérer les cookies » en bas de page lorsque le service est disponible. Le retrait
        désactive la mesure et efface les cookies _ga accessibles sur ce domaine.
      </p>
      <p>
        Lorsque la mesure est désactivée sur le site, aucun bandeau n’est nécessaire. Consultez aussi les{' '}
        <a href="https://policies.google.com/privacy?hl=fr">règles de confidentialité de Google</a>.
      </p>
    </article>
  );
}
