import { Suspense } from "react";
import { getAdminRealisations } from "@/lib/queries/admin";
import { RealisationsManager } from "@/components/admin/realisations-manager";

async function RealisationsPageContent() {
  const realisations = await getAdminRealisations();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Réalisations
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Présentez vos ateliers, événements, activités numériques et
          contributions.
        </p>
      </div>

      <RealisationsManager realisations={realisations} />
    </div>
  );
}

export default function AdminRealisationsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <RealisationsPageContent />
    </Suspense>
  );
}
