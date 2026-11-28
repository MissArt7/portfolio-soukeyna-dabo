"use server";

import { contactSchema } from "@/lib/validators";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/queries/public";

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"nom" | "email" | "objet" | "message", string>>;
}

export async function sendContactMessage(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const raw = {
    nom: String(formData.get("nom") ?? ""),
    email: String(formData.get("email") ?? ""),
    objet: String(formData.get("objet") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  // Protection anti-spam silencieuse : si le honeypot est rempli, on simule un succès
  if (raw.website.trim().length > 0) {
    return {
      status: "success",
      message: "Merci pour votre message. Je vous répondrai dans les meilleurs délais.",
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Veuillez vérifier les champs du formulaire.",
      fieldErrors: {
        nom: flat.nom?.[0],
        email: flat.email?.[0],
        objet: flat.objet?.[0],
        message: flat.message?.[0],
      },
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message:
        "Le service de messagerie n'est pas encore configuré (variables Supabase manquantes).",
    };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("messages").insert({
      nom: parsed.data.nom,
      email: parsed.data.email,
      objet: parsed.data.objet,
      message: parsed.data.message,
      est_lu: false,
    });

    if (error) {
      return {
        status: "error",
        message:
          "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer.",
      };
    }

    return {
      status: "success",
      message:
        "Merci pour votre message. Je vous répondrai dans les meilleurs délais.",
    };
  } catch {
    return {
      status: "error",
      message:
        "Impossible de joindre le serveur pour le moment. Veuillez réessayer.",
    };
  }
}
