import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPublishedProjectBySlug } from "@/lib/queries/public";
import { ProjectDetail } from "@/components/public/project-detail";

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function ProjetContent({ params }: PageProps) {
  const { slug } = await params;
  const projet = await getPublishedProjectBySlug(slug);

  if (!projet) {
    notFound();
  }

  return (
    <ProjectDetail
      titre={projet.titre}
      categorie={projet.categorie}
      date_realisation={projet.date_realisation}
      description_complete={projet.description_complete}
      objectifs={projet.objectifs}
      etapes_realisation={projet.etapes_realisation}
      resultats={projet.resultats}
      technologies={projet.technologies}
      lien_demo={projet.lien_demo}
      lien_depot={projet.lien_depot}
      image_url={projet.image_url}
    />
  );
}

function ProjetSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <div className="mb-6 h-4 w-32 animate-pulse rounded-full bg-[#FCE8F0]" />
      <div className="mb-8 h-12 w-3/4 animate-pulse rounded-2xl bg-[#F8F5F7]" />
      <div className="h-48 w-full animate-pulse rounded-3xl bg-[#F8F5F7]" />
    </div>
  );
}

export default function ProjetPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProjetSkeleton />}>
      <ProjetContent params={params} />
    </Suspense>
  );
}
