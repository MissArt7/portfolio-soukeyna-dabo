import { GraduationCap, Award } from "lucide-react";
import type { Formation } from "@/types/database";

interface FormationsSectionProps {
  formations?: Formation[];
}

const PLACEHOLDER_FORMATIONS: Formation[] = [
  {
    id: "1",
    nom_formation: "Formation à préciser",
    etablissement: "Établissement à préciser",
    annee: "2024",
    description: "Ajoutez vos formations depuis l'espace Admin.",
    diplome_obtenu: null,
    justificatif_url: null,
    ordre: 0,
    est_publie: true,
    created_at: "",
    updated_at: "",
  },
];

export function FormationsSection({ formations }: FormationsSectionProps) {
  const data = formations ?? PLACEHOLDER_FORMATIONS;

  return (
    <section
      id="formations"
      className="bg-[#FCE8F0] px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="formations-titre"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            05 — Formations &amp; Certifications
          </p>
          <h2
            id="formations-titre"
            className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
          >
            Mon parcours académique
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data
            .sort((a, b) => a.ordre - b.ordre)
            .map((formation) => (
              <div
                key={formation.id}
                className="group flex flex-col rounded-2xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] transition-all duration-300 hover:border-[#D96C9D] hover:shadow-[0_8px_24px_rgba(217,108,157,0.10)]"
              >
                {/* Icône + année */}
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#FCE8F0]">
                    <GraduationCap
                      className="size-5 text-[#D96C9D]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="rounded-full bg-[#F8F5F7] px-3 py-1 text-xs font-medium text-muted-foreground">
                    {formation.annee}
                  </span>
                </div>

                {/* Nom de la formation */}
                <h3 className="mb-1 font-heading text-base font-semibold text-foreground transition-colors group-hover:text-[#B83F75]">
                  {formation.nom_formation}
                </h3>

                {/* Établissement */}
                <p className="mb-3 text-sm text-muted-foreground">
                  {formation.etablissement}
                </p>

                {/* Description */}
                {formation.description && (
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {formation.description}
                  </p>
                )}

                {/* Diplôme obtenu */}
                {formation.diplome_obtenu && (
                  <div className="mt-auto flex items-center gap-2 rounded-xl bg-[#FCE8F0] px-3 py-2">
                    <Award className="size-4 text-[#B83F75]" strokeWidth={1.5} />
                    <span className="text-xs font-medium text-[#B83F75]">
                      {formation.diplome_obtenu}
                    </span>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
