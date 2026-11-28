"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { uploadFileToStorage } from "@/lib/supabase/storage";
import { apparenceSchema, seoSchema } from "@/lib/validators";
import { isSupabaseConfigured } from "@/lib/queries/public";
import type { AdminActionState } from "@/actions/profil";

// Nuancier officiel autorisé par REGLES_DESIGN.md (aucun bleu, violet ou couleur étrangère)
const ALLOWED_PRIMARY_ROSES = new Set(["#D96C9D", "#C85A8C", "#E07AA8"]);
const ALLOWED_POWDER_ROSES = new Set(["#FCE8F0", "#FDF2F6", "#F9DCE8"]);
const ALLOWED_DEEP_ROSES = new Set(["#B83F75", "#9E2A5B", "#A33265"]);

export async function updateApparenceAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const raw = {
    couleur_principale: String(
      formData.get("couleur_principale") ?? "#D96C9D"
    ).toUpperCase(),
    couleur_poudre: String(
      formData.get("couleur_poudre") ?? "#FCE8F0"
    ).toUpperCase(),
    couleur_profond: String(
      formData.get("couleur_profond") ?? "#B83F75"
    ).toUpperCase(),
    rayon_bordure: String(formData.get("rayon_bordure") ?? "16px"),
    animations_actives: formData.get("animations_actives") === "on",
  };

  const parsed = apparenceSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ?? "Paramètres d'apparence invalides.",
    };
  }

  if (
    !ALLOWED_PRIMARY_ROSES.has(parsed.data.couleur_principale) ||
    !ALLOWED_POWDER_ROSES.has(parsed.data.couleur_poudre) ||
    !ALLOWED_DEEP_ROSES.has(parsed.data.couleur_profond)
  ) {
    return {
      status: "error",
      message:
        "Seules les nuances de rose autorisées par REGLES_DESIGN.md sont acceptées.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("apparence")
    .update(parsed.data)
    .eq("singleton_key", true);

  if (error) {
    return {
      status: "error",
      message: "Erreur lors de l'enregistrement de l'apparence.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/apparence");

  return {
    status: "success",
    message: "Paramètres d'apparence enregistrés.",
  };
}

export async function updateSeoAction(
  _prevState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase n'est pas encore configuré." };
  }

  const raw = {
    titre_site: String(formData.get("titre_site") ?? ""),
    meta_description: String(formData.get("meta_description") ?? ""),
    mots_cles: String(formData.get("mots_cles") ?? "")
      .split(/,|\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean),
    url_canonique: String(formData.get("url_canonique") ?? "").trim() || null,
  };

  const parsed = seoSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ?? "Veuillez vérifier les champs SEO.",
    };
  }

  const supabase = await createClient();
  let ogImageUrl =
    String(formData.get("existing_og_image_url") ?? "").trim() || null;

  const ogFile = formData.get("og_image_file");
  if (ogFile instanceof File && ogFile.size > 0) {
    const upload = await uploadFileToStorage(supabase, ogFile, {
      bucket: "portfolio-media",
      folder: "seo",
      kind: "image",
    });
    if (upload.error || !upload.url) {
      return {
        status: "error",
        message: upload.error ?? "Erreur lors de l'upload de l'image OpenGraph.",
      };
    }
    ogImageUrl = upload.url;
  }

  const { error } = await supabase
    .from("seo")
    .update({
      ...parsed.data,
      url_canonique: parsed.data.url_canonique || null,
      og_image_url: ogImageUrl,
    })
    .eq("singleton_key", true);

  if (error) {
    return {
      status: "error",
      message: "Erreur lors de l'enregistrement des paramètres SEO.",
    };
  }

  revalidatePath("/");
  revalidatePath("/admin/seo");

  return {
    status: "success",
    message: "Paramètres SEO enregistrés.",
  };
}
