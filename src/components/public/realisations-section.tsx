import Image from "next/image";
import { Camera, Calendar as CalendarIcon } from "lucide-react";
import type { Realisation } from "@/types/database";

interface RealisationsSectionProps {
  realisations?: Realisation[];
}

const PLACEHOLDER_REALISATIONS: Realisation[] = [
  {
    id: "1",
    titre: "Réalisation à ajouter",
    type_activite: "Atelier",
    description: "Ajoutez vos ateliers, événements et contributions numériques depuis l'espace Admin.",
    date_evenement: null,
    image_url: null,
    ordre: 0,
    est_publie: true,
    created_at: "",
    updated_at: "",
  },
];

export function RealisationsSection({ realisations }: RealisationsSectionProps) {
  const data = realisations ?? PLACEHOLDER_REALISATIONS;

  return (
    <section
      id="realisations"
      className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="realisations-titre"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            06 — Réalisations
          </p>
          <h2
            id="realisations-titre"
            className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
          >
            Ateliers, événements
            <br />
            <span className="text-primary italic">&amp; contributions</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data
            .sort((a, b) => a.ordre - b.ordre)
            .map((real) => (
              <div
                key={real.id}
                className="group overflow-hidden rounded-3xl border border-[#F2D9E4] bg-white shadow-[0_4px_16px_rgba(48,38,48,0.04)] transition-all duration-300 hover:border-[#D96C9D] hover:shadow-[0_8px_24px_rgba(217,108,157,0.10)]"
              >
                {/* Image */}
                <div className="relative aspect-[3/2] overflow-hidden bg-[#FCE8F0]">
                  {real.image_url ? (
                    <Image
                      src={real.image_url}
                      alt={real.titre}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Camera
                        className="size-8 text-[#D96C9D] opacity-50"
                        strokeWidth={1.25}
                      />
                    </div>
                  )}
                  {/* Badge type d'activité */}
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-[#B83F75] backdrop-blur-sm">
                    {real.type_activite}
                  </span>
                </div>

                {/* Contenu */}
                <div className="p-5">
                  <h3 className="mb-2 font-heading text-base font-semibold text-foreground transition-colors group-hover:text-[#B83F75]">
                    {real.titre}
                  </h3>
                  <p className="mb-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {real.description}
                  </p>
                  {real.date_evenement && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarIcon className="size-3" strokeWidth={1.5} />
                      {real.date_evenement}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
