# Portfolio Professionnel – Soukeyna Dabo (Référente Digitale)

Vitrine professionnelle moderne, minimaliste et entièrement administrable dédiée au profil de **Soukeyna Dabo – Référente Digitale**, construite selon une identité visuelle **rose et blanc** (`Playfair Display` & `Inter`) et une approche progressive *Vibe Coding*.

---

## Documentation de référence

- [`REGLES_DESIGN.md`](./REGLES_DESIGN.md) — Charte graphique officielle (palette rose & blanc, typographie, espacements, composants, responsive, animations, interdits).
- [`REGLES_PROJET.md`](./REGLES_PROJET.md) — Stack, architecture, organisation des dossiers, modèle des 10 tables Supabase, sécurité RLS et méthode de travail.
- [`JOURNAL_PROMPTS.md`](./JOURNAL_PROMPTS.md) — Suivi chronologique des prompts, modules développés, problèmes rencontrés et corrections.

---

## Technologies utilisées

| Domaine | Technologie |
|---|---|
| Framework | Next.js (App Router) |
| Langage | TypeScript |
| Styles | Tailwind CSS |
| Composants UI | shadcn/ui + Lucide React |
| Base de données | Supabase PostgreSQL |
| Authentification | Supabase Auth (administrateur unique) |
| Stockage fichiers | Supabase Storage (images & CV PDF) |
| Versionnement | Git & GitHub |
| Hébergement | Vercel |

---

## Installation locale

1. **Cloner le dépôt et installer les dépendances :**
   ```bash
   git clone <url-du-depot>
   cd portfolio-soukeyna-dabo
   npm install
   ```

2. **Configurer les variables d'environnement :**
   Copier `.env.example` vers `.env.local` et renseigner vos identifiants Supabase et administrateur :
   ```bash
   cp .env.example .env.local
   ```

3. **Lancer le serveur de développement :**
   ```bash
   npm run dev
   ```
   Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## Configuration de Supabase

*(Les scripts SQL dédiés seront ajoutés dans `supabase/` lors du module Base de données & Auth.)*

1. Créer un projet sur [Supabase](https://supabase.com/).
2. Exécuter dans l'éditeur SQL de Supabase les fichiers `supabase/schema.sql`, `supabase/rls.sql` et `supabase/storage.sql`.
3. Dans **Authentication → Users**, créer **un unique compte administrateur** (avec l'e-mail correspondant à `ADMIN_EMAIL`) et reporter son `User UID` dans `ADMIN_USER_ID`.
4. Vérifier que les politiques **RLS (Row Level Security)** sont actives sur l'ensemble des 10 tables (`profil`, `competences`, `experiences`, `projets`, `formations`, `realisations`, `liens_sociaux`, `messages`, `apparence`, `seo`).

---

## Variables d'environnement nécessaires

| Variable | Portée | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Publique | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publique | Clé publique `anon` (soumise aux règles RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Serveur uniquement | Clé d'administration serveur (optionnelle, ne jamais exposer côté client) |
| `ADMIN_EMAIL` | Serveur uniquement | Adresse e-mail autorisée à accéder à `/admin` |
| `ADMIN_USER_ID` | Serveur uniquement | Identifiant UUID Supabase Auth du compte administrateur |
| `NEXT_PUBLIC_SITE_URL` | Publique | URL de production pour les balises canoniques et OpenGraph |

---

## Utilisation de l'espace Admin (`/admin`)

1. Accéder à `/admin/login` et se connecter avec le compte administrateur unique.
2. Depuis la navigation latérale :
   - **Tableau de bord** : consulter les statistiques dynamiques.
   - **Profil & CV** : mettre à jour l'identité, les photos et le CV PDF.
   - **Compétences, Expériences, Projets, Formations, Réalisations** : ajouter, modifier, réorganiser, masquer/publier ou supprimer (avec confirmation).
   - **Contacts & Messages** : gérer les coordonnées/réseaux sociaux, lire ou supprimer les messages reçus.
   - **Apparence & SEO** : ajuster les paramètres autorisés par `REGLES_DESIGN.md` et les métadonnées.

---

## Déploiement sur Vercel

1. Pousser le code sur un dépôt GitHub privé ou public.
2. Importer le dépôt dans [Vercel](https://vercel.com/).
3. Ajouter toutes les variables d'environnement de `.env.example` dans **Project Settings → Environment Variables** (en renseignant l'URL finale dans `NEXT_PUBLIC_SITE_URL`).
4. Déployer et vérifier :
   - L'accès public au portfolio (`/`).
   - La redirection sécurisée de `/admin` vers `/admin/login` lorsqu'on n'est pas connecté.
   - La connexion entre le site, Supabase PostgreSQL et Supabase Storage.
