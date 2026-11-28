import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Sparkles, User } from "lucide-react";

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
  photoUrl = "/images/soukeyna-hero.jpg",
}: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-label="Présentation"
    >
      {/* Halos décoratifs rose poudré */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-[#FCE8F0] opacity-60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#FCE8F0] opacity-40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Sur-titre éditorial */}
        <div className="animate-soft-fade-up mb-10 inline-flex items-center gap-2 rounded-full bg-[#FCE8F0] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
          <Sparkles className="size-3.5" strokeWidth={1.75} />
          Portfolio professionnel
        </div>

        {/* Disposition 2 colonnes : texte gauche, photo droite */}
        <div className="flex flex-col-reverse items-start gap-10 lg:flex-row lg:items-center lg:gap-16">

          {/* Colonne texte */}
          <div className="flex-1">
            {/* Titre professionnel */}
            <p className="animate-soft-fade-up mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase"
               style={{ animationDelay: "60ms" }}>
              {titre}
            </p>

            {/* H1 : nom */}
            <h1
              className="animate-soft-fade-up mb-5 font-heading text-5xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "100ms" }}
            >
              {nom.split(" ").map((word, i) => (
                <span
                  key={i}
                  className={i === 1 ? "text-primary italic" : undefined}
                >
                  {word}
                  {i < nom.split(" ").length - 1 ? " " : ""}
                </span>
              ))}
            </h1>

            {/* Phrase d'accroche */}
            <p
              className="animate-soft-fade-up mb-4 text-xl font-medium text-foreground sm:text-2xl"
              style={{ animationDelay: "140ms" }}
            >
              {phraseAccroche}
            </p>

            {/* Présentation courte */}
            <p
              className="animate-soft-fade-up mb-10 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "180ms" }}
            >
              {presentationCourte}
            </p>

            {/* CTAs */}
            <div
              className="animate-soft-fade-up flex flex-wrap items-center gap-4"
              style={{ animationDelay: "220ms" }}
            >
              <Link
                href="#a-propos"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[15px] font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75] hover:shadow-[0_10px_24px_rgba(184,63,117,0.26)]"
              >
                Découvrir mon profil
                <ArrowRight className="size-4" strokeWidth={1.75} />
              </Link>

              <Link
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#D96C9D] bg-white px-7 text-[15px] font-semibold text-[#B83F75] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FCE8F0]"
              >
                <Mail className="size-4" strokeWidth={1.75} />
                Me contacter
              </Link>
            </div>
          </div>

          {/* Colonne photo */}
          <div
            className="animate-soft-fade-up w-full max-w-xs shrink-0 self-center lg:max-w-sm xl:max-w-md"
            style={{ animationDelay: "80ms" }}
          >
            <div className="relative">
              {/* Cadre décoratif décalé */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 h-full w-full rounded-3xl border-2 border-[#FCE8F0]"
              />
              {/* Halo derrière la photo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FCE8F0] to-[#F8F5F7]"
              />

              {/* Photo ou placeholder */}
              <div className="relative overflow-hidden rounded-3xl border border-[#F2D9E4] bg-[#FCE8F0] shadow-[0_20px_60px_rgba(48,38,48,0.08)]">
                {photoUrl ? (
                  <Image
                    src={photoUrl}
                    alt={`Photo professionnelle de ${nom}`}
                    width={480}
                    height={560}
                    className="aspect-[4/5] w-full object-cover object-top"
                    priority
                    sizes="(max-width: 768px) 90vw, (max-width: 1024px) 40vw, 440px"
                  />
                ) : (
                  /* Placeholder élégant en attente de la photo */
                  <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 p-8 text-center">
                    <div className="flex size-20 items-center justify-center rounded-full bg-white shadow-[0_4px_16px_rgba(217,108,157,0.14)]">
                      <User className="size-9 text-[#D96C9D]" strokeWidth={1.25} />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-semibold text-foreground">
                        {nom}
                      </p>
                      <p className="mt-1 text-sm text-[#B83F75]">{titre}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Photo professionnelle à ajouter
                      <br />
                      depuis l&apos;espace Admin
                    </p>
                  </div>
                )}
              </div>

              {/* Badge flottant : titre professionnel */}
              <div className="absolute -bottom-4 left-6 flex items-center gap-2 rounded-2xl border border-[#F2D9E4] bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(48,38,48,0.08)]">
                <div className="size-2.5 rounded-full bg-primary" />
                <span className="text-xs font-semibold text-foreground">
                  {titre}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Indicateur de scroll */}
        <div
          className="animate-soft-fade-up mt-16 hidden items-center gap-3 lg:flex"
          style={{ animationDelay: "300ms" }}
          aria-hidden="true"
        >
          <div className="h-px flex-1 bg-[#F2D9E4]" />
          <span className="text-xs font-medium tracking-[0.1em] text-muted-foreground uppercase">
            Découvrir
          </span>
          <div className="h-px flex-1 bg-[#F2D9E4]" />
        </div>
      </div>
    </section>
  );
}
