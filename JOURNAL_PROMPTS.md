# JOURNAL DES PROMPTS & SUIVI DU PROJET

> Journal de bord du développement progressif (méthode *Vibe Coding*) pour le portfolio de **Soukeyna Dabo – Référente Digitale**.

---

## Étape 0 — Analyse, Architecture & Règles fondatrices

- **Date :** 2026-11-28
- **Prompt / Objectif :** Analyse complète du cahier des charges, inspiration éditoriale via `https://www.worksruthi.com/`, définition de l'architecture Next.js + Supabase, création de `REGLES_DESIGN.md` et `REGLES_PROJET.md`, proposition de maquette et liste des informations personnelles manquantes.
- **Réalisations :**
  - Analyse structurelle de `worksruthi.com` (navigation minimaliste, indexation `01–07`, sections aérées, footer structuré, pages études de cas).
  - Création de `REGLES_DESIGN.md` (palette stricte rose & blanc, `Playfair Display` + `Inter`, contraste WCAG, interdits).
  - Création de `REGLES_PROJET.md` (architecture, 10 tables Supabase, sécurité RLS 3 couches, méthode Vibe Coding).
- **Problèmes rencontrés :** Aucun.
- **Validation utilisateur :** Validé (`oui`).

---

## Étape 1 — Module 1 : Initialisation Next.js, Design System & Base projet

- **Date :** 2026-11-28
- **Objectif :** Initialiser le socle Next.js App Router + TypeScript + Tailwind CSS + shadcn/ui + polices `Playfair Display` & `Inter` + variables CSS de la palette rose & blanc + page `404` personnalisée + `README.md` + `.env.example`.
- **Réalisations :**
  - Installation de Node.js LTS (`v26.13.1`) via `winget`.
  - Initialisation Next.js `16.4.6` (App Router, TypeScript, Tailwind CSS v4, ESLint) et `shadcn/ui`.
  - Configuration des polices `Playfair Display` et `Inter` via `next/font/google` dans `src/app/layout.tsx`.
  - Configuration stricte de la palette rose et blanc (`#D96C9D`, `#FFFFFF`, `#FCE8F0`, `#B83F75`, `#F8F5F7`, `#302630`) dans `src/app/globals.css` et adaptation du composant `Button` (`src/components/ui/button.tsx`).
  - Création de la page d'aperçu Module 1 (`src/app/(public)/page.tsx`) et de la page 404 personnalisée (`src/app/not-found.tsx`).
  - Rédaction de `README.md`, `.env.example` et `JOURNAL_PROMPTS.md`.
- **Problèmes rencontrés et corrections :**
  - *Exécution `npm` sous PowerShell :* `npm.ps1` bloqué par la politique d'exécution PowerShell → contourné proprement via `npm.cmd` / `npx.cmd`.
  - *Panic Turbopack sur Windows avec `@tailwindcss/turbopack` :* remplacé par `@tailwindcss/postcss` avec `postcss.config.mjs` et nettoyage de `next.config.ts`.
  - *Installation Git :* `Git.Git` via `winget` a échoué avec le code `1` ; à réinstaller pour les commits Git.
- **Vérifications :** `npm.cmd run lint`, `npx.cmd tsc --noEmit` et `npm.cmd run build` (Turbopack) passent avec code `0`.
- **Statut :** Terminé ✓

---

## Étape 2 — Module 2 : Base de données Supabase, Types TypeScript & Middleware sécurisé

- **Date :** 2026-11-28
- **Objectif :** Créer le schéma SQL complet (10 tables), les politiques RLS, les buckets Storage, les types TypeScript stricts, les clients Supabase serveur/navigateur, les validateurs Zod et le middleware de protection des routes `/admin`.
- **Réalisations :**
  - `supabase/schema.sql`, `supabase/rls.sql`, `supabase/storage.sql`.
  - `src/types/database.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/admin-guard.ts`.
  - `src/lib/validators/index.ts` et `src/proxy.ts` (convention Next.js 16).
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` passés ✓.
- **Statut :** Terminé ✓

---

## Étape 3 — Modules 3, 4 & 5 : Sections publiques complètes & page détail projet

- **Date :** 2026-11-28
- **Objectif :** Construire toutes les sections publiques du portfolio (Header, Footer, Hero, À propos, Compétences, Expériences, Projets + `/projets/[slug]`, Formations, Réalisations, Contact) dans la charte rose et blanc.
- **Réalisations :**
  - `header.tsx`, `footer.tsx`, `src/app/(public)/layout.tsx`.
  - `hero-section.tsx`, `about-section.tsx`, `skills-section.tsx`, `experiences-section.tsx`, `projects-section.tsx`, `project-detail.tsx`, `formations-section.tsx`, `realisations-section.tsx`, `contact-section.tsx`.
  - `src/app/(public)/page.tsx` et `src/app/(public)/projets/[slug]/page.tsx`.
- **Problèmes rencontrés et corrections :**
  - Export `Linkedin` absent dans `lucide-react` → remplacé par `ExternalLink`.
  - `new Date().getFullYear()` avec `cacheComponents: true` → remplacé par constante `CURRENT_YEAR = 2026`.
  - Apostrophes non échappées → corrigées avec `&apos;`.
  - Prerender dynamique sur `/projets/[slug]` → résolu via `<Suspense>`.
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` passés ✓.
- **Statut :** Terminé ✓

