import { CheckCircle2, Layers } from "lucide-react";
import type { Competence, CategorieCompetence } from "@/types/database";

interface SkillsSectionProps {
  competences?: Competence[];
}

const CATEGORIES_CONFIG: Record<
  CategorieCompetence,
  { label: string; index: string; description: string }
> = {
  outils_numeriques: {
    index: "01",
    label: "Outils numériques",
    description: "Bureautique, outils collaboratifs, IA et gestion de contenus.",
  },
  competences_digitales: {
    index: "02",
    label: "Compétences digitales",
    description: "Communication, création de contenus et culture numérique.",
  },
  competences_professionnelles: {
    index: "03",
    label: "Compétences professionnelles",
    description: "Gestion de projets, accompagnement, organisation et communication.",
  },
  competences_techniques: {
    index: "04",
    label: "Compétences techniques",
    description: "Création web, outils numériques et gestion de plateformes.",
  },
};

// Données placeholder en attendant Supabase (aucune compétence inventée : toutes marquées non validées)
const PLACEHOLDER_COMPETENCES: Competence[] = [
  // Outils numériques
  { id: "1", nom: "Bureautique", categorie: "outils_numeriques", description: null, niveau: null, est_validee: false, ordre: 0, est_publie: true, created_at: "", updated_at: "" },
  { id: "2", nom: "Outils collaboratifs", categorie: "outils_numeriques", description: null, niveau: null, est_validee: false, ordre: 1, est_publie: true, created_at: "", updated_at: "" },
  { id: "3", nom: "Intelligence artificielle", categorie: "outils_numeriques", description: null, niveau: null, est_validee: false, ordre: 2, est_publie: true, created_at: "", updated_at: "" },
  { id: "4", nom: "Gestion des contenus numériques", categorie: "outils_numeriques", description: null, niveau: null, est_validee: false, ordre: 3, est_publie: true, created_at: "", updated_at: "" },
  // Compétences digitales
  { id: "5", nom: "Communication digitale", categorie: "competences_digitales", description: null, niveau: null, est_validee: false, ordre: 0, est_publie: true, created_at: "", updated_at: "" },
  { id: "6", nom: "Création de contenus", categorie: "competences_digitales", description: null, niveau: null, est_validee: false, ordre: 1, est_publie: true, created_at: "", updated_at: "" },
  { id: "7", nom: "Outils de création graphique", categorie: "competences_digitales", description: null, niveau: null, est_validee: false, ordre: 2, est_publie: true, created_at: "", updated_at: "" },
  { id: "8", nom: "Culture numérique", categorie: "competences_digitales", description: null, niveau: null, est_validee: false, ordre: 3, est_publie: true, created_at: "", updated_at: "" },
  // Compétences professionnelles
  { id: "9", nom: "Gestion de projets", categorie: "competences_professionnelles", description: null, niveau: null, est_validee: false, ordre: 0, est_publie: true, created_at: "", updated_at: "" },
  { id: "10", nom: "Accompagnement des utilisateurs", categorie: "competences_professionnelles", description: null, niveau: null, est_validee: false, ordre: 1, est_publie: true, created_at: "", updated_at: "" },
  { id: "11", nom: "Organisation", categorie: "competences_professionnelles", description: null, niveau: null, est_validee: false, ordre: 2, est_publie: true, created_at: "", updated_at: "" },
  { id: "12", nom: "Communication", categorie: "competences_professionnelles", description: null, niveau: null, est_validee: false, ordre: 3, est_publie: true, created_at: "", updated_at: "" },
  { id: "13", nom: "Travail en équipe", categorie: "competences_professionnelles", description: null, niveau: null, est_validee: false, ordre: 4, est_publie: true, created_at: "", updated_at: "" },
  // Compétences techniques
  { id: "14", nom: "Création de sites web", categorie: "competences_techniques", description: null, niveau: null, est_validee: false, ordre: 0, est_publie: true, created_at: "", updated_at: "" },
  { id: "15", nom: "Outils numériques avancés", categorie: "competences_techniques", description: null, niveau: null, est_validee: false, ordre: 1, est_publie: true, created_at: "", updated_at: "" },
  { id: "16", nom: "Gestion de plateformes digitales", categorie: "competences_techniques", description: null, niveau: null, est_validee: false, ordre: 2, est_publie: true, created_at: "", updated_at: "" },
];

function SkillCard({ competence }: { competence: Competence }) {
  return (
    <div className="group flex items-start gap-3 rounded-2xl border border-[#F2D9E4] bg-white p-4 shadow-[0_4px_14px_rgba(48,38,48,0.04)] transition-all duration-300 hover:border-[#D96C9D] hover:shadow-[0_8px_24px_rgba(217,108,157,0.10)]">
      <CheckCircle2
        className="mt-0.5 size-4 shrink-0 text-[#D96C9D]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground leading-snug">
          {competence.nom}
        </p>
        {competence.description && (
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground line-clamp-2">
            {competence.description}
          </p>
        )}
        {competence.niveau && (
          <span className="mt-1.5 inline-block rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
            {competence.niveau}
          </span>
        )}
      </div>
    </div>
  );
}

export function SkillsSection({ competences }: SkillsSectionProps) {
  const data = competences ?? PLACEHOLDER_COMPETENCES;
  const isPlaceholder = !competences;

  const grouped = (
    Object.keys(CATEGORIES_CONFIG) as CategorieCompetence[]
  ).map((cat) => ({
    ...CATEGORIES_CONFIG[cat],
    key: cat,
    items: data.filter((c) => c.categorie === cat).sort((a, b) => a.ordre - b.ordre),
  }));

  return (
    <section
      id="competences"
      className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="competences-titre"
    >
      <div className="mx-auto max-w-6xl">

        {/* En-tête de section : style split inspiré worksruthi */}
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
              02 — Compétences
            </p>
            <h2
              id="competences-titre"
              className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
            >
              Mes domaines
              <br />
              <span className="text-primary italic">d&apos;expertise</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:text-right">
            Organisées par catégories, mes compétences reflètent mon engagement
            dans la transformation numérique et l&apos;accompagnement digital.
          </p>
        </div>

        {/* Bannière placeholder si données non encore validées */}
        {isPlaceholder && (
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-[#F2D9E4] bg-[#FDF2F6] p-5">
            <Layers className="mt-0.5 size-5 shrink-0 text-[#D96C9D]" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Compétences à confirmer
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Ces compétences sont des propositions initiales. Connectez Supabase et validez chacune depuis l&apos;espace Admin pour qu&apos;elles s&apos;affichent publiquement.
              </p>
            </div>
          </div>
        )}

        {/* Grille des 4 catégories */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {grouped.map(({ key, index, label, description, items }) => (
            <div
              key={key}
              className="rounded-3xl border border-[#F2D9E4] bg-[#F8F5F7] p-6 sm:p-8"
            >
              {/* En-tête catégorie */}
              <div className="mb-6 flex items-start gap-3">
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#B83F75]">
                  {index}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {label}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>

              {/* Cartes de compétences */}
              {items.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {items.map((competence) => (
                    <SkillCard key={competence.id} competence={competence} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  Aucune compétence dans cette catégorie pour le moment.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
