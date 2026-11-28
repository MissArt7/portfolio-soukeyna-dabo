import { Suspense } from "react";
import { getAdminApparence } from "@/lib/queries/admin";
import { ApparenceForm } from "@/components/admin/apparence-form";

async function ApparencePageContent() {
  const apparence = await getAdminApparence();

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Apparence
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Personnalisez les nuances de rose et les paramètres visuels encadrés
          par la charte graphique.
        </p>
      </div>

      <ApparenceForm apparence={apparence} />
    </div>
  );
}

export default function AdminApparencePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-white" />
          <div className="h-72 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <ApparencePageContent />
    </Suspense>
  );
}
