"use client";

import { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import {
  Mail,
  MailOpen,
  Plus,
  Pencil,
  ExternalLink,
  User,
} from "lucide-react";
import {
  toggleMessageReadAction,
  deleteMessageAction,
  saveLienSocialAction,
  deleteLienSocialAction,
} from "@/actions/messages";
import type { AdminActionState } from "@/actions/profil";
import type { LienSocial, Message } from "@/types/database";
import {
  AdminStatusBanner,
  ConfirmDeleteButton,
} from "@/components/admin/status-banner";

const INITIAL_STATE: AdminActionState = { status: "idle" };

export function MessagesManager({
  messages,
  liens,
}: {
  messages: Message[];
  liens: LienSocial[];
}) {
  const [editingLien, setEditingLien] = useState<LienSocial | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [state, formAction, isPending] = useActionState(
    saveLienSocialAction,
    INITIAL_STATE
  );
  const [isToggling, startToggle] = useTransition();

  const startEdit = (lien: LienSocial) => {
    setEditingLien(lien);
    setFormKey((k) => k + 1);
  };

  return (
    <div className="space-y-10">
      {/* Boîte de réception */}
      <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Messages reçus ({messages.length})
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Consultez les messages envoyés depuis le formulaire public.
            </p>
          </div>
          <Link
            href="/admin/profil"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE8F0] px-4 py-2 text-xs font-semibold text-[#B83F75] hover:bg-[#F9D8E6]"
          >
            <User className="size-3.5" />
            Modifier e-mail / WhatsApp
          </Link>
        </div>

        {messages.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">
            Aucun message reçu pour le moment.
          </p>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  msg.est_lu
                    ? "border-[#F2D9E4] bg-[#F8F5F7]"
                    : "border-[#D96C9D] bg-[#FCE8F0]/50"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-base font-semibold text-foreground">
                        {msg.objet}
                      </h3>
                      {!msg.est_lu && (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          Nouveau
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      De <strong className="text-foreground">{msg.nom}</strong>{" "}
                      ({msg.email}) ·{" "}
                      {new Date(msg.created_at).toLocaleDateString("fr-FR", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.objet)}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                    >
                      <Mail className="size-3.5" /> Répondre
                    </a>
                    <button
                      type="button"
                      disabled={isToggling}
                      onClick={() =>
                        startToggle(() =>
                          toggleMessageReadAction(msg.id, !msg.est_lu)
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-foreground hover:bg-[#FCE8F0]"
                    >
                      <MailOpen className="size-3.5" />
                      {msg.est_lu ? "Marquer non lu" : "Marquer lu"}
                    </button>
                    <ConfirmDeleteButton
                      onConfirm={() => deleteMessageAction(msg.id)}
                    />
                  </div>
                </div>

                <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gestion des réseaux sociaux */}
      <div className="rounded-3xl border border-[#F2D9E4] bg-white p-6 shadow-[0_4px_16px_rgba(48,38,48,0.04)] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Réseaux sociaux ({liens.length})
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Liens affichés dans la section Contact et le pied de page.
            </p>
          </div>
          {editingLien && (
            <button
              type="button"
              onClick={() => {
                setEditingLien(null);
                setFormKey((k) => k + 1);
              }}
              className="cursor-pointer text-xs font-semibold text-[#B83F75] hover:underline"
            >
              + Nouveau lien
            </button>
          )}
        </div>

        <form key={formKey} action={formAction} className="mb-8 space-y-4">
          <AdminStatusBanner state={state} />

          {editingLien && (
            <input type="hidden" name="id" value={editingLien.id} />
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <input
              name="plateforme"
              type="text"
              required
              defaultValue={editingLien?.plateforme ?? ""}
              placeholder="Plateforme (LinkedIn...)"
              className="h-11 rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
            <input
              name="label"
              type="text"
              required
              defaultValue={editingLien?.label ?? ""}
              placeholder="Libellé affiché"
              className="h-11 rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30"
            />
            <input
              name="url"
              type="url"
              required
              defaultValue={editingLien?.url ?? ""}
              placeholder="https://..."
              className="h-11 rounded-xl border border-[#EBD2DD] bg-white px-4 text-sm text-foreground focus:border-[#B83F75] focus:outline-none focus:ring-2 focus:ring-[#D96C9D]/30 sm:col-span-2"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                Ordre :
                <input
                  name="ordre"
                  type="number"
                  min={0}
                  defaultValue={editingLien?.ordre ?? liens.length}
                  className="h-9 w-20 rounded-xl border border-[#EBD2DD] px-3 text-sm text-foreground"
                />
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  name="est_publie"
                  defaultChecked={editingLien ? editingLien.est_publie : true}
                  className="size-4 accent-[#D96C9D]"
                />
                Publié
              </label>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-white hover:bg-[#B83F75] disabled:opacity-60"
            >
              <Plus className="size-3.5" />
              {isPending
                ? "Enregistrement..."
                : editingLien
                  ? "Mettre à jour"
                  : "Ajouter le lien"}
            </button>
          </div>
        </form>

        {liens.length > 0 && (
          <div className="space-y-3">
            {liens.map((lien) => (
              <div
                key={lien.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F2D9E4] bg-[#F8F5F7] p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {lien.label}{" "}
                    <span className="text-xs font-normal text-[#B83F75]">
                      ({lien.plateforme})
                    </span>
                  </p>
                  <a
                    href={lien.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-[#B83F75]"
                  >
                    {lien.url}
                    <ExternalLink className="size-3" />
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(lien)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#B83F75] hover:bg-[#FCE8F0]"
                  >
                    <Pencil className="size-3.5" /> Modifier
                  </button>
                  <ConfirmDeleteButton
                    onConfirm={() => deleteLienSocialAction(lien.id)}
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
