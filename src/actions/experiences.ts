"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { experienceSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

function parseLines(raw: string): string[] {
  return raw
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function saveExperienceAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const enCours = formData.get("en_cours") === "on";
  const dateFinRaw = String(formData.get("date_fin") ?? "").trim();

  const raw = {
    intitule_poste: String(formData.get("intitule_poste") ?? ""),
    organisation: String(formData.get("organisation") ?? ""),
    date_debut: String(formData.get("date_debut") ?? ""),
    date_fin: enCours || !dateFinRaw ? null : dateFinRaw,
    en_cours: enCours,
    description_missions: String(formData.get("description_missions") ?? ""),
    competences_mobilisees: parseLines(
      String(formData.get("competences_mobilisees") ?? "")
    ),
    realisations_obtenues: String(formData.get("realisations_obtenues") ?? "")
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean),
    est_publie: formData.get("est_publie") === "on",
    ordre: Number(formData.get("ordre") ?? 0) || 0,
  };

  const parsed = experienceSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs de l'expérience.",
    };
  }

  const supabase = await createClient();

  if (id) {
    const { error } = await supabase
      .from("experiences")
      .update(parsed.data)
      .eq("id", id);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de la modification de l'expérience.",
      };
    }
  } else {
    const { error } = await supabase.from("experiences").insert(parsed.data);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de l'ajout de l'expérience.",
      };
    }
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/experiences");

  return {
    status: "success",
    message: id
      ? "Expérience mise à jour avec succès."
      : "Expérience ajoutée avec succès.",
  };
}

export async function deleteExperienceAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("experiences").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/experiences");
}

export async function moveExperienceOrderAction(
  id: string,
  newOrder: number
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase
    .from("experiences")
    .update({ ordre: Math.max(0, newOrder) })
    .eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/experiences");
}
