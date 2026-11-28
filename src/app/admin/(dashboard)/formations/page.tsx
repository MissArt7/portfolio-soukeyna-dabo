import { Suspense } from "react";
import { getAdminFormations } from "@/lib/queries/admin";
import { FormationsManager } from "@/components/admin/formations-manager";

async function FormationsPageContent() {
  const formations = await getAdminFormations();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Formations &amp; Certifications
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ajoutez et gérez votre parcours académique, vos certifications et
          justificatifs.
        </p>
      </div>

      <FormationsManager formations={formations} />
    </div>
  );
}

export default function AdminFormationsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <FormationsPageContent />
    </Suspense>
  );
}
