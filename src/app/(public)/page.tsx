import { Suspense } from "react";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { createClient as createAnonClient } from "@supabase/supabase-js";
import { getPublicPortfolioData, isSupabaseConfigured } from "@/lib/queries/public";
import type { Seo } from "@/types/database";
import { HeroSection } from "@/components/public/hero-section";
import { AboutSection } from "@/components/public/about-section";
import { SkillsSection } from "@/components/public/skills-section";
import { ExperiencesSection } from "@/components/public/experiences-section";
import { ProjectsSection } from "@/components/public/projects-section";
import { FormationsSection } from "@/components/public/formations-section";
import { RealisationsSection } from "@/components/public/realisations-section";
import { ContactSection } from "@/components/public/contact-section";

export async function generateMetadata(): Promise<Metadata> {
  if (!isSupabaseConfigured()) {
    return {};
  }

  try {
    const supabase = createAnonClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data } = await supabase.from("seo").select("*").maybeSingle();
    const seo = data as Seo | null;
    if (!seo) return {};

    return {
      title: seo.titre_site,
      description: seo.meta_description,
      keywords: seo.mots_cles.length > 0 ? seo.mots_cles : undefined,
      alternates: seo.url_canonique
        ? { canonical: seo.url_canonique }
        : undefined,
      openGraph: {
        title: seo.titre_site,
        description: seo.meta_description,
        images: seo.og_image_url ? [{ url: seo.og_image_url }] : undefined,
      },
    };
  } catch {
    return {};
  }
}

async function PortfolioHomeContent() {
  const data = await getPublicPortfolioData();
  const { profil, apparence, supabaseConfigure } = data;

  const themeVars = {
    "--primary": apparence.couleur_principale,
    "--secondary": apparence.couleur_poudre,
    "--primary-deep": apparence.couleur_profond,
  } as CSSProperties;

  return (
    <div style={themeVars}>
      <HeroSection
        nom={profil.nom}
        titre={profil.titre_professionnel}
        phraseAccroche={profil.phrase_accroche ?? undefined}
        presentationCourte={profil.presentation_courte ?? undefined}
        photoUrl={profil.photo_url ?? undefined}
      />
      <AboutSection
        nom={profil.nom}
        titre={profil.titre_professionnel}
        aProposTexte={profil.a_propos_texte}
        visionNumerique={profil.vision_numerique}
        photoAproposUrl={profil.photo_apropos_url}
      />
      <SkillsSection
        competences={
          supabaseConfigure && data.competences.length > 0
            ? data.competences
            : supabaseConfigure
              ? []
              : undefined
        }
      />
      <ExperiencesSection
        experiences={supabaseConfigure ? data.experiences : undefined}
      />
      <ProjectsSection
        projets={supabaseConfigure ? data.projets : undefined}
      />
      <FormationsSection
        formations={supabaseConfigure ? data.formations : undefined}
      />
      <RealisationsSection
        realisations={supabaseConfigure ? data.realisations : undefined}
      />
      <ContactSection
        email={profil.email_contact}
        whatsapp={profil.whatsapp}
        localisation={profil.localisation}
        cvUrl={profil.cv_url}
        liensSociaux={data.liens_sociaux}
      />
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:px-12">
      <div className="mb-6 h-6 w-48 animate-pulse rounded-full bg-[#FCE8F0]" />
      <div className="mb-4 h-16 w-2/3 animate-pulse rounded-2xl bg-[#F8F5F7]" />
      <div className="h-32 w-full animate-pulse rounded-3xl bg-[#F8F5F7]" />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <PortfolioHomeContent />
    </Suspense>
  );
}
