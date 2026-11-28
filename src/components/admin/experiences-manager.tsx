"use client";

import { useActionState, useState } from "react";
import { Plus, Pencil, ArrowUp, ArrowDown, EyeOff } from "lucide-react";
import {
  saveExperienceAction,
  deleteExperienceAction,
  moveExperienceOrderAction,
} from "@/actions/experiences";
import type { AdminActionState } from "@/actions/profil";
import type { Experience } from "@/types/database";
import {
  AdminStatusBanner,
  ConfirmDeleteButton,
} from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function ExperiencesManager({
  experiences,
}: {
  experiences: Experience[];
}) {
  const [editing, setEditing] = useState<Experience | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    saveExperienceAction,
    INITIAL_STATE
  );

  const startEdit = (exp: Experience) => {
    setEditing(exp);
    setFormKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditing(null);
    setFormKey((k) => k + 1);
  };

  return (
    <div className="space-y-8">
      <form
        key={formKey}
        action={formAction}
        className="space-y-5 rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold text-foreground">
            {editing ? "Modifier l'expérience" : "Ajouter une expérience"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="cursor-pointer text-xs font-semibold text-[#B83F75] hover:underline"
            >
              + Nouvelle expérience
            </button>
          )}
        </div>

        <AdminStatusBanner state={state} />

        {editing && <input type="hidden" name="id" value={editing.id} />}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="intitule_poste"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Intitulé du poste
            </label>
            <input
              id="intitule_poste"
              name="intitule_poste"
              type="text"
              required
              defaultValue={editing?.intitule_poste ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="organisation"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Organisation / Entreprise
            </label>
            <input
              id="organisation"
              name="organisation"
              type="text"
              required
              defaultValue={editing?.organisation ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="date_debut"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Date de début
            </label>
            <input
              id="date_debut"
              name="date_debut"
              type="date"
              required
              defaultValue={editing?.date_debut ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="date_fin"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Date de fin
            </label>
            <input
              id="date_fin"
              name="date_fin"
              type="date"
              defaultValue={editing?.date_fin ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="ordre"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Ordre d&apos;affichage
            </label>
            <input
              id="ordre"
              name="ordre"
              type="number"
              min={0}
              defaultValue={editing?.ordre ?? experiences.length}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="description_missions"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Description des missions
          </label>
          <textarea
            id="description_missions"
            name="description_missions"
            rows={4}
            required
            defaultValue={editing?.description_missions ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="competences_mobilisees"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Compétences mobilisées (séparées par virgule)
            </label>
            <textarea
              id="competences_mobilisees"
              name="competences_mobilisees"
              rows={3}
              defaultValue={editing?.competences_mobilisees.join(", ") ?? ""}
              placeholder="Ex : Accompagnement, Outils collaboratifs"
              className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="realisations_obtenues"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Réalisations obtenues (une par ligne)
            </label>
            <textarea
              id="realisations_obtenues"
              name="realisations_obtenues"
              rows={3}
              defaultValue={editing?.realisations_obtenues.join("\n") ?? ""}
              className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
            <input
              type="checkbox"
              name="en_cours"
              defaultChecked={editing?.en_cours ?? false}
              className="size-4 accent-[#D96C9D]"
            />
            Poste actuel (en cours)
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
            <input
              type="checkbox"
              name="est_publie"
              defaultChecked={editing ? editing.est_publie : true}
              className="size-4 accent-[#D96C9D]"
            />
            Publiée sur le site public
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#B83F75] disabled:opacity-60"
          >
            <Plus className="size-4" strokeWidth={1.75} />
            {isPending
              ? "Enregistrement..."
              : editing
                ? "Mettre à jour"
                : "Ajouter l'expérience"}
          </button>
        </div>
      </form>

      {/* Liste des expériences */}
      <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
        <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
          Expériences enregistrées ({experiences.length})
        </h3>

        {experiences.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">
            Aucune expérience enregistrée pour le moment.
          </p>
        ) : (
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7] p-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-heading text-base font-semibold text-foreground">
                      {exp.intitule_poste}
                    </h4>
                    <span className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
                      {exp.organisation}
                    </span>
                    {!exp.est_publie && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs text-muted-foreground">
                        <EyeOff className="size-3" /> Masquée
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Du {exp.date_debut} —{" "}
                    {exp.en_cours ? "Aujourd'hui" : exp.date_fin ?? ""}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                    {exp.description_missions}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-label="Monter"
                    onClick={() =>
                      moveExperienceOrderAction(exp.id, exp.ordre - 1)
                    }
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Descendre"
                    onClick={() =>
                      moveExperienceOrderAction(exp.id, exp.ordre + 1)
                    }
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(exp)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                  >
                    <Pencil className="size-3.5" />
                    Modifier
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => deleteExperienceAction(exp.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
