"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Menu, ArrowUpRight } from "lucide-react";
import { cn } from "cn";

const NAV_LINKS = [
  { label: "À propos", href: "#a-propos" },
  { label: "Compétences", href: "#competences" },
  { label: "Expériences", href: "#experiences" },
  { label: "Projets", href: "#projets" },
  { label: "Formations", href: "#formations" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Verrouille le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-[0_1px_0_#F2D9E4]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo / Nom */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-heading text-lg font-semibold text-foreground transition-opacity hover:opacity-80"
            onClick={() => setMenuOpen(false)}
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
              SD
            </span>
            <span className="hidden sm:inline">Soukeyna Dabo</span>
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
            {NAV_LINKS.slice(0, 5).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(217,108,157,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B83F75] hover:shadow-[0_6px_18px_rgba(184,63,117,0.26)]"
            >
              Me contacter
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </Link>
          </nav>

          {/* Bouton hamburger mobile */}
          <button
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-10 items-center justify-center rounded-xl border border-border bg-white text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {menuOpen ? (
              <X className="size-5" strokeWidth={1.75} />
            ) : (
              <Menu className="size-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-white transition-all duration-300 ease-out lg:hidden",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Halo décoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FCE8F0] opacity-70 blur-3xl"
        />

        <div className="flex flex-1 flex-col justify-center px-8 py-24">
          <p className="mb-8 text-xs font-semibold tracking-[0.14em] text-[#B83F75] uppercase">
            Navigation
          </p>
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV_LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between rounded-xl px-4 py-3.5 font-heading text-2xl font-semibold text-foreground transition-colors hover:bg-secondary hover:text-[#B83F75]"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span>{link.label}</span>
                <span className="text-xs font-medium text-muted-foreground group-hover:text-[#B83F75]">
                  0{i + 1}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Pied du menu mobile */}
        <div className="border-t border-border px-8 py-6">
          <p className="text-sm text-muted-foreground">
            Soukeyna Dabo — Référente Digitale
          </p>
        </div>
      </div>

      {/* Spacer pour compenser le header fixe */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
