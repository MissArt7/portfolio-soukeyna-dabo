import { Suspense } from "react";
import { getAdminSeo } from "@/lib/queries/admin";
import { SeoForm } from "@/components/admin/seo-form";

async function SeoPageContent() {
  const seo = await getAdminSeo();

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          Administration
        </p>
        <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl">
          SEO &amp; Partage
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Configurez le titre, la description, les mots-clés et l&apos;image de
          partage du portfolio.
        </p>
      </div>

      <SeoForm seo={seo} />
    </div>
  );
}

export default function AdminSeoPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="h-10 w-56 animate-pulse rounded-xl bg-white" />
          <div className="h-80 animate-pulse rounded-3xl bg-white" />
        </div>
      }
    >
      <SeoPageContent />
    </Suspense>
  );
}
