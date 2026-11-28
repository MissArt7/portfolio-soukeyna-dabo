import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Si Supabase n'est pas encore configuré, bloque l'accès à /admin/* sauf /admin/login
  if (!supabaseUrl || !supabaseAnonKey) {
    if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Rafraîchit la session (ne jamais supprimer cette ligne)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protège toutes les routes /admin/* sauf /admin/login
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!user) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      loginUrl.searchParams.set("redirectedFrom", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Vérification de l'administrateur unique autorisé
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminUserId = process.env.ADMIN_USER_ID;

    const isAuthorized =
      (adminEmail && user.email === adminEmail) ||
      (adminUserId && user.id === adminUserId);

    if (!isAuthorized) {
      await supabase.auth.signOut();
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/admin/login";
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirige /admin/login vers /admin si déjà connecté
  if (pathname === "/admin/login" && user) {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminUserId = process.env.ADMIN_USER_ID;
    const isAuthorized =
      (adminEmail && user.email === adminEmail) ||
      (adminUserId && user.id === adminUserId);

    if (isAuthorized) {
      const adminUrl = request.nextUrl.clone();
      adminUrl.pathname = "/admin";
      return NextResponse.redirect(adminUrl);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
