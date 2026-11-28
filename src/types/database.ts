export type CategorieCompetence =
  | "outils_numeriques"
  | "competences_digitales"
  | "competences_professionnelles"
  | "competences_techniques";

export const CATEGORIES_COMPETENCES_LABELS: Record<CategorieCompetence, string> = {
  outils_numeriques: "Outils numériques",
  competences_digitales: "Compétences digitales",
  competences_professionnelles: "Compétences professionnelles",
  competences_techniques: "Compétences techniques",
};

export interface Profil {
  id: string;
  singleton_key: boolean;
  nom: string;
  titre_professionnel: string;
  phrase_accroche: string | null;
  presentation_courte: string | null;
  a_propos_texte: string | null;
  vision_numerique: string | null;
  photo_url: string | null;
  photo_apropos_url: string | null;
  cv_url: string | null;
  email_contact: string | null;
  whatsapp: string | null;
  localisation: string | null;
  created_at: string;
  updated_at: string;
}

export interface Competence {
  id: string;
  nom: string;
  categorie: CategorieCompetence;
  description: string | null;
  niveau: string | null;
  est_validee: boolean;
  ordre: number;
  est_publie: boolean;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  intitule_poste: string;
  organisation: string;
  date_debut: string;
  date_fin: string | null;
  en_cours: boolean;
  description_missions: string;
  competences_mobilisees: string[];
  realisations_obtenues: string[];
  ordre: number;
  est_publie: boolean;
  created_at: string;
  updated_at: string;
}

export interface Projet {
  id: string;
  slug: string;
  titre: string;
  resume_court: string;
  description_complete: string;
  objectifs: string | null;
  etapes_realisation: string[];
  resultats: string | null;
  categorie: string;
  technologies: string[];
  date_realisation: string | null;
  image_url: string | null;
  lien_demo: string | null;
  lien_depot: string | null;
  est_publie: boolean;
  ordre: number;
  created_at: string;
  updated_at: string;
}

export interface Formation {
  id: string;
  nom_formation: string;
  etablissement: string;
  annee: string;
  description: string | null;
  diplome_obtenu: string | null;
  justificatif_url: string | null;
  ordre: number;
  est_publie: boolean;
  created_at: string;
  updated_at: string;
}

export interface Realisation {
  id: string;
  titre: string;
  type_activite: string;
  description: string;
  date_evenement: string | null;
  image_url: string | null;
  ordre: number;
  est_publie: boolean;
  created_at: string;
  updated_at: string;
}

export interface LienSocial {
  id: string;
  plateforme: string;
  label: string;
  url: string;
  icone: string | null;
  ordre: number;
  est_publie: boolean;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  nom: string;
  email: string;
  objet: string;
  message: string;
  est_lu: boolean;
  created_at: string;
  updated_at: string;
}

export type RayonBordure = "12px" | "16px" | "20px";

export interface Apparence {
  id: string;
  singleton_key: boolean;
  couleur_principale: string;
  couleur_poudre: string;
  couleur_profond: string;
  rayon_bordure: RayonBordure;
  animations_actives: boolean;
  created_at: string;
  updated_at: string;
}

export interface Seo {
  id: string;
  singleton_key: boolean;
  titre_site: string;
  meta_description: string;
  mots_cles: string[];
  og_image_url: string | null;
  url_canonique: string | null;
  created_at: string;
  updated_at: string;
}

export interface PublicPortfolioData {
  profil: Profil;
  competences: Competence[];
  experiences: Experience[];
  projets: Projet[];
  formations: Formation[];
  realisations: Realisation[];
  liens_sociaux: LienSocial[];
  apparence: Apparence;
  seo: Seo;
  supabaseConfigure: boolean;
}
