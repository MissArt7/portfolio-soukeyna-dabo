"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { uploadFileToStorage } from "@/lib/supabase/storage";
import { realisationSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

export async function saveRealisationAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const raw = {
    titre: String(formData.get("titre") ?? ""),
    type_activite: String(formData.get("type_activite") ?? ""),
    description: String(formData.get("description") ?? ""),
    date_evenement: String(formData.get("date_evenement") ?? "") || null,
    est_publie: formData.get("est_publie") === "on",
    ordre: Number(formData.get("ordre") ?? 0) || 0,
  };

  const parsed = realisationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs de la réalisation.",
    };
  }

  const supabase = await createClient();
  let imageUrl = String(formData.get("existing_image_url") ?? "").trim() || null;

  const imageFile = formData.get("image_file");
  if (imageFile instanceof File && imageFile.size > 0) {
    const upload = await uploadFileToStorage(supabase, imageFile, {
      bucket: "portfolio-media",
      folder: "realisations",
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
    image_url: imageUrl,
  };

  if (id) {
    const { error } = await supabase
      .from("realisations")
      .update(payload)
      .eq("id", id);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de la modification de la réalisation.",
      };
    }
  } else {
    const { error } = await supabase.from("realisations").insert(payload);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de l'ajout de la réalisation.",
      };
    }
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/realisations");

  return {
    status: "success",
    message: id
      ? "Réalisation mise à jour avec succès."
      : "Réalisation ajoutée avec succès.",
  };
}

export async function deleteRealisationAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("realisations").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/realisations");
}

export async function moveRealisationOrderAction(
  id: string,
  newOrder: number
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase
    .from("realisations")
    .update({ ordre: Math.max(0, newOrder) })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/realisations");
}
