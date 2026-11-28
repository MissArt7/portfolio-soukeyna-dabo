# RÈGLES DU PROJET – PORTFOLIO SOUKEYNA DABO

> Document de référence technique, architecturale, sécuritaire et méthodologique pour le développement du portfolio de **Soukeyna Dabo – Référente Digitale**.

---

## 1. Stack technique obligatoire

| Domaine | Technologie | Rôle |
|---|---|---|
| Framework | **Next.js (App Router)** | Rendu hybride (RSC + SSR dynamique), SEO natif, routes publiques et `/admin` |
| Langage | **TypeScript (strict)** | Typage fort de bout en bout (`strict: true`) |
| Styles | **Tailwind CSS** | Design system utility-first aligné sur `REGLES_DESIGN.md` |
| Composants UI | **shadcn/ui** + `lucide-react` | Primitives accessibles personnalisées en rose & blanc |
| Base de données | **Supabase PostgreSQL** | Stockage dynamique de toutes les sections du portfolio |
| Authentification | **Supabase Auth** | Session sécurisée réservée au compte administrateur unique |
| Stockage | **Supabase Storage** | Hébergement des photos, visuels projets, justificatifs et CV PDF |
| Validation | **Zod** | Validation des formulaires et payloads côté client et côté serveur |
| Versionnement | **Git & GitHub** | Historique propre par commits atomiques |
| Hébergement | **Vercel** | Déploiement continu, variables d'environnement sécurisées |

---

## 2. Architecture technique & Flux de données

- **Site public (`/` et `/projets/[slug]`) :**
  - Pages rendues côté serveur (**Server Components**) interrogeant Supabase pour afficher des données toujours à jour (avec revalidation immédiate `revalidatePath` après chaque modification depuis `/admin`).
  - Interactivité isolée dans des **Client Components** ciblés (navigation mobile, animations douces au scroll, filtres de projets, formulaire de contact, galerie lightbox des réalisations).
- **Formulaire de contact :**
  - Validation côté client (réactivité UX) + validation serveur via **Server Action** (Zod + champ honeypot anti-spam + limitation de fréquence basique).
  - Enregistrement sécurisé dans la table `messages` via client serveur contrôlé (insertion autorisée uniquement via la politique RLS dédiée ou fonction sécurisée).
- **Espace Administrateur (`/admin`) :**
  - Protégé à trois niveaux :
    1. **Middleware Next.js** vérifiant la session Supabase sur `/admin/*` (hors `/admin/login`).
    2. **Server Component Layout** vérifiant l'utilisateur authentifié **et** son appartenance à l'administrateur unique autorisé (`ADMIN_EMAIL` / `ADMIN_USER_ID`).
    3. **Row Level Security (RLS)** dans Supabase bloquant toute écriture/lecture privée pour tout autre utilisateur.
  - Toutes les opérations CRUD passent par des **Server Actions** typées qui valident les données, contrôlent la session admin, exécutent l'opération Supabase et appellent `revalidatePath`.
- **Supabase Storage :**
  - Buckets dédiés (ex. `portfolio-media` public en lecture pour images optimisées, `portfolio-documents` pour le CV PDF et justificatifs).
  - Contrôle strict du type MIME et du poids avant upload (images : `image/jpeg`, `image/png`, `image/webp` ≤ 5 Mo ; CV : `application/pdf` ≤ 10 Mo).

---

## 3. Organisation des dossiers

