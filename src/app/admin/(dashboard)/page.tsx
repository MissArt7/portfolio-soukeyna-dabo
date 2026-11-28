import { Suspense } from "react";
import Link from "next/link";
import {
  FolderOpen,
  Sparkles,
  Briefcase,
  GraduationCap,
  Mail,
  ArrowRight,
  User,
} from "lucide-react";
import { getAdminDashboardStats } from "@/lib/queries/admin";

async function DashboardContent() {
  const stats = await getAdminDashboardStats();

  const kpis = [
    {
      label: "Projets",
      value: stats.projetsCount,
      href: "/admin/projets",
      icon: FolderOpen,
    },
    {
      label: "Compétences",
      value: stats.competencesCount,
      href: "/admin/competences",
      icon: Sparkles,
    },
    {
      label: "Expériences",
      value: stats.experiencesCount,
      href: "/admin/experiences",
      icon: Briefcase,
    },
    {
      label: "Formations",
      value: stats.formationsCount,
      href: "/admin/formations",
      icon: GraduationCap,
    },
    {
      label: "Messages reçus",
      value: stats.messagesCount,
      badge:
        stats.messagesNonLusCount > 0
          ? `${stats.messagesNonLusCount} non lu${stats.messagesNonLusCount > 1 ? "s" : ""}`
          : undefined,
      href: "/admin/messages",
      icon: Mail,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Tableau de bord
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Bienvenue, Soukeyna
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Gérez l&apos;ensemble de votre portfolio professionnel depuis cet
          espace sécurisé.
        </p>
      </div>

      {/* Statistiques dynamiques */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map(({ label, value, badge, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-2xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] transition-all duration-300 hover:border-[#D96C9D] hover:shadow-[0_8px_24px_rgba(217,108,157,0.10)]"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#FCE8F0] text-[#B83F75]">
                <Icon className="size-5" strokeWidth={1.75} />
              </div>
              {badge && (
                <span className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-semibold text-[#B83F75]">
                  {badge}
                </span>
              )}
            </div>
            <p className="font-heading text-3xl font-semibold text-foreground">
              {value}
            </p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{label}</p>
              <ArrowRight
                className="size-4 text-[#D96C9D] transition-transform group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Accès rapides */}
      <div className="rounded-2xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
        <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
          Actions rapides
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/profil"
            className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-4 py-2 text-sm font-medium text-[#B83F75] transition-colors hover:bg-primary hover:text-white"
          >
            <User className="size-4" strokeWidth={1.75} />
            Mettre à jour mon profil &amp; CV
          </Link>
          <Link
            href="/admin/projets"
            className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-4 py-2 text-sm font-medium text-[#B83F75] transition-colors hover:bg-primary hover:text-white"
          >
            <FolderOpen className="size-4" strokeWidth={1.75} />
            Ajouter un projet
          </Link>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-4 py-2 text-sm font-medium text-[#B83F75] transition-colors hover:bg-primary hover:text-white"
          >
            <Mail className="size-4" strokeWidth={1.75} />
            Consulter les messages
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-white" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-36 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
