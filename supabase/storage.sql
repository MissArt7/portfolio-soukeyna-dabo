-- ============================================================================
-- CONFIGURATION SUPABASE STORAGE — PORTFOLIO SOUKEYNA DABO
-- Exécuter ce script après rls.sql dans l'éditeur SQL de Supabase.
-- ============================================================================

-- Bucket images (photos profil, visuels projets, réalisations, image OG)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- 5 Mo max
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Bucket documents (CV PDF et justificatifs de formations)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-documents',
  'portfolio-documents',
  true,
  10485760, -- 10 Mo max
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Politiques Storage : lecture publique des médias publiés, gestion admin stricte
drop policy if exists "Lecture publique portfolio media" on storage.objects;
create policy "Lecture publique portfolio media"
  on storage.objects for select
  using (bucket_id in ('portfolio-media', 'portfolio-documents'));

drop policy if exists "Upload admin portfolio" on storage.objects;
create policy "Upload admin portfolio"
  on storage.objects for insert
  with check (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_admin()
  );

drop policy if exists "Modification admin portfolio" on storage.objects;
create policy "Modification admin portfolio"
  on storage.objects for update
  using (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_admin()
  )
  with check (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_admin()
  );

drop policy if exists "Suppression admin portfolio" on storage.objects;
create policy "Suppression admin portfolio"
  on storage.objects for delete
  using (
    bucket_id in ('portfolio-media', 'portfolio-documents')
    and public.is_admin()
  );
