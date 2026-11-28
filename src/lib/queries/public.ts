import { createClient } from "@/lib/supabase/server";
import type {
  Apparence,
  Competence,
  Experience,
  Formation,
  LienSocial,
  Profil,
  Projet,
  PublicPortfolioData,
  Realisation,
  Seo,
} from "@/types/database";

const DEFAULT_PROFIL: Profil = {
  id: "default",
  singleton_key: true,
  nom: "Soukeyna Dabo",
  titre_professionnel: "Référente Digitale",
  phrase_accroche: "Votre guide vers le numérique",
  presentation_courte:
    "Spécialisée dans l'accompagnement aux outils numériques et la transformation digitale. Je vous aide à comprendre, adopter et maîtriser les technologies qui font avancer votre organisation.",
  a_propos_texte: null,
  vision_numerique: null,
  photo_url: null,
  photo_apropos_url: null,
  cv_url: null,
  email_contact: null,
  whatsapp: null,
  localisation: null,
  created_at: "",
  updated_at: "",
};

const DEFAULT_APPARENCE: Apparence = {
  id: "default",
  singleton_key: true,
  couleur_principale: "#D96C9D",
  couleur_poudre: "#FCE8F0",
  couleur_profond: "#B83F75",
  rayon_bordure: "16px",
  animations_actives: true,
  created_at: "",
  updated_at: "",
};

const DEFAULT_SEO: Seo = {
  id: "default",
  singleton_key: true,
  titre_site: "Soukeyna Dabo — Référente Digitale",
  meta_description:
    "Portfolio professionnel de Soukeyna Dabo, Référente Digitale : accompagnement aux outils numériques, projets, compétences et réalisations.",
  mots_cles: [],
  og_image_url: null,
  url_canonique: null,
  created_at: "",
  updated_at: "",
};

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getPublicPortfolioData(): Promise<PublicPortfolioData> {
  if (!isSupabaseConfigured()) {
    return {
      profil: DEFAULT_PROFIL,
      competences: [],
      experiences: [],
      projets: [],
      formations: [],
      realisations: [],
      liens_sociaux: [],
      apparence: DEFAULT_APPARENCE,
      seo: DEFAULT_SEO,
      supabaseConfigure: false,
    };
  }

  try {
    const supabase = await createClient();

    const [
      profilRes,
      competencesRes,
      experiencesRes,
      projetsRes,
      formationsRes,
      realisationsRes,
      liensRes,
      apparenceRes,
      seoRes,
    ] = await Promise.all([
      supabase.from("profil").select("*").maybeSingle(),
      supabase
        .from("competences")
        .select("*")
        .eq("est_publie", true)
        .eq("est_validee", true)
        .order("ordre", { ascending: true }),
      supabase
        .from("experiences")
        .select("*")
        .eq("est_publie", true)
        .order("ordre", { ascending: true })
        .order("date_debut", { ascending: false }),
      supabase
        .from("projets")
        .select("*")
        .eq("est_publie", true)
        .order("ordre", { ascending: true }),
      supabase
        .from("formations")
        .select("*")
        .eq("est_publie", true)
        .order("ordre", { ascending: true }),
      supabase
        .from("realisations")
        .select("*")
        .eq("est_publie", true)
        .order("ordre", { ascending: true }),
      supabase
        .from("liens_sociaux")
        .select("*")
        .eq("est_publie", true)
        .order("ordre", { ascending: true }),
      supabase.from("apparence").select("*").maybeSingle(),
      supabase.from("seo").select("*").maybeSingle(),
    ]);

    return {
      profil: (profilRes.data as Profil | null) ?? DEFAULT_PROFIL,
      competences: (competencesRes.data as Competence[] | null) ?? [],
      experiences: (experiencesRes.data as Experience[] | null) ?? [],
      projets: (projetsRes.data as Projet[] | null) ?? [],
      formations: (formationsRes.data as Formation[] | null) ?? [],
      realisations: (realisationsRes.data as Realisation[] | null) ?? [],
      liens_sociaux: (liensRes.data as LienSocial[] | null) ?? [],
      apparence: (apparenceRes.data as Apparence | null) ?? DEFAULT_APPARENCE,
      seo: (seoRes.data as Seo | null) ?? DEFAULT_SEO,
      supabaseConfigure: true,
    };
  } catch {
    return {
      profil: DEFAULT_PROFIL,
      competences: [],
      experiences: [],
      projets: [],
      formations: [],
      realisations: [],
      liens_sociaux: [],
      apparence: DEFAULT_APPARENCE,
      seo: DEFAULT_SEO,
      supabaseConfigure: false,
    };
  }
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<Projet | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("projets")
      .select("*")
      .eq("slug", slug)
      .eq("est_publie", true)
      .maybeSingle();

    return (data as Projet | null) ?? null;
  } catch {
    return null;
  }
}
