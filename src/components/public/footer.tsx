import Link from "next/link";
import { Mail, ExternalLink, MessageCircle } from "lucide-react";
import type { LienSocial } from "@/types/database";

const NAV_SECTIONS = [
  { index: "01", label: "À propos", href: "#a-propos" },
  { index: "02", label: "Compétences", href: "#competences" },
  { index: "03", label: "Expériences", href: "#experiences" },
  { index: "04", label: "Projets", href: "#projets" },
  { index: "05", label: "Formations", href: "#formations" },
  { index: "06", label: "Réalisations", href: "#realisations" },
  { index: "07", label: "Contact", href: "#contact" },
];

const CURRENT_YEAR = 2026;

interface FooterProps {
  nom?: string;
  titre?: string;
  email?: string | null;
  whatsapp?: string | null;
  liensSociaux?: LienSocial[];
}

export function Footer({
  nom = "Soukeyna Dabo",
  titre = "Référente Digitale",
  email = null,
  whatsapp = null,
  liensSociaux = [],
}: FooterProps) {
  return (
    <footer className="border-t border-[#F2D9E4] bg-[#FCE8F0]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12">
        {/* Bloc supérieur : identité + retour haut */}
        <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-2xl font-semibold text-foreground">
              {nom}
            </p>
            <p className="mt-1 text-sm font-medium text-[#B83F75]">{titre}</p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D96C9D]/30 bg-white px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#B83F75] uppercase transition-colors hover:border-primary hover:bg-primary hover:text-white"
          >
            ↑ Haut de page
          </a>
        </div>

        {/* Répertoire de navigation — style index avec points de suite */}
        <nav aria-label="Navigation pied de page" className="mb-12">
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
            {NAV_SECTIONS.map(({ index, label, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-baseline gap-3 border-b border-[#F2D9E4] py-3 transition-colors last:border-b-0 hover:text-[#B83F75] sm:last:border-b lg:last:border-b-0"
              >
                <span className="shrink-0 font-mono text-xs font-semibold text-[#B83F75] transition-colors">
                  {index}
                </span>
                <span className="flex-1 border-b border-dashed border-[#EBD2DD] group-hover:border-[#D96C9D]" />
                <span className="shrink-0 text-sm font-medium text-foreground transition-colors group-hover:text-[#B83F75]">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </nav>

        {/* Réseaux sociaux & coordonnées */}
        <div className="mb-10 flex flex-wrap gap-3">
          {liensSociaux.map((lien) => (
            <a
              key={lien.id}
              href={lien.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#F2D9E4] bg-white px-4 py-2 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-[#B83F75]"
            >
              <ExternalLink
                className="size-4 text-[#D96C9D]"
                strokeWidth={1.5}
              />
              {lien.label || lien.plateforme}
            </a>
          ))}

          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[#F2D9E4] bg-white px-4 py-2 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-[#B83F75]"
            >
              <MessageCircle
                className="size-4 text-[#D96C9D]"
                strokeWidth={1.5}
              />
              WhatsApp
            </a>
          )}

          {email && (
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 rounded-full border border-[#F2D9E4] bg-white px-4 py-2 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-[#B83F75]"
            >
              <Mail className="size-4 text-[#D96C9D]" strokeWidth={1.5} />
              {email}
            </a>
          )}
        </div>

        {/* Bas de footer : copyright */}
        <div className="flex flex-col gap-1 border-t border-[#F2D9E4] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {CURRENT_YEAR} {nom}. Tous droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            {titre} · Portfolio professionnel
          </p>
        </div>
      </div>
    </footer>
  );
}
