"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

const lienSocialSchema = z.object({
  plateforme: z.string().trim().min(2).max(60),
  label: z.string().trim().min(2).max(80),
  url: z.string().trim().url("L'URL doit commencer par https:// ou http://"),
  ordre: z.number().int().min(0).default(0),
  est_publie: z.boolean().default(true),
});

export async function toggleMessageReadAction(
  id: string,
  estLu: boolean
): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("messages").update({ est_lu: estLu }).eq("id", id);

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}

export async function deleteMessageAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("messages").delete().eq("id", id);

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}

export async function saveLienSocialAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const raw = {
    plateforme: String(formData.get("plateforme") ?? ""),
    label: String(formData.get("label") ?? ""),
    url: String(formData.get("url") ?? ""),
    ordre: Number(formData.get("ordre") ?? 0) || 0,
    est_publie: formData.get("est_publie") === "on",
  };

  const parsed = lienSocialSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les champs du réseau social.",
    };
  }

  const supabase = await createClient();

  if (id) {
    const { error } = await supabase
      .from("liens_sociaux")
      .update(parsed.data)
      .eq("id", id);

    if (error) {
      return {
        status: "error",
        message: "Erreur lors de la modification du lien.",
      };
    }
  } else {
    const { error } = await supabase.from("liens_sociaux").insert(parsed.data);
    if (error) {
      return { status: "error", message: "Erreur lors de l'ajout du lien." };
    }
  }

  revalidatePath("/");
  revalidatePath("/admin/messages");

  return {
    status: "success",
    message: id ? "Lien social mis à jour." : "Lien social ajouté.",
  };
}

export async function deleteLienSocialAction(id: string): Promise<void> {
  await requireAdmin();
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("liens_sociaux").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin/messages");
}
