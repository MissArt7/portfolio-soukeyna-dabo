"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import {
  Plus,
  Pencil,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  ExternalLink,
} from "lucide-react";
import {
  saveProjetAction,
  deleteProjetAction,
  toggleProjetPublishAction,
  moveProjetOrderAction,
} from "@/actions/projets";
import type { AdminActionState } from "@/actions/profil";
import type { Projet } from "@/types/database";
import {
  AdminStatusBanner,
  ConfirmDeleteButton,
} from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function ProjetsManager({ projets }: { projets: Projet[] }) {
  const [editing, setEditing] = useState<Projet | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    saveProjetAction,
    INITIAL_STATE
  );

  const startEdit = (projet: Projet) => {
    setEditing(projet);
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
            {editing ? "Modifier le projet" : "Ajouter un projet"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="cursor-pointer text-xs font-semibold text-[#B83F75] hover:underline"
            >
              + Nouveau projet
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
              Titre du projet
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
              htmlFor="slug"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Slug URL (auto si vide)
            </label>
            <input
              id="slug"
              name="slug"
              type="text"
              defaultValue={editing?.slug ?? ""}
              placeholder="mon-projet-digital"
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="categorie"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Catégorie
            </label>
            <input
              id="categorie"
              name="categorie"
              type="text"
              required
              defaultValue={editing?.categorie ?? ""}
              placeholder="Ex : Accompagnement, Web..."
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="date_realisation"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Date de réalisation
            </label>
            <input
              id="date_realisation"
              name="date_realisation"
              type="text"
              defaultValue={editing?.date_realisation ?? ""}
              placeholder="Ex : 2025"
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
              defaultValue={editing?.ordre ?? projets.length}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="resume_court"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Description courte (carte)
          </label>
          <textarea
            id="resume_court"
            name="resume_court"
            rows={2}
            required
            defaultValue={editing?.resume_court ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div>
          <label
            htmlFor="description_complete"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Description approfondie (page détail)
          </label>
          <textarea
            id="description_complete"
            name="description_complete"
            rows={4}
            required
            defaultValue={editing?.description_complete ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="objectifs"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Objectifs (optionnel)
            </label>
            <textarea
              id="objectifs"
              name="objectifs"
              rows={3}
              defaultValue={editing?.objectifs ?? ""}
              className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="resultats"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Résultats (optionnel)
            </label>
            <textarea
              id="resultats"
              name="resultats"
              rows={3}
              defaultValue={editing?.resultats ?? ""}
              className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="etapes_realisation"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Étapes de réalisation (une par ligne)
            </label>
            <textarea
              id="etapes_realisation"
              name="etapes_realisation"
              rows={3}
              defaultValue={editing?.etapes_realisation.join("\n") ?? ""}
              className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="technologies"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Technologies / Outils (séparés par virgule)
            </label>
            <textarea
              id="technologies"
              name="technologies"
              rows={3}
              defaultValue={editing?.technologies.join(", ") ?? ""}
              placeholder="Ex : Notion, Canva, Next.js"
              className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lien_demo"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Lien démonstration (URL)
            </label>
            <input
              id="lien_demo"
              name="lien_demo"
              type="url"
              defaultValue={editing?.lien_demo ?? ""}
              placeholder="https://..."
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="lien_depot"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Lien dépôt de code (URL)
            </label>
            <input
              id="lien_depot"
              name="lien_depot"
              type="url"
              defaultValue={editing?.lien_depot ?? ""}
              placeholder="https://github.com/..."
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="image_file"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Image du projet (JPG, PNG, WebP — max 5 Mo)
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
          Publier ce projet sur le site public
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
                : "Ajouter le projet"}
          </button>
        </div>
      </form>

      {/* Liste des projets */}
      <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
        <h3 className="mb-4 font-heading text-lg font-semibold text-foreground">
          Projets enregistrés ({projets.length})
        </h3>

        {projets.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">
            Aucun projet enregistré pour le moment.
          </p>
        ) : (
          <div className="space-y-4">
            {projets.map((projet) => (
              <div
                key={projet.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7] p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  {projet.image_url && (
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#F2D9E4] bg-white">
                      <Image
                        src={projet.image_url}
                        alt={projet.titre}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-heading text-base font-semibold text-foreground">
                        {projet.titre}
                      </h4>
                      <span className="rounded-full bg-[#FCE8F0] px-2.5 py-0.5 text-xs font-medium text-[#B83F75]">
                        {projet.categorie}
                      </span>
                      {!projet.est_publie && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs text-muted-foreground">
                          <EyeOff className="size-3" /> Masqué
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                      {projet.resume_court}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-label="Monter"
                    onClick={() =>
                      moveProjetOrderAction(projet.id, projet.ordre - 1)
                    }
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Descendre"
                    onClick={() =>
                      moveProjetOrderAction(projet.id, projet.ordre + 1)
                    }
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#F2D9E4] bg-white text-foreground hover:bg-[#FCE8F0]"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      toggleProjetPublishAction(projet.id, !projet.est_publie)
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-foreground hover:bg-[#FCE8F0]"
                  >
                    {projet.est_publie ? (
                      <>
                        <EyeOff className="size-3.5" /> Masquer
                      </>
                    ) : (
                      <>
                        <Eye className="size-3.5" /> Publier
                      </>
                    )}
                  </button>
                  {projet.est_publie && (
                    <a
                      href={`/projets/${projet.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                    >
                      <ExternalLink className="size-3.5" /> Voir
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => startEdit(projet)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                  >
                    <Pencil className="size-3.5" /> Modifier
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => deleteProjetAction(projet.id)}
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
