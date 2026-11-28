"use client";

import { useActionState, useState } from "react";
import {
  Mail,
  MessageCircle,
  MapPin,
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import {
  sendContactMessage,
  type ContactActionState,
} from "@/actions/contact";
import type { LienSocial } from "@/types/database";

interface ContactSectionProps {
  email?: string | null;
  whatsapp?: string | null;
  localisation?: string | null;
  cvUrl?: string | null;
  liensSociaux?: LienSocial[];
}

const INITIAL_STATE: ContactActionState = {
  status: "idle",
};

function ContactForm({ onReset }: { onReset: () => void }) {
  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    INITIAL_STATE
  );

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-[#FCE8F0]">
          <CheckCircle2 className="size-7 text-[#B83F75]" strokeWidth={1.5} />
        </div>
        <div>
          <p className="mb-1 font-heading text-lg font-semibold text-foreground">
            Message envoyé !
          </p>
          <p className="text-sm text-muted-foreground">{state.message}</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="mt-2 text-sm font-medium text-[#B83F75] transition-colors hover:text-[#D96C9D]"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#B83F75] bg-[#FDF2F6] p-4 text-sm text-[#9E2A5B]"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <span>{state.message}</span>
        </div>
      )}

      {/* Honeypot anti-spam */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">
          Ne pas remplir
          <input
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div>
        <label
          htmlFor="nom"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Nom complet
        </label>
        <input
          type="text"
          id="nom"
          name="nom"
          required
          minLength={2}
          maxLength={120}
          placeholder="Votre nom"
          className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground transition-all focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
        />
        {state.fieldErrors?.nom && (
          <p className="mt-1 text-xs text-[#9E2A5B]">{state.fieldErrors.nom}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Adresse e-mail
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          maxLength={254}
          placeholder="votre@email.com"
          className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground transition-all focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
        />
        {state.fieldErrors?.email && (
          <p className="mt-1 text-xs text-[#9E2A5B]">
            {state.fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="objet"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Objet
        </label>
        <input
          type="text"
          id="objet"
          name="objet"
          required
          minLength={2}
          maxLength={200}
          placeholder="Sujet de votre message"
          className="h-11 w-full rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground transition-all focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
        />
        {state.fieldErrors?.objet && (
          <p className="mt-1 text-xs text-[#9E2A5B]">
            {state.fieldErrors.objet}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="Votre message..."
          className="w-full resize-none rounded-xl border border-[#EBD2DD] bg-white px-4 py-3 text-sm leading-relaxed text-foreground transition-all focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 text-xs text-[#9E2A5B]">
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75] disabled:translate-y-0 disabled:opacity-60"
      >
        {isPending ? (
          <>
            <div className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="size-4" strokeWidth={1.75} />
            Envoyer le message
          </>
        )}
      </button>
    </form>
  );
}

export function ContactSection({
  email = null,
  whatsapp = null,
  localisation = null,
  cvUrl = null,
  liensSociaux = [],
}: ContactSectionProps) {
  const [resetKey, setResetKey] = useState(0);

  return (
    <section
      id="contact"
      className="bg-[#F8F5F7] px-5 py-16 sm:px-8 md:py-24 lg:px-12 lg:py-28"
      aria-labelledby="contact-titre"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            07 — Contact
          </p>
          <h2
            id="contact-titre"
            className="font-heading text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl"
          >
            Travaillons ensemble
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            N&apos;hésitez pas à me contacter pour toute opportunité de
            collaboration, projet ou échange autour du numérique.
          </p>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Colonne gauche : coordonnées + réseaux + CV */}
          <div className="w-full space-y-6 lg:w-80 xl:w-96">
            <div className="rounded-2xl border border-[#F2D9E4] bg-white p-5 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
              <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-[#FCE8F0]">
                <Mail className="size-5 text-[#D96C9D]" strokeWidth={1.5} />
              </div>
              <p className="mb-1 text-xs font-semibold tracking-[0.08em] text-[#B83F75] uppercase">
                E-mail
              </p>
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="text-sm font-medium text-foreground transition-colors hover:text-[#B83F75]"
                >
                  {email}
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">
                  À configurer depuis l&apos;Admin
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-[#F2D9E4] bg-white p-5 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
              <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-[#FCE8F0]">
                <MessageCircle
                  className="size-5 text-[#D96C9D]"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mb-1 text-xs font-semibold tracking-[0.08em] text-[#B83F75] uppercase">
                WhatsApp
              </p>
              <p className="text-sm text-foreground">
                {whatsapp ?? "À configurer depuis l'Admin"}
              </p>
            </div>

            <div className="rounded-2xl border border-[#F2D9E4] bg-white p-5 shadow-[0_4px_16px_rgba(48,38,48,0.04)]">
              <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-[#FCE8F0]">
                <MapPin className="size-5 text-[#D96C9D]" strokeWidth={1.5} />
              </div>
              <p className="mb-1 text-xs font-semibold tracking-[0.08em] text-[#B83F75] uppercase">
                Localisation
              </p>
              <p className="text-sm text-foreground">
                {localisation ?? "À configurer depuis l'Admin"}
              </p>
            </div>

            {liensSociaux.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {liensSociaux.map((lien) => (
                  <a
                    key={lien.id}
                    href={lien.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D9E4] bg-white px-4 py-2 text-xs font-semibold text-[#B83F75] transition-colors hover:border-[#D96C9D] hover:bg-[#FCE8F0]"
                  >
                    {lien.label || lien.plateforme}
                    <ExternalLink className="size-3" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            )}

            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75]"
              >
                <Download className="size-4" strokeWidth={1.75} />
                Télécharger mon CV
              </a>
            ) : (
              <div className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#F2D9E4] bg-white text-sm text-muted-foreground">
                <Download className="size-4" strokeWidth={1.5} />
                CV à ajouter depuis l&apos;Admin
              </div>
            )}
          </div>

          {/* Colonne droite : formulaire */}
          <div className="flex-1">
            <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_8px_30px_rgba(48,38,48,0.04)] sm:p-8">
              <h3 className="mb-6 font-heading text-xl font-semibold text-foreground">
                Envoyez-moi un message
              </h3>

              <ContactForm
                key={resetKey}
                onReset={() => setResetKey((k) => k + 1)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
