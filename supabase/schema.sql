-- ============================================================================
-- SCHÉMA SUPABASE POSTGRESQL — PORTFOLIO SOUKEYNA DABO
-- Exécuter ce script en premier dans l'éditeur SQL de Supabase.
-- ============================================================================

create extension if not exists "pgcrypto";

-- Fonction générique de mise à jour automatique du champ updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. Table : profil (enregistrement unique)
-- ----------------------------------------------------------------------------
create table if not exists public.profil (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  nom text not null default 'Soukeyna Dabo',
  titre_professionnel text not null default 'Référente Digitale',
  phrase_accroche text,
  presentation_courte text,
  a_propos_texte text,
  vision_numerique text,
  photo_url text,
  photo_apropos_url text,
  cv_url text,
  email_contact text,
  whatsapp text,
  localisation text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profil_updated_at on public.profil;
create trigger trg_profil_updated_at
  before update on public.profil
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. Table : competences
-- ----------------------------------------------------------------------------
create table if not exists public.competences (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  categorie text not null check (
    categorie in (
      'outils_numeriques',
      'competences_digitales',
      'competences_professionnelles',
      'competences_techniques'
    )
  ),
  description text,
  niveau text,
  -- Garantit qu'aucune compétence non confirmée n'apparaisse publiquement
  est_validee boolean not null default false,
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_competences_public
  on public.competences (est_publie, est_validee, categorie, ordre);

drop trigger if exists trg_competences_updated_at on public.competences;
create trigger trg_competences_updated_at
  before update on public.competences
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Table : experiences
-- ----------------------------------------------------------------------------
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  intitule_poste text not null,
  organisation text not null,
  date_debut date not null,
  date_fin date,
  en_cours boolean not null default false,
  description_missions text not null,
  competences_mobilisees text[] not null default '{}',
  realisations_obtenues text[] not null default '{}',
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_experiences_public
  on public.experiences (est_publie, ordre, date_debut desc);

drop trigger if exists trg_experiences_updated_at on public.experiences;
create trigger trg_experiences_updated_at
  before update on public.experiences
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. Table : projets
-- ----------------------------------------------------------------------------
create table if not exists public.projets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  titre text not null,
  resume_court text not null,
  description_complete text not null,
  objectifs text,
  etapes_realisation text[] not null default '{}',
  resultats text,
  categorie text not null,
  technologies text[] not null default '{}',
  date_realisation text,
  image_url text,
  lien_demo text,
  lien_depot text,
  est_publie boolean not null default false,
  ordre integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projets_public
  on public.projets (est_publie, ordre, created_at desc);

drop trigger if exists trg_projets_updated_at on public.projets;
create trigger trg_projets_updated_at
  before update on public.projets
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. Table : formations
-- ----------------------------------------------------------------------------
create table if not exists public.formations (
  id uuid primary key default gen_random_uuid(),
  nom_formation text not null,
  etablissement text not null,
  annee text not null,
  description text,
  diplome_obtenu text,
  justificatif_url text,
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_formations_public
  on public.formations (est_publie, ordre);

drop trigger if exists trg_formations_updated_at on public.formations;
create trigger trg_formations_updated_at
  before update on public.formations
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Table : realisations
-- ----------------------------------------------------------------------------
create table if not exists public.realisations (
  id uuid primary key default gen_random_uuid(),
  titre text not null,
  type_activite text not null,
  description text not null,
  date_evenement text,
  image_url text,
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_realisations_public
  on public.realisations (est_publie, ordre);

drop trigger if exists trg_realisations_updated_at on public.realisations;
create trigger trg_realisations_updated_at
  before update on public.realisations
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 7. Table : liens_sociaux
-- ----------------------------------------------------------------------------
create table if not exists public.liens_sociaux (
  id uuid primary key default gen_random_uuid(),
  plateforme text not null,
  label text not null,
  url text not null,
  icone text,
  ordre integer not null default 0,
  est_publie boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_liens_sociaux_public
  on public.liens_sociaux (est_publie, ordre);

drop trigger if exists trg_liens_sociaux_updated_at on public.liens_sociaux;
create trigger trg_liens_sociaux_updated_at
  before update on public.liens_sociaux
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. Table : messages
-- ----------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (char_length(trim(nom)) between 2 and 120),
  email text not null check (char_length(trim(email)) between 5 and 254),
  objet text not null check (char_length(trim(objet)) between 2 and 200),
  message text not null check (char_length(trim(message)) between 10 and 5000),
  est_lu boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_messages_created_at
  on public.messages (created_at desc);

drop trigger if exists trg_messages_updated_at on public.messages;
create trigger trg_messages_updated_at
  before update on public.messages
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 9. Table : apparence (enregistrement unique, borné à REGLES_DESIGN.md)
-- ----------------------------------------------------------------------------
create table if not exists public.apparence (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  couleur_principale text not null default '#D96C9D' check (couleur_principale ~ '^#[0-9A-Fa-f]{6}$'),
  couleur_poudre text not null default '#FCE8F0' check (couleur_poudre ~ '^#[0-9A-Fa-f]{6}$'),
  couleur_profond text not null default '#B83F75' check (couleur_profond ~ '^#[0-9A-Fa-f]{6}$'),
  rayon_bordure text not null default '16px' check (rayon_bordure in ('12px', '16px', '20px')),
  animations_actives boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_apparence_updated_at on public.apparence;
create trigger trg_apparence_updated_at
  before update on public.apparence
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 10. Table : seo (enregistrement unique)
-- ----------------------------------------------------------------------------
create table if not exists public.seo (
  id uuid primary key default gen_random_uuid(),
  singleton_key boolean not null default true unique check (singleton_key = true),
  titre_site text not null default 'Soukeyna Dabo — Référente Digitale',
  meta_description text not null default 'Portfolio professionnel de Soukeyna Dabo, Référente Digitale.',
  mots_cles text[] not null default '{}',
  og_image_url text,
  url_canonique text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_seo_updated_at on public.seo;
create trigger trg_seo_updated_at
  before update on public.seo
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Données initiales minimales (aucune donnée personnelle inventée)
-- ----------------------------------------------------------------------------
insert into public.profil (singleton_key, nom, titre_professionnel)
values (true, 'Soukeyna Dabo', 'Référente Digitale')
on conflict (singleton_key) do nothing;

insert into public.apparence (singleton_key)
values (true)
on conflict (singleton_key) do nothing;

insert into public.seo (singleton_key)
values (true)
on conflict (singleton_key) do nothing;
