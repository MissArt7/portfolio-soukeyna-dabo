# RÈGLES DE DESIGN – PORTFOLIO SOUKEYNA DABO

> Document de référence officiel de l'identité visuelle, de la direction artistique et des règles d'interface du portfolio professionnel de **Soukeyna Dabo – Référente Digitale**.  
> Tout composant public ou d'administration (`/admin`) doit respecter strictement ce document.

---

## 1. Identité visuelle & Direction artistique

- **Propriétaire :** Soukeyna Dabo — *Référente Digitale*
- **Positionnement :** Professionnelle du numérique spécialisée dans l'utilisation et l'accompagnement aux outils digitaux.
- **Ambiance générale :** Féminine, élégante, moderne, raffinée, minimaliste, chaleureuse et résolument professionnelle/technologique.
- **Inspiration éditoriale (issue de `worksruthi.com`, transposée à l'univers rose & blanc) :**
  - Mise en scène éditoriale respirante avec de larges marges blanches.
  - Rythme visuel structuré par une **numérotation éditoriale discrète** (`01`, `02`, `03`…) pour les sections, compétences et réalisations.
  - Compositions asymétriques équilibrées (Hero photo/texte côte à côte, grilles épurées, chronologie claire, footer structuré avec index de navigation).
  - Détails interactifs subtils (micro-animations de révélation au scroll, survols doux, bouton flottant discret d'accès rapide au contact une fois l'écran d'accueil dépassé).

---

## 2. Palette de couleurs officielle

L'ensemble du site public **et** de l'espace administrateur (`/admin`) repose exclusivement sur le **rose** et le **blanc** (ainsi que leurs nuances neutres rosées).

### Couleurs principales

| Rôle | Nom | Code Hex | Usage principal |
|---|---|---|---|
| Couleur primaire | **Rose principal** | `#D96C9D` | Boutons principaux, icônes clés, filets décoratifs, indicateurs actifs |
| Fond principal | **Blanc** | `#FFFFFF` | Arrière-plan général, fond des cartes, textes sur boutons foncés |
| Surface secondaire | **Rose poudré** | `#FCE8F0` | Sections secondaires alternées, fonds de badges, états survol doux, encarts |
| Accent & Survol | **Rose profond** | `#B83F75` | Boutons au survol, liens texte accessibles sur fond clair, titres d'accent, anneaux de focus |
| Surface neutre | **Gris rosé** | `#F8F5F7` | Zones d'appui, fond de l'espace admin, champs de formulaire au repos, séparateurs subtils |
| Texte principal | **Texte foncé** | `#302630` | Titres (`Playfair Display`), corps de texte (`Inter`), icônes sombres |

### Nuances dérivées autorisées (système uniquement)

Pour les bordures, états désactivés, ombres et retours de validation sans introduire de couleurs étrangères :
- **Bordure rosée douce :** `#F2D9E4` (ou `#D96C9D` à 20 % d'opacité)
- **Texte secondaire :** `#6A586A` (variante adoucie de `#302630`, contraste conforme WCAG AA sur `#FFFFFF` et `#FCE8F0`)
- **Ombre portée légère :** `rgba(48, 38, 48, 0.05)` et `rgba(217, 108, 157, 0.10)`
- **État succès (formulaire/admin) :** `#B83F75` sur fond `#FCE8F0` avec bordure `#D96C9D` (retour positif élégant dans la charte)
- **État erreur / suppression (formulaire/admin) :** `#9E2A5B` (bordeaux rosé profond) sur fond `#FDF2F6` avec bordure `#B83F75`

### Règle d'accessibilité & de contraste (Lighthouse ≥ 90)
- Sur `#FFFFFF` et `#FCE8F0`, les textes courants utilisent `#302630` ou `#6A586A`.
- Pour les petits textes d'accent (liens, numéros `01`, labels de catégorie), privilégier **`#B83F75`** plutôt que `#D96C9D` afin de garantir un ratio de contraste ≥ 4.5:1.
- Pour les boutons primaires `#D96C9D` avec texte `#FFFFFF`, utiliser une graisse semi-bold (`600`) et une taille lisible (≥ `15px`–`16px`), avec passage à `#B83F75` au survol et au focus.

---

## 3. Typographie

Chargement optimisé via `next/font/google` (aucun flash typographique, performances optimales).

| Usage | Police | Graisses | Rôle |
|---|---|---|---|
| **Titres & Accents éditoriaux** | `Playfair Display` | `500`, `600`, `700` (+ italique élégant sur certains mots-clés) | H1, H2, H3, citations, titres de cartes projets phares |
| **Textes, UI & Navigation** | `Inter` | `400`, `500`, `600` | Paragraphes, navigation, badges, formulaires, tableaux et interface `/admin` |

### Échelle typographique (Mobile First → Desktop)
- **H1 (Hero) :** `2.25rem` (36px) → `3.5rem` (56px), `line-height: 1.12`, `letter-spacing: -0.02em`, `Playfair Display`
- **H2 (Titres de section) :** `1.75rem` (28px) → `2.5rem` (40px), `line-height: 1.2`, `Playfair Display`
- **H3 (Titres de cartes / sous-sections) :** `1.25rem` (20px) → `1.5rem` (24px), `line-height: 1.3`, `Playfair Display`
- **Sur-titres / Index (`01 — À PROPOS`) :** `0.75rem` (12px) → `0.8125rem` (13px), `Inter` `600`, majuscules, `letter-spacing: 0.12em`, couleur `#B83F75`
- **Corps de texte :** `1rem` (16px) → `1.0625rem` (17px), `line-height: 1.7`, `Inter` `400`, couleur `#302630`
- **Texte secondaire / Métadonnées :** `0.875rem` (14px), `line-height: 1.5`, `Inter`, couleur `#6A586A`

---

## 4. Espacements & Rythme de mise en page

- **Conteneur principal :** `max-w-6xl` (`1152px`) centré, avec gouttières horizontales `px-5 sm:px-8 lg:px-12`.
- **Rythme vertical des sections :**
  - Mobile : `py-16` (`64px`)
  - Tablette : `py-20` (`80px`)
  - Desktop : `py-28` (`112px`)
- **Alternance des fonds (rythme respirant) :**
  1. Hero : `#FFFFFF` avec halo/forme organique très subtil `#FCE8F0`
  2. À propos : `#FCE8F0` (rose poudré)
  3. Compétences : `#FFFFFF`
  4. Expériences : `#F8F5F7` (gris rosé)
  5. Projets : `#FFFFFF`
  6. Formations & Certifications : `#FCE8F0`
  7. Réalisations : `#FFFFFF`
  8. Contact & CV : `#F8F5F7` / carte `#FFFFFF`
  9. Footer : `#FCE8F0` ou `#FFFFFF` avec bordure supérieure `#F2D9E4`
- **Espacement interne des cartes :** `p-6 sm:p-8`, écart entre cartes `gap-6` à `gap-8`.

---

## 5. Composants UI & Règles stylistiques

Basés sur `shadcn/ui` et personnalisés via variables CSS Tailwind :

- **Boutons :**
  - *Primaire :* fond `#D96C9D`, texte `#FFFFFF`, `rounded-full` ou `rounded-xl`, `px-6 py-3`, transition douce vers `#B83F75` au survol, légère élévation (`-translate-y-0.5`).
  - *Secondaire (outline) :* fond `#FFFFFF`, bordure `1px solid #D96C9D`, texte `#B83F75`, survol fond `#FCE8F0`.
  - *Discret / Éditorial :* texte `#B83F75` souligné au survol par une ligne fine qui s'étire.
- **Cartes (Compétences, Projets, Formations, Réalisations) :**
  - Fond `#FFFFFF`, bordure `1px solid #F2D9E4`, coins légèrement arrondis (`rounded-2xl`), ombre très légère (`shadow-[0_8px_30px_rgba(48,38,48,0.04)]`).
  - Au survol : bordure passe à `#D96C9D`, ombre légèrement accentuée (`rgba(217,108,157,0.12)`), transition `300ms ease-out`.
- **Badges / Tags (Technologies, Catégories) :**
  - Fond `#FCE8F0`, texte `#B83F75`, `rounded-full`, `px-3 py-1`, `text-xs font-medium`.
- **Icônes :**
  - Librairie `lucide-react` avec trait fin (`strokeWidth={1.5}`), couleur `#D96C9D` ou `#B83F75`.
- **Champs de formulaire :**
  - Fond `#FFFFFF` (ou `#F8F5F7`), bordure `#EBD2DD`, `rounded-xl`, focus `ring-2 ring-[#D96C9D]/30 border-[#B83F75]`.
- **Espace Administrateur (`/admin`) :**
  - Fond global `#F8F5F7`, sidebar blanche (`#FFFFFF`) avec élément actif surligné en `#FCE8F0` et texte/icône `#B83F75`.
  - Cartes de statistiques KPI épurées sur fond `#FFFFFF`.
  - Modales de confirmation avant toute suppression.

---

## 6. Responsive Design (Mobile First)

- Conception systématique à partir de `320px` / `375px` puis adaptation vers :
  - `sm` (`640px`) : grands smartphones
  - `md` (`768px`) : tablettes (grilles 2 colonnes)
  - `lg` (`1024px`) : ordinateurs portables (Hero 2 colonnes, sidebar admin fixe, grilles 3 colonnes)
  - `xl` (`1280px`) : grands écrans
- **Navigation mobile :** Header épuré (Logo/Nom à gauche, bouton hamburger fin à droite ouvrant un tiroir plein écran ou latéral doux sur fond `#FFFFFF` / `#FCE8F0`).
- **Zones tactiles :** Minimum `44px × 44px` pour tous les liens, boutons et contrôles mobiles.
- **Images :** Chargement via `next/image` avec `sizes` adaptés, ratio préservé (`aspect-[4/3]` ou `aspect-square`), zéro débordement horizontal (`overflow-x-hidden` maîtrisé).

---

## 7. Animations & Micro-interactions

Les animations servent la fluidité et l'élégance, jamais la démonstration excessive :
- **Apparition au scroll :** Fade-in (`opacity: 0 → 1`) + léger glissement vertical (`translateY: 14px → 0`), durée `500ms`, courbe `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Transitions interactives :** `200ms` à `300ms` (`transition-all duration-300 ease-out`).
- **Survol des images projets :** Zoom très doux (`scale-[1.03]`, `duration-500`) à l'intérieur d'un conteneur `overflow-hidden`.
- **Accessibilité mouvement :** Obligation de respecter `@media (prefers-reduced-motion: reduce)` en désactivant ou réduisant les déplacements.

---

## 8. Paramètres modifiables depuis l'Admin (`apparence`)

L'administratrice peut ajuster depuis `/admin/apparence` uniquement des paramètres encadrés :
- Nuance du rose principal (parmi une sélection de roses validés ou contrôle de teinte borné).
- Nuance du rose poudré / accent profond autorisé.
- Rayon des coins des cartes (subtil : `12px` / `16px` / `20px`).
- Activation/désactivation des animations douces d'apparition.
- Affichage ou non de sections optionnelles si vides.

---

## 9. Interdits graphiques absolus

1. **Aucune couleur étrangère à la palette :** Interdiction stricte d'introduire du bleu, du violet, du vert vif, du jaune, de l'orange ou du noir pur `#000000` (utiliser `#302630`).
2. **Aucun effet visuel excessif :** Pas de néons, pas de dégradés criards multicolores, pas de parallaxe agressive, pas de curseurs intrusifs, pas d'animations rapides ou clignotantes.
3. **Aucune surcharge visuelle :** Ne jamais entasser texte, bordures épaisses et ombres lourdes dans une même carte ; préserver les espaces blancs.
4. **Aucune incohérence typographique :** Ne jamais utiliser plus de deux familles de polices (`Playfair Display` et `Inter`).
5. **Aucun contenu visuel trompeur :** Pas de barres de pourcentage arbitraires (ex. « 92 % ») sur les compétences si non justifiées ; préférer des niveaux qualitatifs clairs ou une présentation épurée par catégories.
