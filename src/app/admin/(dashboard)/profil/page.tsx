import { Suspense } from "react";
import { getAdminProfil } from "@/lib/queries/admin";
import { ProfilForm } from "@/components/admin/profil-form";

async function ProfilPageContent() {
  const profil = await getAdminProfil();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          Profil &amp; CV
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Modifiez vos textes de présentation, vos coordonnées, vos photos et
          votre CV PDF téléchargeable.
        </p>
      </div>

      <ProfilForm profil={profil} />
    </div>
  );
}

export default function AdminProfilPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <ProfilPageContent />
    </Suspense>
  );
}
