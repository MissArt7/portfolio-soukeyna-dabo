"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { Plus, Pencil, ArrowUp, ArrowDown, EyeOff } from "lucide-react";
import {
  saveRealisationAction,
  deleteRealisationAction,
  moveRealisationOrderAction,
} from "@/actions/realisations";
import type { AdminActionState } from "@/actions/profil";
import type { Realisation } from "@/types/database";
import {
  AdminStatusBanner,
  ConfirmDeleteButton,
} from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function RealisationsManager({
  realisations,
}: {
  realisations: Realisation[];
}) {
  const [editing, setEditing] = useState<Realisation | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    saveRealisationAction,
    INITIAL_STATE
  );

  const startEdit = (real: Realisation) => {
    setEditing(real);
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
            {editing ? "Modifier la réalisation" : "Ajouter une réalisation"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="cursor-pointer text-xs font-semibold text-[#B83F75] hover:underline"
            >
              + Nouvelle réalisation
            </button>
          )}
        </div>

        <AdminStatusBanner state={state} />

        {editing && <input type="hidden" name="id" value={editing.id} />}
        <input
          type="hidden"
          name="existing_image_url"
          value={editing?.image_url ?? ""}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="titre"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Titre
            </label>
            <input
              id="titre"
              name="titre"
              type="text"
              required
              defaultValue={editing?.titre ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="type_activite"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Type d&apos;activité
            </label>
            <input
              id="type_activite"
              name="type_activite"
              type="text"
              required
              defaultValue={editing?.type_activite ?? ""}
              placeholder="Ex : Atelier, Événement, Contribution..."
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="date_evenement"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Date (optionnel)
            </label>
            <input
              id="date_evenement"
              name="date_evenement"
              type="text"
              defaultValue={editing?.date_evenement ?? ""}
              placeholder="Ex : Octobre 2025"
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
              defaultValue={editing?.ordre ?? realisations.length}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            required
            defaultValue={editing?.description ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div>
          <label
            htmlFor="image_file"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Photo (JPG, PNG, WebP — max 5 Mo)
          </label>
          <input
            id="image_file"
            name="image_file"
            type="file"
            accept="image/jpeg,image/png,image/webp"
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
          Publier cette réalisation sur le site public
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
                : "Ajouter la réalisation"}
          </button>
        </div>
      </form>

      <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
        <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
          Réalisations enregistrées ({realisations.length})
        </h3>

        {realisations.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">
            Aucune réalisation enregistrée pour le moment.
          </p>
        ) : (
          <div className="space-y-4">
            {realisations.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7] p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  {r.image_url && (
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#F2D9E4] bg-white">
                      <Image
                        src={r.image_url}
                        alt={r.titre}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-heading text-base font-semibold text-foreground">
                        {r.titre}
                      </h4>
                      <span className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
                        {r.type_activite}
                      </span>
                      {!r.est_publie && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs text-muted-foreground">
                          <EyeOff className="size-3" /> Masquée
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                      {r.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-label="Monter"
                    onClick={() =>
                      moveRealisationOrderAction(r.id, r.ordre - 1)
                    }
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Descendre"
                    onClick={() =>
                      moveRealisationOrderAction(r.id, r.ordre + 1)
                    }
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(r)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                  >
                    <Pencil className="size-3.5" /> Modifier
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => deleteRealisationAction(r.id)}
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
