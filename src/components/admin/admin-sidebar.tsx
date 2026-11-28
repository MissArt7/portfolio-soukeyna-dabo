"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Sparkles,
  Briefcase,
  FolderOpen,
  GraduationCap,
  Camera,
  Mail,
  Palette,
  Search,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { cn } from "cn";
import { logoutAdmin } from "@/actions/auth";

const ADMIN_NAV = [
  { label: "Tableau de bord", href: "/admin", icon: LayoutDashboard },
  { label: "Profil & CV", href: "/admin/profil", icon: User },
  { label: "Compétences", href: "/admin/competences", icon: Sparkles },
  { label: "Expériences", href: "/admin/experiences", icon: Briefcase },
  { label: "Projets", href: "/admin/projets", icon: FolderOpen },
  { label: "Formations", href: "/admin/formations", icon: GraduationCap },
  { label: "Réalisations", href: "/admin/realisations", icon: Camera },
  { label: "Contacts & Messages", href: "/admin/messages", icon: Mail },
  { label: "Apparence", href: "/admin/apparence", icon: Palette },
  { label: "SEO", href: "/admin/seo", icon: Search },
];

export function AdminSidebar({ adminEmail }: { adminEmail?: string | null }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white p-5">
      <div>
        {/* Identité Admin */}
        <div className="mb-8 flex items-center gap-3 border-b border-[#F2D9E4] pb-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            SD
          </span>
          <div className="min-w-0">
            <p className="truncate font-heading text-base font-semibold text-foreground">
              Espace Admin
            </p>
            <p className="truncate text-xs text-[#B83F75]">
              {adminEmail ?? "Soukeyna Dabo"}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1" aria-label="Navigation administration">
          {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
            const isActive =
              href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#FCE8F0] text-[#B83F75] font-semibold"
                    : "text-muted-foreground hover:bg-[#F8F5F7] hover:text-foreground"
                )}
              >
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    isActive ? "text-[#B83F75]" : "text-[#D96C9D]"
                  )}
                  strokeWidth={1.75}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Actions bas de sidebar */}
      <div className="mt-8 space-y-2 border-t border-[#F2D9E4] pt-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-[#F8F5F7] hover:text-[#B83F75]"
        >
          <ExternalLink className="size-4 text-[#D96C9D]" strokeWidth={1.75} />
          Voir le site public
        </Link>

        <form action={logoutAdmin}>
          <button
            type="submit"
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#9E2A5B] transition-colors hover:bg-[#FDF2F6]"
          >
            <LogOut className="size-4" strokeWidth={1.75} />
            Se déconnecter
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Barre supérieure mobile */}
      <div className="flex h-16 items-center justify-between border-b border-[#F2D9E4] bg-white px-5 lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
            SD
          </span>
          <span className="font-heading text-base font-semibold text-foreground">
            Administration
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex size-10 items-center justify-center rounded-xl border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
        >
          {mobileOpen ? (
            <X className="size-5" strokeWidth={1.75} />
          ) : (
            <Menu className="size-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Tiroir mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 border-t border-[#F2D9E4] bg-white lg:hidden">
          {navContent}
        </div>
      )}

      {/* Sidebar fixe desktop */}
      <aside className="hidden w-72 shrink-0 border-r border-[#F2D9E4] bg-white lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{navContent}</div>
      </aside>
    </>
  );
}
