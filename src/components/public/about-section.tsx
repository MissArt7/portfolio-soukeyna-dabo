import Image from "next/image";
import { User, Heart, Lightbulb, Monitor } from "lucide-react";

interface AboutSectionProps {
  nom?: string;
  titre?: string;
  aProposTexte?: string | null;
  visionNumerique?: string | null;
  photoAproposUrl?: string | null;
}

const HIGHLIGHTS = [
  {
    icon: Monitor,
    label: "Numérique & Digital",
    desc: "Passionnée par les outils numériques et leur impact au quotidien.",
  },
  {
    icon: Heart,
    label: "Accompagnement humain",
    desc: "Placer les utilisateurs au centre de chaque démarche digitale.",
  },
  {
    icon: Lightbulb,
    label: "Innovation & Curiosité",
    desc: "Toujours à l'affût des nouvelles technologies et des bonnes pratiques.",
  },
];

export function AboutSection({
  nom = "Soukeyna Dabo",
  titre = "Référente Digitale",
  aProposTexte = null,
  visionNumerique = null,
  photoAproposUrl = null,
}: AboutSectionProps) {
  const defaultTexte =
    "Professionnelle du numérique engagée, je me spécialise dans l'utilisation et l'accompagnement aux outils digitaux. Mon parcours m'a amenée à comprendre les enjeux de la transformation numérique et à accompagner les organisations dans leur appropriation des technologies modernes.";

  const defaultVision =
    "Je crois profondément que le numérique doit être accessible à tous. Ma vision est de démocratiser les outils digitaux en simplifiant leur usage, en formant les équipes et en créant des environnements numériques inclusifs et efficaces.";

  return (
    <section
      id="a-propos"
      className="bg-[#FCE8F0] px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="a-propos-titre"
    >
      <div className="mx-auto max-w-6xl">
        {/* En-tête de section */}
        <div className="mb-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            01 — À propos
          </p>
          <h2
            id="a-propos-titre"
            className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
          >
            Qui suis-je ?
          </h2>
        </div>

        {/* Disposition 2 colonnes */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">

          {/* Colonne photo */}
          <div className="w-full shrink-0 lg:w-80 xl:w-96">
            <div className="relative">
              {/* Cadre décoratif décalé */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-full w-full rounded-3xl border-2 border-white/60"
              />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(48,38,48,0.08)]">
                {photoAproposUrl ? (
                  <Image
                    src={photoAproposUrl}
                    alt={`Photo de ${nom}`}
                    width={400}
                    height={480}
                    className="h-auto w-full object-cover"
                    sizes="(max-width: 1024px) 90vw, 400px"
                  />
                ) : (
                  <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 p-8 text-center">
                    <div className="flex size-16 items-center justify-center rounded-full bg-[#FCE8F0]">
                      <User className="size-8 text-[#D96C9D]" strokeWidth={1.25} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Photo à ajouter via l&apos;Admin
                    </p>
                  </div>
                )}
              </div>

              {/* Badge superposé */}
              <div className="absolute -top-4 -right-2 rounded-2xl border border-[#F2D9E4] bg-white px-4 py-2.5 shadow-[0_6px_20px_rgba(48,38,48,0.08)]">
                <p className="font-heading text-sm font-semibold text-foreground">
                  {nom}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#B83F75]">
                  {titre}
                </p>
              </div>
            </div>
          </div>

          {/* Colonne texte */}
          <div className="flex-1 space-y-8">
            {/* Texte À propos */}
            <div>
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                {aProposTexte ?? defaultTexte}
              </p>
            </div>

            {/* Points forts */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {HIGHLIGHTS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[#F2D9E4] bg-white p-5 shadow-[0_4px_16px_rgba(48,38,48,0.04)] transition-shadow hover:shadow-[0_8px_24px_rgba(217,108,157,0.10)]"
                >
                  <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-[#FCE8F0]">
                    <Icon className="size-5 text-[#D96C9D]" strokeWidth={1.5} />
                  </div>
                  <p className="mb-1 text-sm font-semibold text-foreground">
                    {label}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Vision du numérique */}
            {(visionNumerique ?? defaultVision) && (
              <blockquote className="relative rounded-2xl border-l-4 border-[#D96C9D] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
                <p className="mb-2 text-xs font-semibold tracking-[0.1em] text-[#B83F75] uppercase">
                  Ma vision du numérique
                </p>
                <p className="text-base italic leading-relaxed text-foreground">
                  &ldquo;{visionNumerique ?? defaultVision}&rdquo;
                </p>
              </blockquote>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
