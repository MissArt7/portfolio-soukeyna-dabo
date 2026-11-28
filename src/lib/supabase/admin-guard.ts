import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

/**
 * Vérifie que l'utilisateur authentifié est l'administrateur unique autorisé.
 * À appeler au sommet de chaque Server Component /admin et de chaque Server Action
 * qui modifie des données.
 *
 * Redirige vers /admin/login si aucune session n'est active, ou lève une erreur
 * si l'utilisateur n'est pas l'administrateur autorisé.
 */
export async function requireAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminUserId = process.env.ADMIN_USER_ID;

  const isAuthorized =
    (adminEmail && user.email === adminEmail) ||
    (adminUserId && user.id === adminUserId);

  if (!isAuthorized) {
    // Utilisateur authentifié mais non autorisé → déconnexion immédiate
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return user;
}
