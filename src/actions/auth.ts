"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/queries/public";

const loginSchema = z.object({
  email: z.string().trim().email("Adresse e-mail invalide."),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères."),
});

export interface LoginActionState {
  error?: string;
}

export async function loginAdmin(
  _prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase n'est pas encore configuré. Renseignez .env.local pour activer la connexion.",
    };
  }

  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    return {
      error: "Veuillez saisir une adresse e-mail et un mot de passe valides.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return {
      error: "Identifiants incorrects ou compte inexistant.",
    };
  }

  // Vérifie que l'utilisateur est bien l'administrateur unique autorisé
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminUserId = process.env.ADMIN_USER_ID;

  const isAuthorized =
    (adminEmail && data.user.email === adminEmail) ||
    (adminUserId && data.user.id === adminUserId);

  if (!isAuthorized) {
    await supabase.auth.signOut();
    return {
      error: "Accès refusé : ce compte n'est pas autorisé à administrer le site.",
    };
  }

  redirect("/admin");
}

export async function logoutAdmin() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
