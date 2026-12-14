# OKKO Digital — dossier avant publication

Revue du 14 décembre 2026. Décision proposée **maintenir la production actuelle**. Le contrôle porte sur le code et sur des essais en environnement isolé. Il ne vaut ni audit de conformité juridique ni certification de sécurité.

## Décisions à valider avec Lorenzo Catenaccio

1. Adresse actuelle limitée à **74520 Savigny, France**. Confirmer l’adresse légale à publier et un téléphone professionnel. Aucun numéro public n’était présent dans le dépôt. Vérifier également le contact téléphonique de l’hébergeur et les mentions d’immatriculation applicables.
2. Le [registre public](https://annuaire-entreprises.data.gouv.fr/entreprise/105374490) et [l’API publique](https://recherche-entreprises.api.gouv.fr/search?q=105374490) associent le SIREN **105 374 490** au SIRET actif **105 374 490 00016**. Les données d’identité sont masquées. Confirmer l’attribution sur justificatif, la domiciliation et les conditions de diffusion. Nom commercial OKKO Digital, entrepreneur individuel en micro-entreprise et directeur de publication Lorenzo Catenaccio sont déclarés par le propriétaire.
3. Confirmer le régime de TVA applicable à la date de publication. L’exonération envisagée au titre de l’article 293 B du CGI n’est pas affichée comme acquise.
4. Valider les durées ci-dessous, le responsable des purges, les coordonnées de contact, les prestataires activés, les contrats et les lieux de traitement. Mettre à jour les passages provisoires de la politique de confidentialité avant ouverture.
5. Contrôler les sauvegardes et droits, le coût des services déjà souscrits, la disposition d’une base de recette distincte et les paramètres de l’environnement réellement publié. Aucune modification de compte, de facturation, de secret ou de donnée de production n’a été faite.

## Diagnostic et corrections

L’ancien code a été reproduit depuis `0a30c39`. L’installation npm ordinaire échoue sur le pair React 18 de cmdk 1.0, puis sur Embla 8.3 avec React 19. Dans une copie isolée installée avec la résolution historique des pairs, Turbopack échoue deux fois, côté navigateur et SSR. Framer Motion 12.23.12 requiert l’export `activeAnimations` que motion-dom 12.43.0 ne fournit plus. Le champ Yarn `resolutions` ne verrouillait pas npm. La trace rejoint l’ancien header. GitHub confirme l’échec Vercel `dpl_3KNr86SVKmBEkSvQvNTgYvKgdcRr`. Son journal distant n’était pas accessible au connecteur, donc l’identité exacte de chaque échec distant reste à vérifier.

Versions Motion alignées sur 12.43.0, dépendances inutilisées retirées, pairs modernisés, verrou npm ajouté, compilation TypeScript rétablie, styles et états React corrigés. Next 16.5.1, React 19.3.1, Auth.js 5 bêta 32, Prisma 6.19.3. Le verrou corrige aussi des alertes Zod, effect et deepmerge-ts. Les deux substitutions dans @prisma/config sont validées par génération et synchronisation locale. Les réévaluer aux prochaines mises à jour. Planifier les migrations de Recharts 2 et ESLint 9 signalés en fin de support. Suivre la stabilisation d’Auth.js.

## Contrôles défensifs et flux

Revue par risque inspirée d’[OWASP ASVS 5](https://owasp.org/projects/ASVS). Les routes d’administration gèrent un studio unique. Aucune séparation multi-entreprises n’est revendiquée.

| Entrée et traitement | Contrôles et limites |
|---|---|
| /api/contact → Prospect, ContactSubmission et Notification → Resend | Schéma Zod, corps JSON borné à 24 Kio, champ piège, plafonds par e-mail et adresse réseau (4 et 12 par 15 min). Verrou transactionnel PostgreSQL contre les doublons identiques sur 2 min. Les trois écritures réussissent ensemble. Le succès annoncé signifie enregistrement. L’échec d’un e-mail est journalisé sans contenu. Vérifier la file de demandes dans Control et rapprocher les erreurs. Aucun renvoi automatique. |
| /control, /api/admin, /api/auth, /api/signup | Rôle relu en base avant chaque page et opération, mot de passe bcrypt, JWT de huit heures renouvelables, comptes Google existants et vérifiés uniquement. L’association automatique Google reste limitée à cette condition. L’amorçage public du premier admin a été fermé. Budgets login 10 par e-mail et 30 par réseau sur 15 min. Confirmer AUTH_SECRET, en-têtes IP Vercel et cookie Secure en HTTPS. |
| Clients, projets, tâches, notes, calendrier, devis, contacts | Modèles Prisma et listes d’attributs explicites. Recherches limitées et conversion d’un prospect en client transactionnelle. Éviter les informations sensibles dans les champs libres. Surveiller les listes privées sans pagination et le compteur de références de devis concurrentes, la contrainte unique pouvant rejeter un enregistrement. |
| Documents → S3 | URLs signées 5 min, nom filtré, préfixe et taille vérifiés, types limités, 25 Mio maximum, vérification des métadonnées par HEAD. À confirmer sur un bucket de test, notamment CORS, permissions et compatibilité des fichiers existants. Pas de contrôle antivirus ou de signature binaire. Vérifier versionnage, droits et objets orphelins avant toute suppression de client. |
| Stripe → StripeEvent, Subscription, Payment, Notification | Signature sur corps brut. Événement et écritures dans une même transaction. Une erreur non validée renvoie 503 pour permettre le rejeu. Identifiants de facture et abonnement uniques. Vérifier en test les abonnements, événements désordonnés et règles de rapprochement avant ouverture. Aucun paiement lancé. |
| Showcase → pages publiques | Uniquement les entrées publiées. Les liens web et sources d’images sont restreints. Contrôler droits et domaines des images distantes avant publication. Aucun enregistrement de production consulté. |

Les requêtes SQL de verrouillage utilisent des paramètres Prisma. Les sorties React sont échappées, les e-mails encodés et les données structurées issues du contenu interne. Les mutations navigateur contrôlent l’origine. En-têtes CSP avec nonce, blocage des cadres, nosniff, politique de référent et restrictions caméra, micro et géolocalisation. HSTS réservé à la production HTTPS. Les styles intégrés restent permis pour Next et les graphiques. Recherche ciblée de motifs de secrets et fichiers sensibles dans Git sans correspondance probante. Une rotation ou une analyse exhaustive de secrets ne peut pas être déduite de ce résultat.

## Politique de conservation proposée

Les références sont le [guide des durées de la CNIL](https://www.cnil.fr/fr/les-durees-de-conservation-des-donnees) et sa [FAQ traceurs](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ). Les délais suivants sont des choix proposés, à valider selon finalité et obligations. Aucune purge de production n’est programmée.

| Données | Durée proposée et exécution |
|---|---|
| Demandes sans suite, coordonnées, notes de prospect, doublons en boîte mail | 12 mois après le dernier échange entrant. Revue mensuelle. Sans prospection récurrente, cette durée vise une reprise saisonnière du projet. Vérifier les derniers e-mails, oppositions et litiges avant décision. |
| Prospects et messages archivés | `npm run retention` simule une sélection prudente par lot de 100. `npm run retention -- --apply-test` est réservé à PostgreSQL local jetable. Le script exige un prospect perdu issu du site, inactif depuis un an, sans relance, conversion, devis ni événement et des demandes anciennes toutes archivées. Il supprime ensemble notifications liées, demandes et fiche. Le champ updatedAt est un indicateur, pas la preuve du dernier contact. Contrôler manuellement les autres statuts, notes, dossiers et copies externes. |
| Clients, projets, devis, pièces et paiements | Base active durant le contrat. À la fin, trier et isoler les seules preuves nécessaires, jusqu’à 5 ans pour les recours usuels sous réserve du délai applicable. Pièces comptables 10 ans après clôture, hors usage commercial. Vérifier les obligations particulières et gels légaux. |
| Sécurité | Identifiants de limitation pseudonymisés par HMAC dans un espace réservé de VerificationToken. Expiration à 15 min et nettoyage aux nouvelles tentatives. Proposer 30 jours pour les journaux techniques courants, prolongation motivée en cas d’incident. Contrôler la rétention Vercel et des prestataires. |
| Cookies et audience | Un choix explicite pour l’unique finalité optionnelle, accepté ou refusé pour 180 jours. Même durée demandée pour _ga et _ga_*. Proposer 2 mois pour les événements détaillés GA4, à régler et vérifier dans la propriété. Aucun pixel publicitaire ajouté. Auth.js est limité à l’espace privé, avec préférence de thème locale. L’horodatage anti-boucle de session n’est créé qu’en cas d’erreur de chargement. |
| Sauvegardes | Proposer une rotation de 30 jours avec suppression différée à l’expiration, registre des effacements à rejouer après restauration et contrôle des versions S3. |

Lorenzo centralise les demandes à contact@okko-digital.fr. Vérifier proportionnellement l’identité, rechercher les copies dans le CRM, les documents et les messageries, instruire les exceptions, répondre en principe sous un mois et noter le traitement. En cas d’incident, limiter l’accès, conserver les éléments utiles, documenter le risque et, si nécessaire, notifier la CNIL sous 72 heures après connaissance et les personnes en cas de risque élevé.

## Sous-traitants et transferts

Les sources contractuelles publiques ont été examinées. La présence d’un SDK ne prouve ni son activation ni l’acceptation d’un contrat. Vérifier pour chaque service le cocontractant, le rôle, l’accord applicable au compte, la liste des sous-traitants ultérieurs, les régions de calcul, sauvegarde et support. Pour tout transfert hors EEE, documenter la décision d’adéquation applicable et sa validité ou les clauses contractuelles types (CCT), l’analyse du transfert et les mesures complémentaires. Aucun mécanisme effectif n’est présumé.

- Vercel — [confidentialité](https://vercel.com/legal/privacy-policy) et [DPA](https://vercel.com/legal/dpa). Hébergement attesté par les déploiements GitHub. Les clauses publiées traitent des CCT. L’avis confirme l’adresse de Covina. Configuration des logs et des régions non visible.
- Resend — [confidentialité](https://resend.com/legal/privacy-policy) et [DPA](https://resend.com/legal/dpa). E-mail à l’administrateur et accusé au visiteur. Le texte prévoit CCT et mentionne le Data Privacy Framework. Vérifier entité, couverture, rétention du contenu, domaine vérifié et désactivation des pixels de suivi.
- AWS — [confidentialité](https://aws.amazon.com/privacy/) et [cadre RGPD et DPA](https://aws.amazon.com/compliance/gdpr-center/). Le cadre décrit l’intégration des CCT aux conditions AWS. Région, chiffrement et éventuel fournisseur compatible S3 à contrôler.
- Stripe — [confidentialité](https://stripe.com/privacy) et [DPA](https://stripe.com/legal/dpa). Rôles variables selon la prestation, CCT prévues selon les flux. Vérifier l’entité de compte et les traitements propres à Stripe.
- Google — [confidentialité](https://policies.google.com/privacy?hl=fr), [conditions Analytics](https://support.google.com/analytics/answer/3379636?hl=fr) et [conditions de traitement](https://business.safety.google/adsprocessorterms/). Les CCT et solutions alternatives dépendent du cadre applicable. OAuth privé doit être examiné séparément. Les deux polices sont locales.
- PostgreSQL — fournisseur, accord, région, TLS, droits et sauvegardes non établis. Le fichier Prisma ne précise pas le prestataire. GrowthPilot est un traitement éditorial GitHub distinct, non exécuté dans le cadre de la refonte.

## Sauvegarde et retour arrière

Aucun historique de migrations versionné. Le schéma métier n’a pas changé. Ne pas lancer db push sur une base existante. Avant publication, désigner un responsable, vérifier l’export chiffré de PostgreSQL, l’inventaire et les versions S3 et les droits de restauration. Proposition initiale à valider — perte maximale 24 h, reprise visée 4 h, sauvegarde quotidienne et exercice trimestriel. Fréquence réelle et restauration du fournisseur non vérifiées.

Restaurer dans un réseau et une base vierges sans messagerie, webhooks ni identifiants actifs. Comparer nombres d’enregistrements, relations, unicité des factures et empreintes des documents. Réappliquer les effacements, tester les parcours privés et consigner temps et anomalies. Une restauration réelle demande une autorisation distincte.

Dernier déploiement Production réussi retrouvé dans l’historique GitHub, [F8y2XJssSEKmC3mbmm2DvLFGx6vN](https://vercel.com/catenacciolorenzo8-8660s-projects/okko-digital/F8y2XJssSEKmC3mbmm2DvLFGx6vN), commit 47608fb. Confirmer l’alias actif et conserver cette version avant toute bascule. En cas d’incident après publication validée, restaurer le déploiement antérieur sans écraser la base, puis rapprocher les demandes et événements intervenus entre-temps. Aucun rollback déclenché.
