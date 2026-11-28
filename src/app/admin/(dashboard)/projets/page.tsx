import { Suspense } from "react";
import { getAdminProjets } from "@/lib/queries/admin";
import { ProjetsManager } from "@/components/admin/projets-manager";

async function ProjetsPageContent() {
  const projets = await getAdminProjets();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Mes Projets
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ajoutez vos projets, téléversez leurs visuels, publiez ou masquez-les
          et réorganisez leur ordre d&apos;affichage.
        </p>
      </div>

      <ProjetsManager projets={projets} />
    </div>
  );
}

export default function AdminProjetsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <ProjetsPageContent />
    </Suspense>
  );
}
