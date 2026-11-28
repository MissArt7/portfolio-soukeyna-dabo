"use client";

import { useActionState, useState } from "react";
import { Plus, Pencil, ArrowUp, ArrowDown, CheckCircle2, EyeOff } from "lucide-react";
import {
  saveCompetenceAction,
  deleteCompetenceAction,
  moveCompetenceOrderAction,
} from "@/actions/competences";
import type { AdminActionState } from "@/actions/profil";
import {
  CATEGORIES_COMPETENCES_LABELS,
  type CategorieCompetence,
  type Competence,
} from "@/types/database";
import {
  AdminStatusBanner,
  ConfirmDeleteButton,
} from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function CompetencesManager({
  competences,
}: {
  competences: Competence[];
}) {
  const [editing, setEditing] = useState<Competence | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    saveCompetenceAction,
    INITIAL_STATE
  );

  const startEdit = (comp: Competence) => {
    setEditing(comp);
    setFormKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditing(null);
    setFormKey((k) => k + 1);
  };

  const categories = Object.keys(
    CATEGORIES_COMPETENCES_LABELS
  ) as CategorieCompetence[];

  return (
    <div className="space-y-8">
      {/* Formulaire ajout / édition */}
      <form
        key={formKey}
        action={formAction}
        className="space-y-5 rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold text-foreground">
            {editing ? "Modifier la compétence" : "Ajouter une compétence"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="cursor-pointer text-xs font-semibold text-[#B83F75] hover:underline"
            >
              + Nouvelle compétence
            </button>
          )}
        </div>

        <AdminStatusBanner state={state} />

        {editing && <input type="hidden" name="id" value={editing.id} />}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nom"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Nom de la compétence
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              required
              defaultValue={editing?.nom ?? ""}
              placeholder="Ex : Accompagnement des utilisateurs"
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>

          <div>
            <label
              htmlFor="categorie"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Catégorie
            </label>
            <select
              id="categorie"
              name="categorie"
              defaultValue={editing?.categorie ?? "outils_numeriques"}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORIES_COMPETENCES_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="niveau"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Niveau (optionnel)
            </label>
            <input
              id="niveau"
              name="niveau"
              type="text"
              defaultValue={editing?.niveau ?? ""}
              placeholder="Ex : Avancé, Confirmé..."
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
              defaultValue={editing?.ordre ?? competences.length}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Description courte (optionnel)
          </label>
          <textarea
            id="description"
            name="description"
            rows={2}
            defaultValue={editing?.description ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
            <input
              type="checkbox"
              name="est_validee"
              defaultChecked={editing ? editing.est_validee : true}
              className="size-4 accent-[#D96C9D]"
            />
            Compétence validée par Soukeyna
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
                : "Ajouter la compétence"}
          </button>
        </div>
      </form>

      {/* Liste par catégorie */}
      <div className="space-y-6">
        {categories.map((cat) => {
          const items = competences.filter((c) => c.categorie === cat);
          return (
            <div
              key={cat}
              className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]"
            >
              <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
                {CATEGORIES_COMPETENCES_LABELS[cat]} ({items.length})
              </h3>

              {items.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">
                  Aucune compétence enregistrée dans cette catégorie.
                </p>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7] p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-foreground">
                            {item.nom}
                          </span>
                          {item.niveau && (
                            <span className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
                              {item.niveau}
                            </span>
                          )}
                          {item.est_validee ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
                              <CheckCircle2 className="size-3" /> Validée
                            </span>
                          ) : (
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs text-muted-foreground">
                              Non validée
                            </span>
                          )}
                          {!item.est_publie && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs text-muted-foreground">
                              <EyeOff className="size-3" /> Masquée
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          aria-label="Monter"
                          onClick={() =>
                            moveCompetenceOrderAction(item.id, item.ordre - 1)
                          }
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                        >
                          <ArrowUp className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Descendre"
                          onClick={() =>
                            moveCompetenceOrderAction(item.id, item.ordre + 1)
                          }
                          className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                        >
                          <ArrowDown className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                        >
                          <Pencil className="size-3.5" />
                          Modifier
                        </button>
                        <ConfirmDeleteButton
                          onConfirm={() => deleteCompetenceAction(item.id)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