```text
portfolio-soukeyna-dabo/
├── REGLES_DESIGN.md              # Charte graphique rose & blanc, typographies, interdits
├── REGLES_PROJET.md              # Stack, architecture, sécurité, BDD, méthode Vibe Coding
├── README.md                     # Documentation installation, Supabase, Admin, Vercel
├── JOURNAL_PROMPTS.md            # Journal des prompts, étapes, incidents et corrections
├── .env.local                    # Variables locales (non versionné dans Git)
├── .env.example                  # Modèle des variables d'environnement attendues
├── next.config.ts                # Configuration Next.js (images Supabase Storage, etc.)
├── supabase/
│   ├── schema.sql                # Schéma complet des 10 tables, index, triggers updated_at
│   ├── rls.sql                   # Politiques Row Level Security (public vs admin unique)
│   └── storage.sql               # Configuration des buckets Storage et règles d'accès
└── src/
    ├── middleware.ts             # Protection des routes /admin/*
    ├── app/
    │   ├── layout.tsx            # Polices Playfair Display & Inter, métadonnées SEO dynamiques
    │   ├── globals.css           # Variables CSS de la palette rose & blanc
    │   ├── not-found.tsx         # Page 404 personnalisée (charte rose & blanc)
    │   ├── (public)/
    │   │   ├── page.tsx          # Page d'accueil complète (sections A à I)
    │   │   └── projets/
    │   │       └── [slug]/
    │   │           └── page.tsx  # Page détail d'un projet
    │   └── admin/
    │       ├── login/page.tsx    # Connexion sécurisée administrateur
    │       ├── layout.tsx        # Layout protégé avec sidebar rose & blanc
    │       ├── page.tsx          # Tableau de bord & statistiques dynamiques
    │       ├── profil/page.tsx   # Gestion profil, photo & CV PDF
    │       ├── competences/page.tsx
    │       ├── experiences/page.tsx
    │       ├── projets/page.tsx
    │       ├── formations/page.tsx
    │       ├── realisations/page.tsx
    │       ├── messages/page.tsx # Coordonnées, réseaux sociaux & boîte de réception
    │       ├── apparence/page.tsx# Paramètres visuels autorisés par REGLES_DESIGN.md
    │       └── seo/page.tsx      # Titre, description, image OpenGraph
    ├── components/
    │   ├── ui/                   # Composants shadcn/ui adaptés à la palette
    │   ├── public/               # Header, Footer, Hero, About, Skills, Timeline, Projects, etc.
    │   └── admin/                # Sidebar, KPI cards, formulaires CRUD, uploaders, modales confirmation
    ├── lib/
    │   ├── supabase/
    │   │   ├── client.ts         # Client navigateur (clé publique anon uniquement)
    │   │   ├── server.ts         # Client serveur (cookies SSR)
    │   │   └── admin-guard.ts    # Vérification stricte de l'administrateur unique
    │   ├── validators/           # Schémas Zod par module (contact, profil, projet, etc.)
    │   └── queries/              # Requêtes de lecture typées (public & admin)
    ├── actions/                  # Server Actions (contact, auth, CRUD par module, upload)
    └── types/
        └── database.ts           # Types TypeScript alignés sur les 10 tables Supabase
```

---

## 4. Conventions de code

- **TypeScript strict :** Aucun `any` implicite ou explicite non justifié. Toutes les entités de base de données disposent d'interfaces strictes dans `src/types/database.ts`.
- **Séparation claire :**
  - Logique de validation dans `src/lib/validators/`.
  - Requêtes de lecture dans `src/lib/queries/`.
  - Mutations et vérifications d'autorisation dans `src/actions/`.
- **Composants :**
  - Petits, à responsabilité unique, réutilisables (pas de duplication entre formulaires de création/édition ou cartes similaires).
  - Server Components par défaut ; `'use client'` uniquement pour les composants interactifs.
- **Nommage :**
  - Fichiers composants en `kebab-case` ou `PascalCase` cohérent (`hero-section.tsx`, `project-card.tsx`).
  - Tables et colonnes PostgreSQL en `snake_case` français aligné sur le cahier des charges.
- **Qualité & Documentation :**
  - Commenter le *pourquoi* des règles métier/sécurité non évidentes.
  - Maintenir les fichiers `REGLES_DESIGN.md`, `REGLES_PROJET.md`, `README.md` et `JOURNAL_PROMPTS.md` à jour.

---

## 5. Modèle de données (Supabase PostgreSQL)

Toutes les tables disposent au minimum d'un `id` (`uuid`, clé primaire `gen_random_uuid()`), de `created_at` (`timestamptz`) et `updated_at` (`timestamptz`).

1. **`profil`** (ligne unique)
   - `nom`, `titre_professionnel`, `phrase_accroche`, `presentation_courte`, `a_propos_texte`, `vision_numerique`, `photo_url`, `photo_apropos_url`, `cv_url`, `email_contact`, `whatsapp`, `localisation`.
