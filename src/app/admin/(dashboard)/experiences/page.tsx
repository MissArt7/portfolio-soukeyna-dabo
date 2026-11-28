import { Suspense } from "react";
import { getAdminExperiences } from "@/lib/queries/admin";
import { ExperiencesManager } from "@/components/admin/experiences-manager";

async function ExperiencesPageContent() {
  const experiences = await getAdminExperiences();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Expériences professionnelles
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ajoutez, modifiez et organisez les étapes de votre chronologie
          professionnelle.
        </p>
      </div>

      <ExperiencesManager experiences={experiences} />
    </div>
  );
}

export default function AdminExperiencesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <ExperiencesPageContent />
    </Suspense>
  );
}
