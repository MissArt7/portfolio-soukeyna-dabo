"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft, AlertCircle, LogIn } from "lucide-react";
import { loginAdmin, type LoginActionState } from "@/actions/auth";

const INITIAL_STATE: LoginActionState = {};

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAdmin,
    INITIAL_STATE
  );

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F8F5F7] px-5 py-16">
      {/* Halo rose poudré */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FCE8F0] opacity-80 blur-3xl"
      />

      <div className="animate-soft-fade-up relative z-10 w-full max-w-md rounded-3xl border border-[#F2D9E4] bg-white p-8 shadow-[0_12px_40px_rgba(48,38,48,0.06)] sm:p-10">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-[#FCE8F0] text-[#B83F75]">
          <Lock className="size-6" strokeWidth={1.5} />
        </div>

        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            Espace sécurisé
          </p>
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            Administration
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Portfolio professionnel de Soukeyna Dabo
          </p>
        </div>

        {state.error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#B83F75] bg-[#FDF2F6] p-4 text-sm text-[#9E2A5B]"
          >
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              strokeWidth={1.75}
            />
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Adresse e-mail administrateur
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@exemple.com"
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground transition-all focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="current-password"
              placeholder="••••••••"
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground transition-all focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75] disabled:translate-y-0 disabled:opacity-60"
          >
            <LogIn className="size-4" strokeWidth={1.75} />
            {isPending ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <div className="mt-8 border-t border-[#F2D9E4] pt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-[#B83F75]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.75} />
            Retour au portfolio public
          </Link>
        </div>
      </div>
    </main>
  );
}