2. **`competences`**
   - `nom`, `categorie` (`outils_numeriques` | `competences_digitales` | `competences_professionnelles` | `competences_techniques`), `description`, `niveau` (optionnel, qualitatif), `est_validee` (booléen — garantit de n'afficher aucune compétence non confirmée), `ordre` (`integer`), `est_publie` (`boolean`).
3. **`experiences`**
   - `intitule_poste`, `organisation`, `date_debut`, `date_fin` (nullable si poste actuel), `en_cours` (`boolean`), `description_missions`, `competences_mobilisees` (`text[]`), `realisations_obtenues` (`text[]`), `ordre` (`integer`), `est_publie` (`boolean`).
4. **`projets`**
   - `slug` (unique), `titre`, `resume_court`, `description_complete`, `objectifs`, `etapes_realisation` (`text[]`), `resultats`, `categorie`, `technologies` (`text[]`), `date_realisation`, `image_url`, `lien_demo`, `lien_depot`, `est_publie` (`boolean`), `ordre` (`integer`).
5. **`formations`**
   - `nom_formation`, `etablissement`, `annee`, `description`, `diplome_obtenu`, `justificatif_url` (optionnel), `ordre` (`integer`), `est_publie` (`boolean`).
6. **`realisations`**
   - `titre`, `type_activite` (atelier, événement, contribution…), `description`, `date_evenement`, `image_url`, `ordre` (`integer`), `est_publie` (`boolean`).
7. **`liens_sociaux`**
   - `plateforme` (LinkedIn, GitHub, Instagram, etc.), `label`, `url`, `icone`, `ordre` (`integer`), `est_publie` (`boolean`).
8. **`messages`**
   - `nom`, `email`, `objet`, `message`, `est_lu` (`boolean`, défaut `false`), `created_at`.
9. **`apparence`** (ligne unique)
   - `couleur_principale` (défaut `#D96C9D`), `couleur_poudre` (défaut `#FCE8F0`), `couleur_profond` (défaut `#B83F75`), `rayon_bordure` (`12px` | `16px` | `20px`), `animations_actives` (`boolean`).
10. **`seo`** (ligne unique)
    - `titre_site`, `meta_description`, `mots_cles` (`text[]`), `og_image_url`, `url_canonique`.

---

## 6. Règles de gestion & Sécurité

1. **Unicité de l'administrateur :**
   - Un seul compte Supabase Auth est habilité à accéder à `/admin`.
   - Vérification double : côté application (`ADMIN_USER_ID` / `ADMIN_EMAIL` en variable d'environnement serveur) **et** dans les politiques RLS PostgreSQL (`auth.uid() = ...` ou table/claim dédié).
2. **Politiques RLS obligatoires sur les 10 tables :**
   - Tables publiques (`profil`, `apparence`, `seo`) : `SELECT` public ; `INSERT/UPDATE/DELETE` réservés à l'admin.
   - Tables publiables (`competences`, `experiences`, `projets`, `formations`, `realisations`, `liens_sociaux`) : `SELECT` public uniquement lorsque `est_publie = true` (et pour `competences`, `est_validee = true`) ; CRUD complet réservé à l'admin.
   - Table `messages` : `INSERT` public contrôlé (ou via Server Action vérifiée avec validation stricte) ; `SELECT`, `UPDATE` (marquer lu), `DELETE` strictement réservés à l'admin.
3. **Protection anti-spam & validation :**
   - Tous les formulaires sont validés par Zod côté client et côté serveur.
   - Le formulaire de contact inclut un champ honeypot caché et une limitation anti-abus.
4. **Contrôle des fichiers :**
   - Seuls les formats d'image sûrs (`jpg`, `jpeg`, `png`, `webp`) et `pdf` (pour le CV et justificatifs) sont acceptés après vérification du type MIME et de la taille.
5. **Confirmations & Intégrité des données :**
   - Toute suppression dans `/admin` exige une boîte de dialogue de confirmation explicite.
   - **Zéro donnée inventée :** Aucun diplôme, aucune expérience, aucune réalisation fictive ni compétence non validée par Soukeyna Dabo ne doit être affichée en production.
6. **Secrets :**
   - `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` uniquement côté client.
   - Jamais de clé `service_role` exposée au navigateur ni committée dans Git.

---

## 7. Méthode de travail progressive (Vibe Coding)

Chaque module est développé **uniquement sur demande explicite**, étape par étape :

1. Lire `REGLES_DESIGN.md` et `REGLES_PROJET.md`.
2. Analyser la fonctionnalité demandée.
3. Proposer la solution technique ciblée.
4. Développer uniquement le module demandé sans altérer le reste sans accord préalable.
5. Vérifier le fonctionnement (build, lint, TypeScript, logique métier, RLS).
6. Tester le rendu responsive (mobile `375px`, tablette `768px`, desktop `1280px+`).
7. Corriger toute erreur observée.
8. Expliquer clairement les modifications réalisées et comment tester.
9. Proposer un commit Git explicite et mettre à jour `JOURNAL_PROMPTS.md`.

---

## 8. Interdits techniques absolus

1. **Ne jamais développer tout le projet d'un seul bloc.**
2. **Ne jamais conserver les contenus principaux du portfolio uniquement en dur/statique dans le code** (tout doit provenir de Supabase).
3. **Ne jamais désactiver RLS** ou contourner les politiques de sécurité pour « aller plus vite ».
4. **Ne jamais exposer de clés secrètes** (`SUPABASE_SERVICE_ROLE_KEY`, tokens) dans `NEXT_PUBLIC_*`, dans le client ou dans Git.
5. **Ne jamais afficher une compétence non validée** ou inventer des informations de CV.
6. **Ne jamais accepter d'upload de fichiers non vérifiés** (type MIME + taille).
7. **Ne jamais introduire de dépendances lourdes inutiles** qui dégraderaient les performances ou les scores Lighthouse (< 90).
