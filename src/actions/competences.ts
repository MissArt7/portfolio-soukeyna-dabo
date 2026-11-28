"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { competenceSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

export async function saveCompetenceAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const raw = {
    nom: String(formData.get("nom") ?? ""),
    categorie: String(formData.get("categorie") ?? ""),
    description: String(formData.get("description") ?? "") || null,
    niveau: String(formData.get("niveau") ?? "") || null,
    est_validee: formData.get("est_validee") === "on",
    est_publie: formData.get("est_publie") === "on",
    ordre: Number(formData.get("ordre") ?? 0) || 0,
  };

  const parsed = competenceSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs de la compétence.",
    };
  }

  const supabase = await createClient();

  if (id) {
    const { error } = await supabase
      .from("competences")
      .update(parsed.data)
      .eq("id", id);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de la modification de la compétence.",
      };
    }
  } else {
    const { error } = await supabase.from("competences").insert(parsed.data);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de l'ajout de la compétence.",
      };
    }
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/competences");

  return {
    status: "success",
    message: id
      ? "Compétence mise à jour avec succès."
      : "Compétence ajoutée avec succès.",
  };
}

export async function deleteCompetenceAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("competences").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/competences");
}

export async function moveCompetenceOrderAction(
  id: string,
  newOrder: number
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase
    .from("competences")
    .update({ ordre: Math.max(0, newOrder) })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/competences");
}