---

## Étape 4 — Module 6 : Connexion des pages publiques & formulaire contact à Supabase

- **Date :** 2026-11-28
- **Objectif :** Connecter dynamiquement la page d'accueil, `/projets/[slug]` et le formulaire de contact à Supabase avec repli gracieux si `.env.local` n'est pas encore renseigné.
- **Réalisations :**
  - `next.config.ts`, `src/lib/queries/public.ts`, `src/actions/contact.ts`, `src/proxy.ts`.
  - Connexion de `contact-section.tsx` (`useActionState`), `src/app/(public)/page.tsx` et `src/app/(public)/projets/[slug]/page.tsx`.
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` passés ✓.
- **Statut :** Terminé ✓

---

## Étape 5 — Module 7 : Authentification Admin & Tableau de bord

- **Date :** 2026-11-28
- **Objectif :** Mettre en place l'espace d'administration sécurisé (`/admin/login` et `/admin`) dans la charte rose et blanc avec statistiques dynamiques.
- **Réalisations :**
  - `src/actions/auth.ts` (`loginAdmin`, `logoutAdmin`).
  - `src/app/admin/login/page.tsx`.
  - `src/components/admin/admin-sidebar.tsx` & `src/app/admin/(dashboard)/layout.tsx`.
  - `src/lib/queries/admin.ts` & `src/app/admin/(dashboard)/page.tsx`.
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` (`/admin`, `/admin/login`) passés ✓.
- **Statut :** Terminé ✓

---

## Étape 6 — Module 8 : Gestion du Profil, des Photos & du CV PDF (`/admin/profil`)

- **Date :** 2026-11-28
- **Objectif :** Permettre la mise à jour complète du profil, des coordonnées, des photos et du CV PDF via Supabase Storage.
- **Réalisations :**
  - `src/lib/supabase/storage.ts` : helper d'upload contrôlant strictement le type MIME (`jpg/png/webp` ≤ 5 Mo, `pdf` ≤ 10 Mo).
  - `src/actions/profil.ts` : `updateProfilAction`, `uploadProfilMediaAction`, `removeProfilMediaAction` protégées par `requireAdmin()`.
  - `src/lib/queries/admin.ts` : ajout de `getAdminProfil()`.
  - `src/components/admin/profil-form.tsx` & `src/app/admin/(dashboard)/profil/page.tsx` : interface `/admin/profil` rose et blanc avec confirmation avant suppression de média.
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` (`/admin/profil`) passés ✓.
- **Statut :** Terminé ✓

---

## Étape 7 — Module 9 : Gestion des Compétences & Expériences (`/admin/competences`, `/admin/experiences`)

- **Date :** 2026-11-28
- **Objectif :** Permettre l'ajout, la modification, la validation, la réorganisation et la suppression sécurisée des compétences et des expériences.
- **Réalisations :**
  - `src/actions/competences.ts` & `src/actions/experiences.ts` : CRUD complet + réorganisation, protégé par `requireAdmin()`.
  - `src/components/admin/status-banner.tsx` : composants partagés `AdminStatusBanner` et `ConfirmDeleteButton`.
  - `src/components/admin/competences-manager.tsx` & `src/app/admin/(dashboard)/competences/page.tsx`.
  - `src/components/admin/experiences-manager.tsx` & `src/app/admin/(dashboard)/experiences/page.tsx`.
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` (`/admin/competences`, `/admin/experiences`) passés ✓.
- **Statut :** Terminé ✓

---

## Étape 8 — Module 10 : Gestion des Projets, Formations & Réalisations (`/admin/projets`, `/admin/formations`, `/admin/realisations`)

- **Date :** 2026-11-28
- **Objectif :** Permettre le CRUD complet, l'upload d'images/justificatifs, la publication/masquage et la réorganisation pour les projets, formations et réalisations.
- **Réalisations :**
  - `src/lib/supabase/storage.ts` : ajout du type `"document"` (PDF + images ≤ 10 Mo) pour les justificatifs.
  - `src/actions/projets.ts`, `src/actions/formations.ts`, `src/actions/realisations.ts`.
  - `src/components/admin/projets-manager.tsx`, `formations-manager.tsx`, `realisations-manager.tsx` et leurs pages `/admin/*`.
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` (`/admin/projets`, `/admin/formations`, `/admin/realisations`) passés ✓.
- **Statut :** Terminé ✓

---

## Étape 9 — Module 11 : Contacts & Messages, Apparence, SEO & Métadonnées dynamiques

- **Date :** 2026-11-28
- **Objectif :** Finaliser l'administration avec la boîte de réception, les réseaux sociaux, les paramètres d'apparence bornés à `REGLES_DESIGN.md`, le SEO et le Footer dynamique.
- **Réalisations :**
  - `src/actions/messages.ts` & `src/actions/settings.ts` (garde-fou strict des nuances roses).
  - `src/components/admin/messages-manager.tsx`, `apparence-form.tsx`, `seo-form.tsx` et leurs pages `/admin/*`.
  - `src/app/(public)/layout.tsx`, `src/components/public/footer.tsx`, `src/app/(public)/page.tsx` (`generateMetadata` dynamique).
- **Vérifications :** `eslint`, `tsc --noEmit` et `npm run build` (toutes les routes publiques et `/admin/*`) passés ✓.
- **Statut :** Terminé ✓
