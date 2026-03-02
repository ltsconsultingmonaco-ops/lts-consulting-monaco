# LTS Consulting Monaco (Next.js)

Projet Next.js (App Router + TypeScript + Tailwind) prêt pour Vercel avec:
- site vitrine premium noir/doré
- back-office admin simple via Supabase
- bouton WhatsApp flottant
- assistant IA MVP (formulaire conversationnel) + envoi email via API

## 1) Installation

```bash
npm install
cp .env.example .env.local
```

## 2) Variables d'environnement (`.env.local`)

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
ADMIN_EMAIL=admin@exemple.com
RESEND_API_KEY=re_xxx
LEAD_FROM_EMAIL=contact@votredomaine.com
```

Remarques:
- `ADMIN_EMAIL` est le compte unique autorisé à modifier le contenu.
- `LEAD_FROM_EMAIL` doit être un expéditeur validé côté Resend (ou `onboarding@resend.dev` en test).

## 3) Setup Supabase

1. Créez un projet Supabase.
2. Dans SQL Editor, exécutez le script [supabase/schema.sql](./supabase/schema.sql).
3. Dans Authentication > Providers, activez Email/Password.
4. Créez l'utilisateur admin:
   - soit via Dashboard > Authentication > Add user
   - soit via signup temporaire puis confirmation
5. Renseignez l'email admin exact dans `ADMIN_EMAIL`.

## 4) Back-office

- Connexion: `/admin`
- Édition du contenu: `/admin/content`
- Les changements sont enregistrés dans `public.site_content` et visibles immédiatement.

## 5) Configuration centralisée

Le fichier [src/config/site.ts](./src/config/site.ts) centralise:
- marque
- téléphone affiché + E.164
- WhatsApp
- email de destination
- domaine
- chemin admin

Tous les composants/pages consomment cette config (pas de coordonnées en dur ailleurs).

## 6) Assistant IA MVP

- Bouton flottant `Discuter`
- Formulaire conversationnel: Nom, Société, Besoin, Téléphone, Email
- Envoi vers `POST /api/lead` puis email à `SITE.emailTo`
- Option d'envoi aussi sur WhatsApp (message pré-rempli)

## 7) Lancer en local

```bash
npm run dev
```

## 8) Vérification build

```bash
npm run build
```

## 9) Déploiement Vercel

1. Poussez ce dossier sur GitHub.
2. Importez le repo dans Vercel.
3. Ajoutez les variables d'environnement (mêmes clés que `.env.local`).
4. Déployez.

