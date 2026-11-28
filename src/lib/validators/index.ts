import { z } from "zod";

/** Validation du formulaire de contact public */
export const contactSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(120, "Le nom est trop long."),
  email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .max(254, "L'adresse e-mail est trop longue."),
  objet: z
    .string()
    .trim()
    .min(2, "L'objet doit contenir au moins 2 caractères.")
    .max(200, "L'objet est trop long."),
  message: z
    .string()
    .trim()
    .min(10, "Le message doit contenir au moins 10 caractères.")
    .max(5000, "Le message est trop long."),
  // Champ honeypot anti-spam : doit rester vide
  website: z.string().max(0, "Champ réservé aux robots.").optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Validation du formulaire de profil (admin) */
export const profilSchema = z.object({
  nom: z.string().trim().min(2).max(120),
  titre_professionnel: z.string().trim().min(2).max(120),
  phrase_accroche: z.string().trim().max(300).optional().nullable(),
  presentation_courte: z.string().trim().max(1000).optional().nullable(),
  a_propos_texte: z.string().trim().max(5000).optional().nullable(),
  vision_numerique: z.string().trim().max(2000).optional().nullable(),
  email_contact: z.string().trim().email().optional().nullable().or(z.literal("")),
  whatsapp: z.string().trim().max(30).optional().nullable(),
  localisation: z.string().trim().max(120).optional().nullable(),
});

export type ProfilInput = z.infer<typeof profilSchema>;

/** Validation d'une compétence (admin) */
export const competenceSchema = z.object({
  nom: z.string().trim().min(2).max(120),
  categorie: z.enum([
    "outils_numeriques",
    "competences_digitales",
    "competences_professionnelles",
    "competences_techniques",
  ]),
  description: z.string().trim().max(500).optional().nullable(),
  niveau: z.string().trim().max(80).optional().nullable(),
  est_validee: z.boolean().default(false),
  est_publie: z.boolean().default(true),
  ordre: z.number().int().min(0).default(0),
});

export type CompetenceInput = z.infer<typeof competenceSchema>;

/** Validation d'une expérience (admin) */
export const experienceSchema = z.object({
  intitule_poste: z.string().trim().min(2).max(200),
  organisation: z.string().trim().min(2).max(200),
  date_debut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format attendu : AAAA-MM-JJ"),
  date_fin: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format attendu : AAAA-MM-JJ")
    .optional()
    .nullable(),
  en_cours: z.boolean().default(false),
  description_missions: z.string().trim().min(10).max(5000),
  competences_mobilisees: z.array(z.string().trim().min(1).max(100)).default([]),
  realisations_obtenues: z.array(z.string().trim().min(1).max(300)).default([]),
  est_publie: z.boolean().default(true),
  ordre: z.number().int().min(0).default(0),
});

export type ExperienceInput = z.infer<typeof experienceSchema>;

/** Validation d'un projet (admin) */
export const projetSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "Le slug ne peut contenir que des minuscules, chiffres et tirets."),
  titre: z.string().trim().min(2).max(200),
  resume_court: z.string().trim().min(10).max(300),
  description_complete: z.string().trim().min(20).max(10000),
  objectifs: z.string().trim().max(2000).optional().nullable(),
  etapes_realisation: z.array(z.string().trim().min(1).max(500)).default([]),
  resultats: z.string().trim().max(2000).optional().nullable(),
  categorie: z.string().trim().min(2).max(80),
  technologies: z.array(z.string().trim().min(1).max(60)).default([]),
  date_realisation: z.string().trim().max(60).optional().nullable(),
  lien_demo: z.string().url().optional().nullable().or(z.literal("")),
  lien_depot: z.string().url().optional().nullable().or(z.literal("")),
  est_publie: z.boolean().default(false),
  ordre: z.number().int().min(0).default(0),
});

export type ProjetInput = z.infer<typeof projetSchema>;

/** Validation d'une formation (admin) */
export const formationSchema = z.object({
  nom_formation: z.string().trim().min(2).max(200),
  etablissement: z.string().trim().min(2).max(200),
  annee: z.string().trim().min(4).max(20),
  description: z.string().trim().max(2000).optional().nullable(),
  diplome_obtenu: z.string().trim().max(200).optional().nullable(),
  est_publie: z.boolean().default(true),
  ordre: z.number().int().min(0).default(0),
});

export type FormationInput = z.infer<typeof formationSchema>;

/** Validation d'une réalisation (admin) */
export const realisationSchema = z.object({
  titre: z.string().trim().min(2).max(200),
  type_activite: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(2000),
  date_evenement: z.string().trim().max(60).optional().nullable(),
  est_publie: z.boolean().default(true),
  ordre: z.number().int().min(0).default(0),
});

export type RealisationInput = z.infer<typeof realisationSchema>;

/** Validation des paramètres d'apparence (admin, bornés à REGLES_DESIGN.md) */
export const apparenceSchema = z.object({
  couleur_principale: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Format hexadécimal attendu (ex: #D96C9D)"),
  couleur_poudre: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/),
  couleur_profond: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/),
  rayon_bordure: z.enum(["12px", "16px", "20px"]),
  animations_actives: z.boolean(),
});

export type ApparenceInput = z.infer<typeof apparenceSchema>;

/** Validation des métadonnées SEO (admin) */
export const seoSchema = z.object({
  titre_site: z.string().trim().min(2).max(120),
  meta_description: z.string().trim().min(10).max(300),
  mots_cles: z.array(z.string().trim().min(1).max(60)).default([]),
  url_canonique: z.string().url().optional().nullable().or(z.literal("")),
});

export type SeoInput = z.infer<typeof seoSchema>;
