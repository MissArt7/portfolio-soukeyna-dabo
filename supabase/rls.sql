-- ============================================================================
-- POLITIQUES ROW LEVEL SECURITY (RLS) — PORTFOLIO SOUKEYNA DABO
-- Exécuter ce script après schema.sql dans l'éditeur SQL de Supabase.
-- ============================================================================

-- Table technique protégée identifiant l'unique administrateur autorisé.
-- Aucune politique publique n'est accordée sur cette table : elle ne peut être
-- modifiée que depuis le Dashboard SQL Supabase (rôle postgres/service_role).
create table if not exists public.admin_autorise (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_autorise enable row level security;

-- Après création de votre compte dans Authentication -> Users, exécutez :
-- insert into public.admin_autorise (user_id) values ('REMPLACER_PAR_VOTRE_UUID');

-- Fonction de vérification de l'administrateur unique
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_autorise a
    where a.user_id = auth.uid()
  );
$$;

-- Activation de RLS sur l'ensemble des 10 tables métier
alter table public.profil enable row level security;
alter table public.competences enable row level security;
alter table public.experiences enable row level security;
alter table public.projets enable row level security;
alter table public.formations enable row level security;
alter table public.realisations enable row level security;
alter table public.liens_sociaux enable row level security;
alter table public.messages enable row level security;
alter table public.apparence enable row level security;
alter table public.seo enable row level security;

-- ----------------------------------------------------------------------------
-- Tables à lecture publique intégrale (profil, apparence, seo)
-- ----------------------------------------------------------------------------
drop policy if exists "Lecture publique profil" on public.profil;
create policy "Lecture publique profil"
  on public.profil for select
  using (true);

drop policy if exists "Ecriture admin profil" on public.profil;
create policy "Ecriture admin profil"
  on public.profil for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Lecture publique apparence" on public.apparence;
create policy "Lecture publique apparence"
  on public.apparence for select
  using (true);

drop policy if exists "Ecriture admin apparence" on public.apparence;
create policy "Ecriture admin apparence"
  on public.apparence for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Lecture publique seo" on public.seo;
create policy "Lecture publique seo"
  on public.seo for select
  using (true);

drop policy if exists "Ecriture admin seo" on public.seo;
create policy "Ecriture admin seo"
  on public.seo for all
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- Compétences : publiques uniquement si publiées ET validées par Soukeyna
-- ----------------------------------------------------------------------------
drop policy if exists "Lecture publique competences validees" on public.competences;
create policy "Lecture publique competences validees"
  on public.competences for select
  using ((est_publie = true and est_validee = true) or public.is_admin());

drop policy if exists "Ecriture admin competences" on public.competences;
create policy "Ecriture admin competences"
  on public.competences for all
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- Expériences, Projets, Formations, Réalisations, Liens sociaux
-- ----------------------------------------------------------------------------
drop policy if exists "Lecture publique experiences publiees" on public.experiences;
create policy "Lecture publique experiences publiees"
  on public.experiences for select
  using (est_publie = true or public.is_admin());

drop policy if exists "Ecriture admin experiences" on public.experiences;
create policy "Ecriture admin experiences"
  on public.experiences for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Lecture publique projets publies" on public.projets;
create policy "Lecture publique projets publies"
  on public.projets for select
  using (est_publie = true or public.is_admin());

drop policy if exists "Ecriture admin projets" on public.projets;
create policy "Ecriture admin projets"
  on public.projets for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Lecture publique formations publiees" on public.formations;
create policy "Lecture publique formations publiees"
  on public.formations for select
  using (est_publie = true or public.is_admin());

drop policy if exists "Ecriture admin formations" on public.formations;
create policy "Ecriture admin formations"
  on public.formations for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Lecture publique realisations publiees" on public.realisations;
create policy "Lecture publique realisations publiees"
  on public.realisations for select
  using (est_publie = true or public.is_admin());

drop policy if exists "Ecriture admin realisations" on public.realisations;
create policy "Ecriture admin realisations"
  on public.realisations for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Lecture publique liens sociaux publies" on public.liens_sociaux;
create policy "Lecture publique liens sociaux publies"
  on public.liens_sociaux for select
  using (est_publie = true or public.is_admin());

drop policy if exists "Ecriture admin liens sociaux" on public.liens_sociaux;
create policy "Ecriture admin liens sociaux"
  on public.liens_sociaux for all
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- Messages : insertion publique contrôlée, lecture/modification/suppression admin
-- ----------------------------------------------------------------------------
drop policy if exists "Envoi public messages" on public.messages;
create policy "Envoi public messages"
  on public.messages for insert
  with check (
    est_lu = false
    and char_length(trim(nom)) between 2 and 120
    and char_length(trim(email)) between 5 and 254
    and char_length(trim(objet)) between 2 and 200
    and char_length(trim(message)) between 10 and 5000
  );

drop policy if exists "Lecture admin messages" on public.messages;
create policy "Lecture admin messages"
  on public.messages for select
  using (public.is_admin());

drop policy if exists "Mise a jour admin messages" on public.messages;
create policy "Mise a jour admin messages"
  on public.messages for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Suppression admin messages" on public.messages;
create policy "Suppression admin messages"
  on public.messages for delete
  using (public.is_admin());
