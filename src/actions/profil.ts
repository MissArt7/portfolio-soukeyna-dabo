"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { uploadFileToStorage } from "@/lib/supabase/storage";
import { profilSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";

export interface AdminActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function updateProfilAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Supabase n'est pas encore configuré.",
    };
  }

  const raw = {
    nom: String(formData.get("nom") ?? ""),
    titre_professionnel: String(formData.get("titre_professionnel") ?? ""),
    phrase_accroche: String(formData.get("phrase_accroche") ?? "") || null,
    presentation_courte:
      String(formData.get("presentation_courte") ?? "") || null,
    a_propos_texte: String(formData.get("a_propos_texte") ?? "") || null,
    vision_numerique: String(formData.get("vision_numerique") ?? "") || null,
    email_contact: String(formData.get("email_contact") ?? "") || null,
    whatsapp: String(formData.get("whatsapp") ?? "") || null,
    localisation: String(formData.get("localisation") ?? "") || null,
  };

  const parsed = profilSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs saisis.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profil")
    .update({
      ...parsed.data,
      email_contact: parsed.data.email_contact || null,
    })
    .eq("singleton_key", true);

  if (error) {
    return {
      status: "error",
      message: "Erreur lors de l'enregistrement du profil.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/profil");

  return {
    status: "success",
    message: "Profil mis à jour avec succès.",
  };
}

export async function uploadProfilMediaAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Supabase n'est pas encore configuré.",
    };
  }

  const field = String(formData.get("field") ?? "");
  const file = formData.get("file");

  if (
    field !== "photo_url" &&
    field !== "photo_apropos_url" &&
    field !== "cv_url"
  ) {
    return { status: "error", message: "Cible de fichier invalide." };
  }

  if (!(file instanceof File)) {
    return { status: "error", message: "Aucun fichier reçu." };
  }

  const supabase = await createClient();
  const isCv = field === "cv_url";

  const upload = await uploadFileToStorage(supabase, file, {
    bucket: isCv ? "portfolio-documents" : "portfolio-media",
    folder: isCv ? "cv" : "profil",
    kind: isCv ? "pdf" : "image",
  });

  if (upload.error || !upload.url) {
    return {
      status: "error",
      message: upload.error ?? "Erreur lors du téléversement.",
    };
  }

  const { error: dbError } = await supabase
    .from("profil")
    .update({ [field]: upload.url })
    .eq("singleton_key", true);

  if (dbError) {
    return {
      status: "error",
      message: "Fichier téléversé, mais échec de la liaison au profil.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/profil");

  return {
    status: "success",
    message: isCv
      ? "CV PDF mis à jour avec succès."
      : "Photo mise à jour avec succès.",
  };
}

export async function removeProfilMediaAction(
  field: "photo_url" | "photo_apropos_url" | "cv_url"
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas configuré." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profil")
    .update({ [field]: null })
    .eq("singleton_key", true);

  if (error) {
    return { status: "error", message: "Impossible de supprimer le lien." };
  }

  revalidatePath("/");
  revalidatePath("/admin/profil");

  return { status: "success", message: "Élément retiré du profil." };
}

export async function saveProfilMediaUrlAction(
  field: "photo_url" | "photo_apropos_url" | "cv_url",
  url: string
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  if (!url.startsWith("https://")) {
    return { status: "error", message: "URL de fichier invalide." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profil")
    .update({ [field]: url })
    .eq("singleton_key", true);

  if (error) {
    return {
      status: "error",
      message: "Échec de la mise à jour du profil dans Supabase.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/profil");

  return {
    status: "success",
    message:
      field === "cv_url"
        ? "CV PDF mis à jour avec succès."
        : "Photo mise à jour avec succès.",
  };
}
