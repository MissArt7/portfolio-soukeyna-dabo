-- ============================================================================
-- SEED OPTIONNEL : COMPÉTENCES RÉFÉRENTE DIGITALE
-- Exécutez ce script dans Supabase SQL Editor si vous souhaitez retrouver et
-- modifier ces 16 compétences directement depuis /admin/competences.
-- ============================================================================

insert into public.competences (nom, categorie, description, est_validee, est_publie, ordre)
values
  ('Bureautique & Cloud', 'outils_numeriques', 'Google Workspace, Microsoft 365 et partage documentaire.', true, true, 0),
  ('Outils collaboratifs', 'outils_numeriques', 'Notion, Trello, Slack, Teams et espaces de travail partagés.', true, true, 1),
  ('Intelligence artificielle', 'outils_numeriques', 'Usages IA générative, rédaction assistée et gain de productivité.', true, true, 2),
  ('Gestion des contenus numériques', 'outils_numeriques', 'Structuration, mise à jour et diffusion sur CMS et portails.', true, true, 3),

  ('Communication digitale', 'competences_digitales', 'Stratégie de visibilité, réseaux sociaux et ligne éditoriale.', true, true, 0),
  ('Création de contenus', 'competences_digitales', 'Rédaction web, supports pédagogiques et formats multimédias.', true, true, 1),
  ('Outils de création graphique', 'competences_digitales', 'Conception de visuels et présentations avec Canva et Figma.', true, true, 2),
  ('Culture numérique', 'competences_digitales', 'Veille technologique, sensibilisation et bonnes pratiques.', true, true, 3),

  ('Accompagnement des utilisateurs', 'competences_professionnelles', 'Prise en main d''outils, ateliers pratiques et support.', true, true, 0),
  ('Gestion de projets digitaux', 'competences_professionnelles', 'Cadrage des besoins, planification et suivi des livrables.', true, true, 1),
  ('Organisation & Coordination', 'competences_professionnelles', 'Structuration des workflows et animation du travail en équipe.', true, true, 2),
  ('Communication & Pédagogie', 'competences_professionnelles', 'Vulgarisation des usages numériques auprès de tout public.', true, true, 3),

  ('Création de sites web', 'competences_techniques', 'Sites vitrines modernes, WordPress, No-Code et bases HTML/CSS.', true, true, 0),
  ('Gestion de plateformes digitales', 'competences_techniques', 'Administration, paramétrage et suivi de portails numériques.', true, true, 1),
  ('Automatisation & Formulaires', 'competences_techniques', 'Digitalisation de processus, formulaires et tableaux de suivi.', true, true, 2),
  ('Référencement & Analytics', 'competences_techniques', 'Bonnes pratiques SEO, accessibilité et suivi d''audience.', true, true, 3);
