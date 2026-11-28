import Link from "next/link";
import { ArrowLeft, Calendar, ExternalLink, FolderOpen } from "lucide-react";

interface ProjectDetailProps {
  titre: string;
  categorie: string;
  date_realisation: string | null;
  description_complete: string;
  objectifs: string | null;
  etapes_realisation: string[];
  resultats: string | null;
  technologies: string[];
  lien_demo: string | null;
  lien_depot: string | null;
  image_url: string | null;
}

export function ProjectDetail({
  titre,
  categorie,
  date_realisation,
  description_complete,
  objectifs,
  etapes_realisation,
  resultats,
  technologies,
  lien_demo,
  lien_depot,
}: ProjectDetailProps) {
  return (
    <article className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <div className="mx-auto max-w-3xl">
        {/* Navigation retour */}
        <Link
          href="/#projets"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#B83F75]"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} />
          Retour aux projets
        </Link>

        {/* En-tête projet */}
        <div className="mb-10">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#FCE8F0] px-3 py-1 text-xs font-medium text-[#B83F75]">
              {categorie}
            </span>
            {date_realisation && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="size-3" strokeWidth={1.5} />
                {date_realisation}
              </span>
            )}
          </div>
          <h1 className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
            {titre}
          </h1>
        </div>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="mb-10 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#F2D9E4] bg-[#F8F5F7] px-3 py-1 text-xs font-medium text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Description complète */}
        <div className="prose-rose mb-10">
          <h2 className="mb-3 font-heading text-xl font-semibold text-foreground">
            Description du projet
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground whitespace-pre-line">
            {description_complete}
          </p>
        </div>

        {/* Objectifs */}
        {objectifs && (
          <div className="mb-10 rounded-2xl border border-[#F2D9E4] bg-[#FCE8F0] p-6">
            <h2 className="mb-3 font-heading text-xl font-semibold text-foreground">
              Objectifs
            </h2>
            <p className="text-base leading-relaxed text-foreground whitespace-pre-line">
              {objectifs}
            </p>
          </div>
        )}

        {/* Étapes de réalisation */}
        {etapes_realisation.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
              Étapes de réalisation
            </h2>
            <ol className="space-y-3">
              {etapes_realisation.map((etape, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FCE8F0] font-mono text-xs font-semibold text-[#B83F75]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {etape}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Résultats */}
        {resultats && (
          <div className="mb-10 rounded-2xl border-l-4 border-[#D96C9D] bg-[#F8F5F7] p-6">
            <h2 className="mb-3 font-heading text-xl font-semibold text-foreground">
              Résultats
            </h2>
            <p className="text-base leading-relaxed text-foreground whitespace-pre-line">
              {resultats}
            </p>
          </div>
        )}

        {/* Liens démo / dépôt */}
        {(lien_demo || lien_depot) && (
          <div className="flex flex-wrap gap-4">
            {lien_demo && (
              <a
                href={lien_demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75]"
              >
                <ExternalLink className="size-4" strokeWidth={1.75} />
                Voir la démonstration
              </a>
            )}
            {lien_depot && (
              <a
                href={lien_depot}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D96C9D] bg-white px-6 text-sm font-semibold text-[#B83F75] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FCE8F0]"
              >
                <FolderOpen className="size-4" strokeWidth={1.75} />
                Voir le code source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
