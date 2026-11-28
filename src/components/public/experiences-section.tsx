import { Briefcase, Calendar, MapPin } from "lucide-react";
import type { Experience } from "@/types/database";

interface ExperiencesSectionProps {
  experiences?: Experience[];
}

const PLACEHOLDER_EXPERIENCES: Experience[] = [
  {
    id: "1",
    intitule_poste: "Référente Digitale",
    organisation: "Organisation à préciser",
    date_debut: "2024-01-01",
    date_fin: null,
    en_cours: true,
    description_missions:
      "Accompagnement des équipes dans l'adoption des outils numériques. Animation d'ateliers de sensibilisation au digital. Veille technologique et recommandations stratégiques.",
    competences_mobilisees: [
      "Accompagnement utilisateurs",
      "Outils collaboratifs",
      "Communication digitale",
    ],
    realisations_obtenues: [
      "À compléter depuis l'espace Admin",
    ],
    ordre: 0,
    est_publie: true,
    created_at: "",
    updated_at: "",
  },
];

function TimelineItem({
  experience,
  isLast,
}: {
  experience: Experience;
  isLast: boolean;
}) {
  const dateDebut = new Date(experience.date_debut).toLocaleDateString("fr-FR", {
    month: "short",
    year: "numeric",
  });
  const dateFin = experience.en_cours
    ? "Aujourd'hui"
    : experience.date_fin
      ? new Date(experience.date_fin).toLocaleDateString("fr-FR", {
          month: "short",
          year: "numeric",
        })
      : "";

  return (
    <div className="group relative flex gap-6 pb-10 last:pb-0">
      {/* Ligne verticale */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute left-[15px] top-10 bottom-0 w-px bg-[#F2D9E4]"
        />
      )}

      {/* Point de la timeline */}
      <div className="relative shrink-0">
        <div className="flex size-8 items-center justify-center rounded-full border-2 border-[#D96C9D] bg-white shadow-[0_2px_8px_rgba(217,108,157,0.16)] transition-transform group-hover:scale-110">
          <Briefcase className="size-3.5 text-[#D96C9D]" strokeWidth={1.75} />
        </div>
      </div>

      {/* Contenu */}
      <div className="flex-1 rounded-2xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] transition-all duration-300 group-hover:border-[#D96C9D] group-hover:shadow-[0_8px_24px_rgba(217,108,157,0.10)]">
        {/* En-tête */}
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">
              {experience.intitule_poste}
            </h3>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-3.5 text-[#D96C9D]" strokeWidth={1.5} />
              {experience.organisation}
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-[#FCE8F0] px-3 py-1 text-xs font-medium text-[#B83F75]">
            <Calendar className="size-3" strokeWidth={1.5} />
            {dateDebut} — {dateFin}
          </div>
        </div>

        {/* Description des missions */}
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {experience.description_missions}
        </p>

        {/* Compétences mobilisées */}
        {experience.competences_mobilisees.length > 0 && (
          <div className="mb-3">
            <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-[#B83F75] uppercase">
              Compétences mobilisées
            </p>
            <div className="flex flex-wrap gap-1.5">
              {experience.competences_mobilisees.map((comp) => (
                <span
                  key={comp}
                  className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Réalisations */}
        {experience.realisations_obtenues.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-[#B83F75] uppercase">
              Réalisations
            </p>
            <ul className="space-y-1">
              {experience.realisations_obtenues.map((real, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-foreground"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#D96C9D]" />
                  {real}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export function ExperiencesSection({ experiences }: ExperiencesSectionProps) {
  const data = experiences ?? PLACEHOLDER_EXPERIENCES;

  return (
    <section
      id="experiences"
      className="bg-[#F8F5F7] px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="experiences-titre"
    >
      <div className="mx-auto max-w-6xl">
        {/* En-tête */}
        <div className="mb-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            03 — Expériences professionnelles
          </p>
          <h2
            id="experiences-titre"
            className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
          >
            Mon parcours
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Chaque étape de mon parcours m&apos;a permis de renforcer mes
            compétences dans le numérique et l&apos;accompagnement digital.
          </p>
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-3xl">
          {data
            .sort((a, b) => a.ordre - b.ordre)
            .map((exp, i) => (
              <TimelineItem
                key={exp.id}
                experience={exp}
                isLast={i === data.length - 1}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
