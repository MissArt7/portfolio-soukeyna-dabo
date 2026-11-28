"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { uploadFileToStorage } from "@/lib/supabase/storage";
import { formationSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

export async function saveFormationAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const raw = {
    nom_formation: String(formData.get("nom_formation") ?? ""),
    etablissement: String(formData.get("etablissement") ?? ""),
    annee: String(formData.get("annee") ?? ""),
    description: String(formData.get("description") ?? "") || null,
    diplome_obtenu: String(formData.get("diplome_obtenu") ?? "") || null,
    est_publie: formData.get("est_publie") === "on",
    ordre: Number(formData.get("ordre") ?? 0) || 0,
  };

  const parsed = formationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs de la formation.",
    };
  }

  const supabase = await createClient();
  let justificatifUrl =
    String(formData.get("existing_justificatif_url") ?? "").trim() || null;

  const file = formData.get("justificatif_file");
  if (file instanceof File && file.size > 0) {
    const upload = await uploadFileToStorage(supabase, file, {
      bucket: "portfolio-documents",
      folder: "formations",
      kind: "document",
    });
    if (upload.error || !upload.url) {
      return {
        status: "error",
        message: upload.error ?? "Erreur lors de l'upload du justificatif.",
      };
    }
    justificatifUrl = upload.url;
  }

  const payload = {
    ...parsed.data,
    justificatif_url: justificatifUrl,
  };

  if (id) {
    const { error } = await supabase
      .from("formations")
      .update(payload)
      .eq("id", id);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de la modification de la formation.",
      };
    }
  } else {
    const { error } = await supabase.from("formations").insert(payload);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de l'ajout de la formation.",
      };
    }
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/formations");

  return {
    status: "success",
    message: id
      ? "Formation mise à jour avec succès."
      : "Formation ajoutée avec succès.",
  };
}

export async function deleteFormationAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("formations").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/formations");
}

export async function moveFormationOrderAction(
  id: string,
  newOrder: number
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase
    .from("formations")
    .update({ ordre: Math.max(0, newOrder) })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/formations");
}
