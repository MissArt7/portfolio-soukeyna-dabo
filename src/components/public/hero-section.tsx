import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, User } from "lucide-react";

interface HeroSectionProps {
  nom?: string;
  titre?: string;
  phraseAccroche?: string;
  presentationCourte?: string;
  photoUrl?: string | null;
}

export function HeroSection({
  nom = "Soukeyna Dabo",
  titre = "Référente Digitale",
  phraseAccroche = "Votre guide vers le numérique",
  presentationCourte = "Spécialisée dans l'accompagnement aux outils numériques et la transformation digitale. Je vous aide à comprendre, adopter et maîtriser les technologies qui font avancer votre organisation.",
  photoUrl = "/images/soukeyna-hero.png",
}: HeroSectionProps) {
  const parts = nom.trim().split(/\s+/);
  const firstName = parts[0] ?? "Soukeyna";
  const lastName = parts.slice(1).join(" ") || "Dabo";

  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FCE8F0]/55 to-white px-5 pt-6 pb-12 sm:px-8 lg:px-12 lg:pt-8 lg:pb-0"
      aria-label="Présentation"
    >
      {/* Halo rose poudré subtil derrière le portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FCE8F0] opacity-70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* === VERSION MOBILE & TABLETTE (< lg) === */}
        <div className="flex flex-col items-center text-center lg:hidden">
          <div className="relative mb-6 flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 360 360"
              className="pointer-events-none absolute size-[300px] sm:size-[350px]"
            >
              <circle
                cx="180"
                cy="180"
                r="150"
                fill="none"
                stroke="#D96C9D"
                strokeOpacity="0.45"
                strokeWidth="12"
                strokeDasharray="4 9"
              />
            </svg>
            <div className="relative z-10 h-[310px] w-[240px] sm:h-[360px] sm:w-[270px]">
              {photoUrl ? (
                <Image
                  src={photoUrl}
                  alt={`Portrait de ${nom}`}
                  fill
                  className="object-contain object-bottom"
                  priority
                  sizes="(max-width: 640px) 240px, 270px"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <User className="size-16 text-[#D96C9D]" strokeWidth={1.25} />
                </div>
              )}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-12 bg-gradient-to-t from-white to-transparent"
            />
          </div>

          <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            {titre}
          </p>
          <h1 className="mb-3 font-heading text-4xl font-semibold tracking-tight text-foreground uppercase sm:text-5xl">
            {firstName}{" "}
            <span className="text-[#D96C9D] italic">{lastName}</span>
          </h1>
          <p className="mb-3 text-lg font-medium text-foreground">
            {phraseAccroche}
          </p>
          <p className="mb-7 max-w-md text-sm leading-relaxed text-muted-foreground">
            {presentationCourte}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#a-propos"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75]"
            >
              Découvrir mon profil
              <ArrowRight className="size-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D96C9D] bg-white px-6 text-sm font-semibold text-[#B83F75] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FCE8F0]"
            >
              <Mail className="size-4" strokeWidth={1.75} />
              Me contacter
            </Link>
          </div>
        </div>

        {/* === VERSION DESKTOP ÉDITORIALE (lg+) === */}
        <div className="relative hidden min-h-[600px] grid-cols-12 items-end lg:grid xl:min-h-[650px]">
          {/* Anneau circulaire pointillé centré derrière le portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-1/2 z-0 -translate-x-1/2"
          >
            <svg
              viewBox="0 0 460 460"
              className="size-[430px] xl:size-[470px]"
            >
              <circle
                cx="230"
                cy="230"
                r="204"
                fill="none"
                stroke="#D96C9D"
                strokeOpacity="0.38"
                strokeWidth="16"
                strokeDasharray="4 10"
              />
            </svg>
          </div>

          {/* Portrait détouré centré sans arrière-plan */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
            <div className="relative h-[570px] w-[390px] xl:h-[620px] xl:w-[430px]">
              {photoUrl ? (
                <Image
                  src={photoUrl}
                  alt={`Portrait de ${nom}`}
                  fill
                  className="object-contain object-bottom drop-shadow-[0_14px_30px_rgba(48,38,48,0.10)]"
                  priority
                  sizes="430px"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <User className="size-20 text-[#D96C9D]" strokeWidth={1.25} />
                </div>
              )}
            </div>
          </div>

          {/* Fondu doux blanc en bas du portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white via-white/75 to-transparent"
          />

          {/* Colonne gauche : Prénom, Titre, Accroche, Présentation & CTAs */}
          <div className="animate-soft-fade-up relative z-30 col-span-6 flex flex-col justify-between self-stretch pt-24 pb-12 xl:col-span-5">
            <div>
              <h1 className="font-heading text-6xl leading-[0.95] font-semibold tracking-tight text-foreground uppercase xl:text-7xl">
                {firstName}
              </h1>
              <p className="mt-3 text-lg font-semibold tracking-[0.06em] text-[#B83F75] uppercase">
                {titre}
              </p>
              <p className="mt-1.5 text-base font-medium text-foreground">
                {phraseAccroche}
              </p>
            </div>

            <div className="mt-12 max-w-sm">
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {presentationCourte}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="#a-propos"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75]"
                >
                  Découvrir mon profil
                  <ArrowRight className="size-4" strokeWidth={1.75} />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D96C9D] bg-white px-6 text-sm font-semibold text-[#B83F75] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FCE8F0]"
                >
                  <Mail className="size-4" strokeWidth={1.75} />
                  Me contacter
                </Link>
              </div>
            </div>
          </div>

          {/* Espace central réservé au portrait */}
          <div className="col-span-2 xl:col-span-3" aria-hidden="true" />

          {/* Bas droite : Nom de famille éditorial */}
          <div
            className="animate-soft-fade-up relative z-30 col-span-4 pb-10 text-right"
            style={{ animationDelay: "100ms" }}
          >
            <p
              aria-hidden="true"
              className="font-heading text-6xl leading-[0.95] font-semibold tracking-tight text-[#D96C9D] italic uppercase drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)] xl:text-8xl"
            >
              {lastName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
