"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { uploadFileToStorage } from "@/lib/supabase/storage";
import { projetSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function saveProjetAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const titre = String(formData.get("titre") ?? "");
  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugInput ? slugify(slugInput) : slugify(titre);

  const raw = {
    slug,
    titre,
    resume_court: String(formData.get("resume_court") ?? ""),
    description_complete: String(formData.get("description_complete") ?? ""),
    objectifs: String(formData.get("objectifs") ?? "") || null,
    etapes_realisation: String(formData.get("etapes_realisation") ?? "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean),
    resultats: String(formData.get("resultats") ?? "") || null,
    categorie: String(formData.get("categorie") ?? ""),
    technologies: String(formData.get("technologies") ?? "")
      .split(/,|\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean),
    date_realisation: String(formData.get("date_realisation") ?? "") || null,
    lien_demo: String(formData.get("lien_demo") ?? "").trim() || null,
    lien_depot: String(formData.get("lien_depot") ?? "").trim() || null,
    est_publie: formData.get("est_publie") === "on",
    ordre: Number(formData.get("ordre") ?? 0) || 0,
  };

  const parsed = projetSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs du projet.",
    };
  }

  const supabase = await createClient();
  let imageUrl = String(formData.get("existing_image_url") ?? "").trim() || null;

  const imageFile = formData.get("image_file");
  if (imageFile instanceof File && imageFile.size > 0) {
    const upload = await uploadFileToStorage(supabase, imageFile, {
      bucket: "portfolio-media",
      folder: "projets",
      kind: "image",
    });
    if (upload.error || !upload.url) {
      return {
        status: "error",
        message: upload.error ?? "Erreur lors de l'upload de l'image.",
      };
    }
    imageUrl = upload.url;
  }

  const payload = {
    ...parsed.data,
    lien_demo: parsed.data.lien_demo || null,
    lien_depot: parsed.data.lien_depot || null,
    image_url: imageUrl,
  };

  if (id) {
    const { error } = await supabase.from("projets").update(payload).eq("id", id);
    if (error) {
      return {
        status: "error",
        message: "Erreur lors de la modification du projet (vérifiez le slug unique).",
      };
    }
  } else {
    const { error } = await supabase.from("projets").insert(payload);
    if (error) {
      return {
        status: "error",
        message: "Erreur lors de l'ajout du projet (vérifiez le slug unique).",
      };
    }
  }

  revalidatePath("/");
  revalidatePath(`/projets/${payload.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/projets");

  return {
    status: "success",
    message: id ? "Projet mis à jour avec succès." : "Projet ajouté avec succès.",
  };
}

export async function toggleProjetPublishAction(
  id: string,
  estPublie: boolean
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase
    .from("projets")
    .update({ est_publie: estPublie })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/projets");
}

export async function deleteProjetAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("projets").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/projets");
}

export async function moveProjetOrderAction(
  id: string,
  newOrder: number
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase
    .from("projets")
    .update({ ordre: Math.max(0, newOrder) })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/projets");
}
