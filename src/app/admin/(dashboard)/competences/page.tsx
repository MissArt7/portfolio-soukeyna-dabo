import { Suspense } from "react";
import { getAdminCompetences } from "@/lib/queries/admin";
import { CompetencesManager } from "@/components/admin/competences-manager";

async function CompetencesPageContent() {
  const competences = await getAdminCompetences();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Compétences
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Seules les compétences cochées « Validée » et « Publiée » sont
          affichées publiquement.
        </p>
      </div>

      <CompetencesManager competences={competences} />
    </div>
  );
}

export default function AdminCompetencesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <CompetencesPageContent />
    </Suspense>
  );
}
