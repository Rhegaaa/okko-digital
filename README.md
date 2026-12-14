# OKKO Digital

Site et espace privé sous Next.js, Auth.js, Prisma et PostgreSQL. Consulter [le dossier de mise en service](docs/validation.md) avant toute publication. La branche de travail est `refonte/okko-brand-2026`.

## Démarrer

Avec Node 24 et npm 11, lancer `npm ci`, puis `npm run dev`. Par défaut le formulaire indique qu’il simule l’envoi et le contrôle privé est fermé. Le build génère le client Prisma et compile le site. Il ne lance aucune migration.

Pour une recette intégrée, utiliser une base PostgreSQL **jetable, vide et exclusivement locale**. Définir `OKKO_TEST_DATABASE_URL` au format `postgresql://utilisateur@127.0.0.1:port/base`, un `AUTH_SECRET` de test aléatoire et laisser `DATABASE_URL`, `VERCEL`, `VERCEL_ENV`, les clés des prestataires et les variables OAuth absentes. Après vérification du serveur et de la base, initialiser cette base vide dans le terminal de recette.

```sh
DATABASE_URL="$OKKO_TEST_DATABASE_URL" npx --no-install prisma db push --skip-generate
npm test
npm run retention
npm run lint
npm run typecheck
npm run build
npm start
```

Les tests créent des données fictives, exercent la purge de fiches de test et laissent des événements de paiement simulés. Ne jamais utiliser un tunnel vers un serveur distant. Pour les tests de consentement, définir `OKKO_TEST_GA_ID` avec une valeur fictive uniquement dans un navigateur où la requête gtag est interceptée. Aucun service tiers réel n’est nécessaire.

## Exploitation

- Le mode connecté exige les marqueurs système Vercel de production. Les previews ignorent la base, les identifiants externes et la mesure d’audience. Aucun déploiement de cette branche ne doit être promu sans validation.
- Variables serveur à vérifier dans le projet existant selon les intégrations utilisées — `DATABASE_URL`, `AUTH_SECRET` ou `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `CONTACT_EMAIL`, `ADMIN_NOTIFY_EMAIL`, `RESEND_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `AWS_REGION`, `AWS_BUCKET_NAME`, `AWS_FOLDER_PREFIX` et identité AWS à droits restreints. Seul l’identifiant facultatif `NEXT_PUBLIC_GA_ID` est public.
- Les comptes existants doivent avoir le rôle `admin`. L’amorçage du tout premier compte nécessite un jeton Bearer aléatoire temporaire `OKKO_BOOTSTRAP_TOKEN` de 32 caractères minimum, à retirer immédiatement. Ensuite `ALLOW_SIGNUP=true` ouvre la création uniquement à une session administrateur. Laisser fermé normalement.
- Le webhook Stripe conserve son adresse `/api/webhooks/stripe` et Google son retour `/api/auth/callback/google`. N’utiliser que des comptes de recette isolés pour les essais ultérieurs.
- L’automatisation éditoriale GrowthPilot est indépendante. Sa sauvegarde chiffrée ne couvre pas le CRM.
