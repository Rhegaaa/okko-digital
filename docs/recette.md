# Recette de la refonte

## Environnement et limites

Essais sur le build Next local avec Node 24.22.3 et npm 11.19.1. PostgreSQL de recette accessible uniquement en boucle locale, données fictives, aucune clé de production requise. Les 15 guides du dépôt ont été examinés. Contrôles effectués avec Git, GitHub, Prisma, le générateur d’images intégré, Playwright et Chromium local, axe-core, Lighthouse et les commandes npm. Les limites du connecteur Vercel sur les anciens journaux sont consignées dans [le dossier de validation](validation.md).

## Vérification de la version à publier

La comparaison avec le domaine public et le commit de production 47608fb a révélé des fonctionnalités absentes de main. Le sitemap public contenait 26 adresses, dont cinq pages commerciales Google, trois guides statiques et treize guides en base. Ces adresses sont conservées. Les articles publiés alimentent le sitemap dynamique. Les fichiers Prisma, migrations comprises, sont identiques à ceux de 47608fb. Aucune migration à appliquer au déploiement.

Sur le build local avec PostgreSQL de test, vérification de 19 adresses du sitemap dont une publication fictive, trois pages juridiques, un guide absent, les protections des API et 11 pages privées. Une session perd ses droits une fois le rôle retiré. Captures Chromium et contrôle axe des guides sur téléphone. Six tests npm réussis et aucun avis de vulnérabilité remonté par npm audit sur les dépendances d’exécution. Les chiffres Lighthouse ci-dessous précèdent la réintégration des guides. Les tests de la version publique restent en lecture seule.

## Révision des pages publiques avant réintégration des guides

L’accueil présente les quatre offres en deux phrases et conserve une seule image d’ouverture. Le choix de l’expertise donne accès aux démonstrations sans défilement automatique. Le planning apparaît en premier pour éviter de répéter le site d’architecture. Le panorama illustre l’implantation du studio à Savigny. Les boutons publics utilisent uniquement du texte.

Les captures à 320 et 390 px ont conduit à regrouper les quatre onglets sur une ligne. Une nouvelle série de captures a couvert les largeurs de 320, 390, 768, 1 024, 1 280 et 1 440 px pour l’accueil et quatre largeurs pour les exemples. Navigation par clic, flèches du clavier, Début et Fin vérifiée. Le menu mobile, la comparaison des fiches Google, les démonstrations, le formulaire, la gestion du consentement et les douze routes publiques ont été testés à nouveau. Aucun débordement horizontal mesuré sur ces pages à 320, 390, 451, 768, 901, 1 024 et 1 440 px. Aucune violation signalée par les règles axe-core sélectionnées à 1 440 px. Les six tests npm, le lint, TypeScript et les deux compilations ont réussi.

Un passage Lighthouse par profil sur l’accueil du build local `rlqBErtUwLcUROK0xm_DU` avec base de test, avant déploiement. Résultats de laboratoire susceptibles de varier. Les mesures d’indexabilité portent sur la version locale. La prévisualisation isolée `cz0oVKt-5FTMU4F46lKSi` interdit volontairement l’indexation et simule le formulaire.

| Profil | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | TBT | Transfert |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 97 | 100 | 100 | 100 | 2,15 s | 0 | 168 ms | 374 ko |
| Ordinateur | 100 | 100 | 100 | 100 | 0,67 s | 0 | 26 ms | 690 ko |

## Parcours vérifiés

- Installation propre avec `npm ci`, génération Prisma, `npm run build`, `npm run typecheck` et `npm run lint` réussis. `npm audit` ne signale aucune vulnérabilité connue au moment du test.
- Six tests automatisés réussis avec `npm test`. Validation de la demande, piège antispam, concurrence et doublons, quotas, cohérence des écritures, rétention, droits révoqués, restrictions de stockage, erreurs Resend simulées, vérification de signature Stripe, annulation et rejeu. Les journaux d’erreur lors des simulations sont attendus.
- Connexion Playwright avec un administrateur fictif. Neuf pages privées ouvertes, puis rôle retiré. API refusée et redirection des pages à la connexion avec la même session. Cookies de session HttpOnly et SameSite Lax sur HTTP local. En configuration de prévisualisation, refus de l’espace privé et réponse simulée au formulaire.
- Douze routes publiques en HTTP 200, dont les neuf du sitemap. Un h1, titres distincts, canonique de production, liens internes, JSON-LD lisible et indexabilité vérifiés en configuration locale. Les trois pages juridiques sont exclues de l’index. Les URL historiques des services sont conservées. Pas de pages locales dupliquées. Aucune conclusion sur l’indexation réelle ou les positions des moteurs.
- Aucun débordement horizontal constaté sur les douze routes à 320, 390 et 768 px. Aucun échec automatisé axe-core sur les douze pages à 1 440 px pour les règles WCAG A et AA sélectionnées. Compléter par une revue humaine avec lecteur d’écran.
- Sélection d’une expertise au clavier et au clic, menu mobile et Échap, tableau des tournées, validation des interventions, changement de jour, simulation de relances, passage de l’expertise à la demande préqualifiée, champs invalides, échec 503 simulé puis réessai avec écriture PostgreSQL testés au navigateur.
- Sans mesure d’audience, aucune requête tierce ni stockage local, de session ou cookie observé sur le parcours public. Avec un identifiant fictif à 390 et 1 440 px, script Google intercepté localement. Aucune requête avant choix ou après refus, chargement après accord, conservation au rafraîchissement puis retrait et suppression du cookie de test. Vérifier le trafic réel de la propriété Google si activée.

