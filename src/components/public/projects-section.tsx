import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import type { Projet } from "@/types/database";

interface ProjectsSectionProps {
  projets?: Projet[];
}

const PLACEHOLDER_PROJETS: Projet[] = [
  {
    id: "1",
    slug: "projet-exemple-1",
    titre: "Projet à ajouter",
    resume_court: "Ajoutez vos premiers projets depuis l'espace Admin pour qu'ils s'affichent ici avec leur visuel, description et technologies.",
    description_complete: "",
    objectifs: null,
    etapes_realisation: [],
    resultats: null,
    categorie: "Numérique",
    technologies: ["Outils digitaux"],
    date_realisation: null,
    image_url: null,
    lien_demo: null,
    lien_depot: null,
    est_publie: true,
    ordre: 0,
    created_at: "",
    updated_at: "",
  },
];

function ProjectCard({ projet }: { projet: Projet }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-[#F2D9E4] bg-white shadow-[0_4px_16px_rgba(48,38,48,0.04)] transition-all duration-300 hover:border-[#D96C9D] hover:shadow-[0_12px_30px_rgba(217,108,157,0.12)]">
      {/* Image du projet */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#FCE8F0]">
        {projet.image_url ? (
          <Image
            src={projet.image_url}
            alt={projet.titre}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 33vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <FolderOpen className="size-10 text-[#D96C9D] opacity-60" strokeWidth={1.25} />
            <p className="text-xs text-muted-foreground">
              Visuel à ajouter
            </p>
          </div>
        )}
        {/* Badge catégorie + date */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-[#B83F75] backdrop-blur-sm">
            {projet.categorie}
          </span>
          {projet.date_realisation && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs text-muted-foreground backdrop-blur-sm">
              {projet.date_realisation}
            </span>
          )}
        </div>
      </div>

      {/* Contenu texte */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 font-heading text-lg font-semibold text-foreground transition-colors group-hover:text-[#B83F75]">
          {projet.titre}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {projet.resume_court}
        </p>

        {/* Technologies */}
        {projet.technologies.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {projet.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Lien détail */}
        <Link
          href={`/projets/${projet.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B83F75] transition-colors hover:text-[#D96C9D]"
        >
          Voir le projet
          <ArrowUpRight className="size-3.5" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}

export function ProjectsSection({ projets }: ProjectsSectionProps) {
  const data = projets ?? PLACEHOLDER_PROJETS;

  return (
    <section
      id="projets"
      className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="projets-titre"
    >
      <div className="mx-auto max-w-6xl">
        {/* En-tête */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
              04 — Mes projets
            </p>
            <h2
              id="projets-titre"
              className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
            >
              Réalisations
              <br />
              <span className="text-primary italic">&amp; créations</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:text-right">
            Découvrez mes projets numériques, chacun conçu avec soin et aligné
            avec les besoins des utilisateurs.
          </p>
        </div>

        {/* Grille projets */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data
            .sort((a, b) => a.ordre - b.ordre)
            .map((projet) => (
              <ProjectCard key={projet.id} projet={projet} />
            ))}
        </div>
      </div>
    </section>
  );
}
