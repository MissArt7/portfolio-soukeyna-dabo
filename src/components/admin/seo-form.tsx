"use client";

import { useActionState } from "react";
import Image from "next/image";
import { Save } from "lucide-react";
import { updateSeoAction } from "@/actions/settings";
import type { AdminActionState } from "@/actions/profil";
import type { Seo } from "@/types/database";
import { AdminStatusBanner } from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function SeoForm({ seo }: { seo: Seo | null }) {
  const [state, formAction, isPending] = useActionState(
    updateSeoAction,
    INITIAL_STATE
  );

  return (
    <form
      action={formAction}
      className="space-y-6 rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8"
    >
      <div>
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Métadonnées &amp; Partage Social
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Ces informations optimisent le référencement Google et l&apos;aperçu
          lors du partage sur LinkedIn ou WhatsApp.
        </p>
      </div>

      <AdminStatusBanner state={state} />

      <input
        type="hidden"
        name="existing_og_image_url"
        value={seo?.og_image_url ?? ""}
      />

      <div>
        <label
          htmlFor="titre_site"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Titre du site
        </label>
        <input
          id="titre_site"
          name="titre_site"
          type="text"
          required
          defaultValue={seo?.titre_site ?? "Soukeyna Dabo — Référente Digitale"}
          className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
        />
      </div>

      <div>
        <label
          htmlFor="meta_description"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Meta description
        </label>
        <textarea
          id="meta_description"
          name="meta_description"
          rows={3}
          required
          defaultValue={
            seo?.meta_description ??
            "Portfolio professionnel de Soukeyna Dabo, Référente Digitale."
          }
          className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mots_cles"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Mots-clés (séparés par virgule)
          </label>
          <input
            id="mots_cles"
            name="mots_cles"
            type="text"
            defaultValue={seo?.mots_cles.join(", ") ?? ""}
            placeholder="Référente Digitale, Numérique, Accompagnement"
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>
        <div>
          <label
            htmlFor="url_canonique"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            URL canonique (optionnel)
          </label>
          <input
            id="url_canonique"
            name="url_canonique"
            type="url"
            defaultValue={seo?.url_canonique ?? ""}
            placeholder="https://www.soukeynadabo.com"
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="og_image_file"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Image de partage OpenGraph (recommandé 1200×630 — max 5 Mo)
        </label>
        {seo?.og_image_url && (
          <div className="relative mb-3 h-32 w-56 overflow-hidden rounded-2xl border border-[#F2D9E4]">
            <Image
              src={seo.og_image_url}
              alt="Aperçu OpenGraph"
              fill
              className="object-cover"
              sizes="224px"
            />
          </div>
        )}
        <input
          id="og_image_file"
          name="og_image_file"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="block w-full text-xs text-muted-foreground file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#FCE8F0] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#B83F75] hover:file:bg-[#F9D8E6]"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#B83F75] disabled:opacity-60"
        >
          <Save className="size-4" strokeWidth={1.75} />
          {isPending ? "Enregistrement..." : "Enregistrer le SEO"}
        </button>
      </div>
    </form>
  );
}
