"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, AlertCircle, Trash2 } from "lucide-react";
import type { AdminActionState } from "@/actions/profil";

export function AdminStatusBanner({ state }: { state: AdminActionState }) {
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

export function ConfirmDeleteButton({
  onConfirm,
  label = "Supprimer",
}: {
  onConfirm: () => Promise<void>;
  label?: string;
}) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#F2D9E4] bg-white px-3 py-1.5 text-xs font-medium text-[#9E2A5B] transition-colors hover:bg-[#FDF2F6]"
      >
        <Trash2 className="size-3.5" strokeWidth={1.75} />
        {label}
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="cursor-pointer rounded-full border border-[#EBD2DD] bg-white px-2.5 py-1 text-xs text-foreground"
      >
        Annuler
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            await onConfirm();
            setConfirming(false);
          })
        }
        className="cursor-pointer rounded-full bg-[#9E2A5B] px-3 py-1 text-xs font-semibold text-white disabled:opacity-60"
      >
        {isPending ? "..." : "Confirmer"}
      </button>
    </div>
  );
}
