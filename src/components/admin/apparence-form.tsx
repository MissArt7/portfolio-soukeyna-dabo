"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { updateApparenceAction } from "@/actions/settings";
import type { AdminActionState } from "@/actions/profil";
import type { Apparence } from "@/types/database";
import { AdminStatusBanner } from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

const PRIMARY_OPTIONS = [
  { label: "Rose principal officiel (#D96C9D)", value: "#D96C9D" },
  { label: "Rose pivoine (#C85A8C)", value: "#C85A8C" },
  { label: "Rose satin (#E07AA8)", value: "#E07AA8" },
];

const POWDER_OPTIONS = [
  { label: "Rose poudré officiel (#FCE8F0)", value: "#FCE8F0" },
  { label: "Rose voile (#FDF2F6)", value: "#FDF2F6" },
  { label: "Rose pétale (#F9DCE8)", value: "#F9DCE8" },
];

const DEEP_OPTIONS = [
  { label: "Rose profond officiel (#B83F75)", value: "#B83F75" },
  { label: "Rose framboise (#A33265)", value: "#A33265" },
  { label: "Bordeaux rosé (#9E2A5B)", value: "#9E2A5B" },
];

export function ApparenceForm({
  apparence,
}: {
  apparence: Apparence | null;
}) {
  const [state, formAction, isPending] = useActionState(
    updateApparenceAction,
    INITIAL_STATE
  );

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8"
    >
      <div>
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Nuances &amp; Paramètres autorisés
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Conformément à <code>REGLES_DESIGN.md</code>, seules les nuances de
          rose et de blanc validées sont disponibles.
        </p>
      </div>

      <AdminStatusBanner state={state} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="couleur_principale"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Rose principal
          </label>
          <select
            id="couleur_principale"
            name="couleur_principale"
            defaultValue={apparence?.couleur_principale ?? "#D96C9D"}
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          >
            {PRIMARY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="couleur_poudre"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Rose poudré
          </label>
          <select
            id="couleur_poudre"
            name="couleur_poudre"
            defaultValue={apparence?.couleur_poudre ?? "#FCE8F0"}
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          >
            {POWDER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="couleur_profond"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Rose profond (survol &amp; liens)
          </label>
          <select
            id="couleur_profond"
            name="couleur_profond"
            defaultValue={apparence?.couleur_profond ?? "#B83F75"}
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          >
            {DEEP_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rayon_bordure"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Arrondi des cartes
          </label>
          <select
            id="rayon_bordure"
            name="rayon_bordure"
            defaultValue={apparence?.rayon_bordure ?? "16px"}
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          >
            <option value="12px">Subtil (12px)</option>
            <option value="16px">Équilibré (16px)</option>
            <option value="20px">Doux (20px)</option>
          </select>
        </div>

        <div className="flex items-end pb-2">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
            <input
              type="checkbox"
              name="animations_actives"
              defaultChecked={apparence ? apparence.animations_actives : true}
              className="size-4 accent-[#D96C9D]"
            />
            Activer les animations douces d&apos;apparition
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#B83F75] disabled:opacity-60"
        >
          <Save className="size-4" strokeWidth={1.75} />
          {isPending ? "Enregistrement..." : "Enregistrer l'apparence"}
        </button>
      </div>
    </form>
  );
}
