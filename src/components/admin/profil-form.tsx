"use client";

import { useActionState, useState, useTransition } from "react";
import Image from "next/image";
import {
  Save,
  Upload,
  FileText,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ImageIcon,
} from "lucide-react";
import {
  updateProfilAction,
  saveProfilMediaUrlAction,
  removeProfilMediaAction,
  type AdminActionState,
} from "@/actions/profil";
import { uploadAdminFileFromBrowser } from "@/lib/supabase/client-upload";
import type { Profil } from "@/types/database";

const INITIAL_STATE: AdminActionState = { status: "idle" };

function StatusBanner({ state }: { state: AdminActionState }) {
  if (state.status === "idle" || !state.message) return null;

  const isSuccess = state.status === "success";
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
        isSuccess
          ? "border-[#D96C9D] bg-[#FCE8F0] text-[#B83F75]"
          : "border-[#B83F75] bg-[#FDF2F6] text-[#9E2A5B]"
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
      ) : (
        <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
      )}
      <span>{state.message}</span>
    </div>
  );
}

function MediaUploadCard({
  title,
  description,
  field,
  currentUrl,
  accept,
  isPdf = false,
}: {
  title: string;
  description: string;
  field: "photo_url" | "photo_apropos_url" | "cv_url";
  currentUrl: string | null;
  accept: string;
  isPdf?: boolean;
}) {
  const [state, setState] = useState<AdminActionState>(INITIAL_STATE);
  const [isPending, setIsPending] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [isRemoving, startRemove] = useTransition();

  const handleUploadSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fileInput = form.elements.namedItem("file") as HTMLInputElement | null;
    const file = fileInput?.files?.[0];

    if (!file) {
      setState({ status: "error", message: "Veuillez sélectionner un fichier." });
      return;
    }

    setIsPending(true);
    setState({ status: "idle" });

    try {
      const upload = await uploadAdminFileFromBrowser(file, {
        bucket: isPdf ? "portfolio-documents" : "portfolio-media",
        folder: isPdf ? "cv" : "profil",
        kind: isPdf ? "pdf" : "image",
      });

      if (upload.error || !upload.url) {
        setState({
          status: "error",
          message: upload.error ?? "Échec du téléversement.",
        });
        return;
      }

      const result = await saveProfilMediaUrlAction(field, upload.url);
      setState(result);
      if (result.status === "success") {
        form.reset();
      }
    } finally {
      setIsPending(false);
    }
  };

  const handleRemove = () => {
    startRemove(async () => {
      const res = await removeProfilMediaAction(field);
      setState(res);
      setConfirmRemove(false);
    });
  };

  return (
    <div className="rounded-2xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
        {currentUrl && !confirmRemove && (
          <button
            type="button"
            onClick={() => setConfirmRemove(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] px-3 py-1.5 text-xs font-medium text-[#9E2A5B] transition-colors hover:bg-[#FDF2F6]"
          >
            <Trash2 className="size-3.5" strokeWidth={1.75} />
            Retirer
          </button>
        )}
      </div>

      {confirmRemove && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#B83F75] bg-[#FDF2F6] p-3 text-xs text-[#9E2A5B]">
          <span>Confirmer le retrait de ce fichier du profil ?</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirmRemove(false)}
              className="cursor-pointer rounded-full border border-[#EBD2DD] bg-white px-3 py-1 font-medium text-foreground"
            >
              Annuler
            </button>
            <button
              type="button"
              disabled={isRemoving}
              onClick={handleRemove}
              className="cursor-pointer rounded-full bg-[#9E2A5B] px-3 py-1 font-semibold text-white disabled:opacity-60"
            >
              {isRemoving ? "Suppression..." : "Confirmer"}
            </button>
          </div>
        </div>
      )}

      {/* Aperçu actuel */}
      <div className="mb-4">
        {currentUrl ? (
          isPdf ? (
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#F2D9E4] bg-[#FCE8F0] px-4 py-2.5 text-sm font-medium text-[#B83F75] transition-colors hover:bg-[#F9D8E6]"
            >
              <FileText className="size-4" strokeWidth={1.75} />
              Consulter le CV actuel (PDF)
              <ExternalLink className="size-3.5" strokeWidth={1.75} />
            </a>
          ) : (
            <div className="relative h-40 w-32 overflow-hidden rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7]">
              <Image
                src={currentUrl}
                alt={title}
                fill
                className="object-cover"
                sizes="128px"
              />
            </div>
          )
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-dashed border-[#EBD2DD] bg-[#F8F5F7] px-4 py-3 text-xs text-muted-foreground">
            {isPdf ? (
              <FileText className="size-4 text-[#D96C9D]" strokeWidth={1.5} />
            ) : (
              <ImageIcon className="size-4 text-[#D96C9D]" strokeWidth={1.5} />
            )}
            <span>Aucun fichier enregistré pour le moment.</span>
          </div>
        )}
      </div>

      <form onSubmit={handleUploadSubmit} className="space-y-3">
        <input
          type="file"
          name="file"
          accept={accept}
          required
          className="block w-full text-xs text-muted-foreground file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#FCE8F0] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#B83F75] hover:file:bg-[#F9D8E6]"
        />
        <StatusBanner state={state} />
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-white transition-all hover:bg-[#B83F75] disabled:opacity-60"
        >
          <Upload className="size-3.5" strokeWidth={1.75} />
          {isPending ? "Envoi en cours..." : "Téléverser et enregistrer"}
        </button>
      </form>
    </div>
  );
}

export function ProfilForm({ profil }: { profil: Profil | null }) {
  const [state, formAction, isPending] = useActionState(
    updateProfilAction,
    INITIAL_STATE
  );

  return (
    <div className="space-y-8">
      {/* Formulaire identité et textes */}
      <form
        action={formAction}
        className="space-y-6 rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8"
      >
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Identité &amp; Présentation
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Ces informations alimentent le Hero, la section À propos et vos
            coordonnées publiques.
          </p>
        </div>

        <StatusBanner state={state} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nom"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Nom complet
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              required
              defaultValue={profil?.nom ?? "Soukeyna Dabo"}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>

          <div>
            <label
              htmlFor="titre_professionnel"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Titre professionnel
            </label>
            <input
              id="titre_professionnel"
              name="titre_professionnel"
              type="text"
              required
              defaultValue={profil?.titre_professionnel ?? "Référente Digitale"}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="phrase_accroche"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Phrase d&apos;accroche (Hero)
          </label>
          <input
            id="phrase_accroche"
            name="phrase_accroche"
            type="text"
            defaultValue={profil?.phrase_accroche ?? ""}
            placeholder="Ex : Votre guide vers le numérique"
            className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div>
          <label
            htmlFor="presentation_courte"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Présentation courte (Hero)
          </label>
          <textarea
            id="presentation_courte"
            name="presentation_courte"
            rows={3}
            defaultValue={profil?.presentation_courte ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm leading-relaxed text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div>
          <label
            htmlFor="a_propos_texte"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Texte « À propos »
          </label>
          <textarea
            id="a_propos_texte"
            name="a_propos_texte"
            rows={5}
            defaultValue={profil?.a_propos_texte ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm leading-relaxed text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div>
          <label
            htmlFor="vision_numerique"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Ma vision du numérique
          </label>
          <textarea
            id="vision_numerique"
            name="vision_numerique"
            rows={3}
            defaultValue={profil?.vision_numerique ?? ""}
            className="w-full rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm leading-relaxed text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="email_contact"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              E-mail de contact
            </label>
            <input
              id="email_contact"
              name="email_contact"
              type="email"
              defaultValue={profil?.email_contact ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="whatsapp"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Numéro WhatsApp
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="text"
              defaultValue={profil?.whatsapp ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
          <div>
            <label
              htmlFor="localisation"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Localisation
            </label>
            <input
              id="localisation"
              name="localisation"
              type="text"
              defaultValue={profil?.localisation ?? ""}
              className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#B83F75] disabled:opacity-60"
          >
            <Save className="size-4" strokeWidth={1.75} />
            {isPending ? "Enregistrement..." : "Enregistrer le profil"}
          </button>
        </div>
      </form>

      {/* Photos et CV PDF */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MediaUploadCard
          title="Photo principale (Hero)"
          description="Formats JPG, PNG ou WebP (max 5 Mo)."
          field="photo_url"
          currentUrl={profil?.photo_url ?? null}
          accept="image/jpeg,image/png,image/webp"
        />
        <MediaUploadCard
          title="Photo « À propos »"
          description="Formats JPG, PNG ou WebP (max 5 Mo)."
          field="photo_apropos_url"
          currentUrl={profil?.photo_apropos_url ?? null}
          accept="image/jpeg,image/png,image/webp"
        />
        <MediaUploadCard
          title="Curriculum Vitae (PDF)"
          description="Format PDF uniquement (max 10 Mo)."
          field="cv_url"
          currentUrl={profil?.cv_url ?? null}
          accept="application/pdf"
          isPdf
        />
      </div>
    </div>
  );
}
