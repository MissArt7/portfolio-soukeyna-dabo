"use client";

import { useActionState, useState } from "react";
import {
  Plus,
  Pencil,
  ArrowUp,
  ArrowDown,
  FileText,
  EyeOff,
} from "lucide-react";
import {
  saveFormationAction,
  deleteFormationAction,
  moveFormationOrderAction,
} from "@/actions/formations";
import type { AdminActionState } from "@/actions/profil";
import type { Formation } from "@/types/database";
import {
  AdminStatusBanner,
  ConfirmDeleteButton,
} from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function FormationsManager({
  formations,
}: {
  formations: Formation[];
}) {
  const [editing, setEditing] = useState<Formation | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    saveFormationAction,
    INITIAL_STATE
  );

  const startEdit = (formation: Formation) => {
    setEditing(formation);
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
            {editing ? "Modifier la formation" : "Ajouter une formation"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="cursor-pointer text-xs font-semibold text-[#B83F75] hover:underline"
            >
              + Nouvelle formation
            </button>
          )}
        </div>

        <AdminStatusBanner state={state} />

        {editing && <input type="hidden" name="id" value={editing.id} />}
        <input
          type="hidden"
          name="existing_justificatif_url"
          value={editing?.justificatif_url ?? ""}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nom_formation"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Nom de la formation
            </label>
            <input
              id="nom_formation"
              name="nom_formation"
              type="text"
              required
              defaultValue={editing?.nom_formation ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="etablissement"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Établissement
            </label>
            <input
              id="etablissement"
              name="etablissement"
              type="text"
              required
              defaultValue={editing?.etablissement ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="annee"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Année
            </label>
            <input
              id="annee"
              name="annee"
              type="text"
              required
              defaultValue={editing?.annee ?? ""}
              placeholder="Ex : 2024"
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="diplome_obtenu"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Diplôme / Certification obtenue
            </label>
            <input
              id="diplome_obtenu"
              name="diplome_obtenu"
              type="text"
              defaultValue={editing?.diplome_obtenu ?? ""}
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
              defaultValue={editing?.ordre ?? formations.length}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Description (optionnel)
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={editing?.description ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div>
          <label
            htmlFor="justificatif_file"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Justificatif facultatif (PDF, JPG, PNG, WebP — max 10 Mo)
          </label>
          <input
            id="justificatif_file"
            name="justificatif_file"
            type="file"
            accept="application/pdf,image/jpeg,image/png,image/webp"
            className="block w-full text-xs text-muted-foreground file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#FCE8F0] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#B83F75] hover:file:bg-[#F9D8E6]"
          />
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
          <input
            type="checkbox"
            name="est_publie"
            defaultChecked={editing ? editing.est_publie : true}
            className="size-4 accent-[#D96C9D]"
          />
          Publier cette formation sur le site public
        </label>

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
                : "Ajouter la formation"}
          </button>
        </div>
      </form>

      <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
        <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
          Formations enregistrées ({formations.length})
        </h3>

        {formations.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">
            Aucune formation enregistrée pour le moment.
          </p>
        ) : (
          <div className="space-y-4">
            {formations.map((f) => (
              <div
                key={f.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7] p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-heading text-base font-semibold text-foreground">
                      {f.nom_formation}
                    </h4>
                    <span className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
                      {f.annee}
                    </span>
                    {!f.est_publie && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs text-muted-foreground">
                        <EyeOff className="size-3" /> Masquée
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {f.etablissement}
                    {f.diplome_obtenu ? ` · ${f.diplome_obtenu}` : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {f.justificatif_url && (
                    <a
                      href={f.justificatif_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                    >
                      <FileText className="size-3.5" /> Justificatif
                    </a>
                  )}
                  <button
                    type="button"
                    aria-label="Monter"
                    onClick={() => moveFormationOrderAction(f.id, f.ordre - 1)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Descendre"
                    onClick={() => moveFormationOrderAction(f.id, f.ordre + 1)}
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(f)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                  >
                    <Pencil className="size-3.5" /> Modifier
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => deleteFormationAction(f.id)}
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