## Mesures antérieures avec Lighthouse 13.8.0

Mesures sur le build local EAlXszZfBEzWaeCWK_FFo à http://localhost:3173/ et /contact, avec les visuels définitifs. La dernière correction sur le contrôle des origines des requêtes POST a été vérifiée séparément sur le build de prévisualisation dOkk948s4ocNhHibkqCos. Référence antérieure à http://localhost:3111/. Chromium 156 à cache froid, profil mobile par défaut 412 × 823, latence simulée 150 ms, débit 1,64 Mbit/s et processeur ralenti quatre fois. Profil ordinateur 1 350 × 940, 40 ms et 10,24 Mbit/s. Un passage sur la version antérieure remise en état de compiler, un sur Contact et trois sur le nouvel accueil avec médianes par indicateur. Les scores sont sur 100. Le poids transféré est en kilo-octets décimaux.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | TBT | Transfert |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ancien accueil mobile | 51 | 85 | 100 | 100 | 8,89 s | 0 | 1 143 ms | 1 876 ko |
| Nouvel accueil mobile | 85 | 100 | 100 | 100 | 2,26 s | 0 | 539 ms | 318 ko |
| Ancien accueil ordinateur | 91 | 84 | 100 | 100 | 2,01 s | < 0,001 | 49 ms | 2 766 ko |
| Nouvel accueil ordinateur | 100 | 100 | 100 | 100 | 0,59 s | 0 | 31 ms | 457 ko |
| Contact mobile | 96 | 100 | 100 | 100 | 0,93 s | 0 | 221 ms | 255 ko |
| Contact ordinateur | 93 | 100 | 100 | 100 | 0,30 s | 0 | 217 ms | 257 ko |

Accueil mobile à 84, 85 et 92, ordinateur à 100 sur les trois passages. Des tests et une compilation se sont chevauchés sur la machine de mesure, ce qui peut influencer les temps de blocage. Le temps de blocage mobile reste à améliorer. Le profil de charge montre principalement l’évaluation de JavaScript sur le fil principal. Examiner l’hydratation des composants interactifs sur un téléphone peu puissant et vérifier la navigation arrière de Contact. Les scores de laboratoire ne prédisent ni l’INP réel ni la latence du déploiement. Mesurer les données de terrain après autorisation de mise en service.

## Vérification après révision des visuels

Les quatre expertises montrent chacune le résultat proposé. Un site fictif d’architecture est présenté sur deux formats. La fiche de recherche permet de comparer les informations avant et après intervention. Le planning et les relances se manipulent avec des données fictives. Le premier visuel réunit le site et un planning de tournée sur téléphone. Le panorama alpin a été déplacé sur la présentation du studio. Sur cette première version, deux vues secondaires détaillaient les exemples de logiciel et de site. Contrôle visuel Playwright de ces six vues aux largeurs 320, 390, 768, 1 024 et 1 440 px. Correction du débordement à 320 px sur Automatisation et nouvelle exécution des parcours publics ci-dessus, sans erreur détectée.

## Accès à travers le relais HTTPS

Le relais de test présentait une origine interne en HTTP au serveur. Un envoi simulé depuis le bon domaine était alors refusé. La vérification prend en compte l’origine HTTPS correspondant à l’hôte pour la simulation de contact isolée et le domaine canonique en production. Tests sur le build de prévisualisation local avec en-têtes de relais simulés, même origine acceptée sans écriture (200), origine différente et requêtes déclarées intersites rejetées (403), espace de gestion inaccessible (403), robots et en-tête noindex vérifiés.

## Ordre de validation

1. Avant publication, valider les mentions, les contrats et les durées, contrôler la séparation des accès et les capacités de restauration, puis vérifier les comptes et rôles existants. Voir [la liste consolidée](validation.md).
2. Sur un environnement dédié, confirmer OAuth Google, Resend, Stripe, S3, cookies sécurisés et les protections du domaine HTTPS. Aucun e-mail réel, aucune commande ni opération sur une base distante durant cette recette.
3. Revoir les performances mobiles, compléter la revue d’accessibilité et planifier le suivi des dépendances.

## Mise en ligne du 14 décembre 2026

La version publiée est le commit `4ce64cc`, déploiement Vercel [EnmpB1VdFuhv8Vq2fcExfZPP8ZJG](https://vercel.com/catenacciolorenzo8-8660s-projects/okko-digital/EnmpB1VdFuhv8Vq2fcExfZPP8ZJG), environnement Production confirmé par GitHub. La branche historique `refonte-agence-gmb-v2` a créé une prévisualisation uniquement. Le déploiement de main a été activé pour cette publication, puis désactivé de nouveau pour conserver le fonctionnement des sauvegardes. Une prochaine publication nécessitera donc une action explicite.

Contrôles HTTPS sur le domaine public après la bascule. Les 31 URL du sitemap, dont les 26 précédentes, et les 3 pages légales répondent en HTTP 200 avec un titre principal et une adresse canonique correcte. Le fichier robots autorise les pages publiques. Chromium mobile a chargé l’image principale, sélectionné l’onglet Google, affiché la fiche initiale et ouvert le formulaire actif avec le bon service présélectionné. Aucune soumission, écriture métier ou opération de paiement effectuée en production. Les journaux du connecteur Vercel sont restés inaccessibles. Le déploiement antérieur de référence est F8y2XJssSEKmC3mbmm2DvLFGx6vN.
