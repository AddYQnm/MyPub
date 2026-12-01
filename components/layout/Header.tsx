"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Navigation from "./Navigation";

const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "La carte", href: "/carte" },
  { label: "Événements", href: "/evenements" },
  { label: "Réserver", href: "/reservations" },
];

function CtaLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#f3ecdf]/90 transition-colors duration-300 group-hover:text-[#c9a56b]">
        {children}
      </span>
      <span
        aria-hidden
        className="grid h-6 w-6 place-items-center bg-[#c9a56b] text-[11px] text-[#211b13] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-[#f0e8da]"
      >
        ↗
      </span>
    </>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Fond du header après un peu de scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloque le scroll + Échap pour fermer
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Repasse en desktop => ferme le menu
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`
          fixed inset-x-0 top-0 z-[60]
          flex h-16 items-center justify-between
          border-b px-5 text-[#f3ecdf]
          pt-[env(safe-area-inset-top)]
          transition-all duration-300
          sm:px-8 lg:h-[72px] lg:px-12 xl:px-16
          ${
            scrolled || open
              ? "border-[#f3ecdf]/10 bg-[#211b13]/90 backdrop-blur-md"
              : "border-[#f3ecdf]/10 bg-transparent"
          }
        `}
      >
        {/* LOGO */}
        <Link
          href="/"
          onClick={close}
          aria-label="MY PUB - Accueil"
          className="relative flex h-9 w-24 shrink-0 items-center transition-opacity duration-300 hover:opacity-80"
        >
          <Image
            src="/images/logo.png"
            alt="MY PUB"
            fill
            priority
            className="object-contain object-left"
          />
        </Link>

        {/* NAVIGATION DESKTOP */}
        <div className="hidden md:flex">
          <Navigation />
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-4 sm:gap-5">
          <Link href="/carte" className="group hidden items-center gap-2 md:flex">
            <CtaLabel>Menu</CtaLabel>
          </Link>

          <Link
            href="/reservations"
            onClick={close}
            className="group flex items-center gap-2"
          >
            <CtaLabel>Réserver</CtaLabel>
          </Link>

          {/* BURGER */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative -mr-2 grid h-11 w-11 place-items-center md:hidden"
          >
            <span className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 h-px w-full bg-[#f3ecdf] transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full bg-[#f3ecdf] transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-[#f3ecdf] transition-all duration-300 ${
                  open ? "top-1/2 -rotate-45" : "top-full"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* MENU MOBILE */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        className={`
          fixed inset-0 z-50 flex flex-col
          bg-[#211b13] text-[#f3ecdf]
          px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24
          transition-all duration-300 md:hidden
          ${open ? "visible opacity-100" : "invisible opacity-0"}
        `}
      >
        <nav className="flex flex-1 flex-col justify-center gap-1">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              className={`
                border-b border-[#f3ecdf]/10 py-4
                font-serif text-3xl tracking-tight
                transition-all duration-500
                active:text-[#c9a56b]
                ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}
              `}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/carte"
          onClick={close}
          className="mt-6 flex h-12 items-center justify-center gap-2 bg-[#c9a56b] text-[11px] font-medium uppercase tracking-[0.18em] text-[#211b13] active:bg-[#f0e8da]"
        >
          Voir la carte ↗
        </Link>
      </div>
    </>
  );
}