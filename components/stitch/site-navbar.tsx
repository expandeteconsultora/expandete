/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { StitchPageId } from "./stitch-behaviors";

type NavKey = "descubre" | "servicios" | "club" | "gimnasio" | "recursos";

const ACTIVE_NAV_BY_PAGE: Record<StitchPageId, NavKey> = {
  inicio: "descubre",
  "agenda-rentable": "servicios",
  "capacitaciones-afina": "servicios",
  "gestion-empresarial-crea": "servicios",
  "impulso-comercial": "servicios",
  "sitios-web": "servicios",
  "tiendas-en-linea": "servicios",
  "gimnasio-empresarial": "gimnasio",
  "recursos-gratis": "recursos",
};

interface NavItem {
  key: NavKey;
  label: string;
  href: string;
  isHashOnly?: boolean;
}

function getNavItems(page: StitchPageId): NavItem[] {
  const isHome = page === "inicio";
  return [
    {
      key: "descubre",
      label: "DESCUBRE",
      href: isHome ? "#portada" : "/#portada",
      isHashOnly: isHome,
    },
    {
      key: "servicios",
      label: "SERVICIOS",
      href: isHome ? "#servicios" : "/#servicios",
      isHashOnly: isHome,
    },
    {
      key: "club",
      label: "CLUB EXPÁNDETE MÁS",
      href: isHome ? "#club" : "/#club",
      isHashOnly: isHome,
    },
    {
      key: "gimnasio",
      label: "EL GIMNASIO EMPRESARIAL",
      href: isHome
        ? "#gimnasio"
        : page === "gimnasio-empresarial"
          ? "#top"
          : "/gimnasio-empresarial",
      isHashOnly: isHome || page === "gimnasio-empresarial",
    },
    {
      key: "recursos",
      label: "RECURSOS DIGITALES",
      href: isHome
        ? "#recursos"
        : page === "recursos-gratis"
          ? "#top"
          : "/recursos-gratis",
      isHashOnly: isHome || page === "recursos-gratis",
    },
  ];
}

export function SiteNavbar({ page }: { page: StitchPageId }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeKey = ACTIVE_NAV_BY_PAGE[page];
  const items = getNavItems(page);
  const isHome = page === "inicio";

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between gap-6">
        {isHome ? (
          <a
            href="#portada"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164A87] rounded"
          >
            <img
              src="/brand/logo-expandete.png"
              alt="Expándete Más"
              width={1024}
              height={159}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </a>
        ) : (
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164A87] rounded"
          >
            <img
              src="/brand/logo-expandete.png"
              alt="Expándete Más"
              width={1024}
              height={159}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>
        )}

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {items.map((item) => {
            const isActive = item.key === activeKey;
            const className = isActive
              ? "font-label text-label-sm tracking-wider text-[#164A87] font-semibold border-b-2 border-[#42AA34] pb-1 whitespace-nowrap"
              : "font-label text-label-sm tracking-wider text-light-on-surface hover:text-[#164A87] transition-colors duration-state-change whitespace-nowrap pb-1";

            return item.isHashOnly ? (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={className}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={className}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          id="mobile-menu-btn"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant text-[#164A87] hover:bg-light-surface-container-low transition-colors duration-state-change"
        >
          {mobileOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Menú móvil"
        className={`${mobileOpen ? "" : "hidden "}lg:hidden bg-light-surface border-t border-light-outline-variant px-6 py-4`}
      >
        <div className="flex flex-col gap-3">
          {items.map((item, idx) => {
            const isActive = item.key === activeKey;
            const isLast = idx === items.length - 1;
            const divider = isLast ? "" : " border-b border-light-outline-variant/60";
            const className = isActive
              ? `mobile-nav-link font-label text-label-sm tracking-wider text-[#164A87] font-semibold py-2${divider}`
              : `mobile-nav-link font-label text-label-sm tracking-wider text-light-on-surface hover:text-[#164A87] py-2${divider}`;

            return item.isHashOnly ? (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={className}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={className}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
