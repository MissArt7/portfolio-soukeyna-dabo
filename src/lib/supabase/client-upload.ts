"use client";

import { createClient } from "@/lib/supabase/client";

const IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const PDF_MIME_TYPES = new Set(["application/pdf"]);
const DOCUMENT_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 Mo
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 Mo

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

/**
 * Téléverse directement un fichier depuis le navigateur vers Supabase Storage
 * (contourne la limite 413 de Vercel Serverless tout en restant protégé par RLS is_admin()).
 */
export async function uploadAdminFileFromBrowser(
  file: File,
  options: {
    bucket: "portfolio-media" | "portfolio-documents";
    folder: string;
    kind: "image" | "pdf" | "document";
  }
): Promise<{ url?: string; error?: string }> {
  if (!file || file.size === 0) {
    return { error: "Veuillez sélectionner un fichier valide." };
  }

  const allowedTypes =
    options.kind === "image"
      ? IMAGE_MIME_TYPES
      : options.kind === "pdf"
        ? PDF_MIME_TYPES
        : DOCUMENT_MIME_TYPES;
  const maxBytes = options.kind === "image" ? MAX_IMAGE_BYTES : MAX_PDF_BYTES;

  if (!allowedTypes.has(file.type)) {
    return {
      error:
        options.kind === "image"
          ? "Format non autorisé. Formats acceptés : JPG, PNG ou WebP."
          : options.kind === "pdf"
            ? "Format non autorisé. Seul le format PDF est accepté pour le CV."
            : "Format non autorisé. Formats acceptés : PDF, JPG, PNG ou WebP.",
    };
  }

  if (file.size > maxBytes) {
    return {
      error:
        options.kind === "image"
          ? "L'image dépasse la taille maximale autorisée (5 Mo)."
          : "Le fichier dépasse la taille maximale autorisée (10 Mo).",
    };
  }

  const ext = MIME_TO_EXT[file.type];
  const safeBaseName = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);

  const filePath = `${options.folder}/${safeBaseName || "fichier"}-${Date.now()}.${ext}`;
  const supabase = createClient();

  const { error: uploadError } = await supabase.storage
    .from(options.bucket)
    .upload(filePath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return {
      error: `Échec du téléversement : ${uploadError.message}`,
    };
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(options.bucket).getPublicUrl(filePath);

  return { url: publicUrl };
}
