import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FCE8F0] opacity-70 blur-3xl"
      />

      <div className="animate-soft-fade-up mx-auto max-w-lg rounded-2xl border border-border bg-card p-8 shadow-[0_8px_30px_rgba(48,38,48,0.04)] sm:p-12">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-secondary text-[#B83F75]">
          <Sparkles className="size-6" strokeWidth={1.5} />
        </div>

        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Erreur 404
        </p>

        <h1 className="mb-4 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page introuvable
        </h1>

        <p className="mb-8 text-base leading-relaxed text-muted-foreground">
          La page que vous recherchez n&apos;existe pas ou a été déplacée. Vous
          pouvez revenir à l&apos;accueil du portfolio de Soukeyna Dabo.
        </p>

        <Link
          href="/"
          className={cn(buttonVariants({ variant: "default", size: "default" }))}
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} />
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
