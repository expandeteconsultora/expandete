"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/navigation";
import { Brand } from "@/components/ui/brand";
import { CloseIcon } from "@/components/ui/icons";

const homeNavigation = [
  { label: "Descubre", href: "#portada" },
  { label: "Servicios", href: "#servicios" },
  { label: "Club Expándete Más", href: "#club" },
  { label: "El Gimnasio Empresarial", href: "#gimnasio" },
  { label: "Recursos digitales", href: "#recursos" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const items = isHome ? homeNavigation : navigation;
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dropdownButton = useRef<HTMLButtonElement>(null);

  const closeMenus = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    if (!isOpen && openDropdown === null) return;

    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (openDropdown !== null) {
        setOpenDropdown(null);
        dropdownButton.current?.focus();
      } else {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setIsOpen(false);
        setOpenDropdown(null);
      }
    };
    const desktop = window.matchMedia(isHome ? "(min-width: 1024px)" : "(min-width: 768px)");
    const onResize = () => {
      setIsOpen(false);
      setOpenDropdown(null);
    };

    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", closeOutside);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", closeOutside);
      desktop.removeEventListener("change", onResize);
    };
  }, [isOpen, openDropdown, isHome]);

  return (
    <header ref={header} className={isHome ? "sticky top-0 z-50 w-full border-b border-[#DFE2EE] bg-white/95 text-[#134387] backdrop-blur-sm" : "absolute inset-x-0 top-0 z-30 text-white"}>
      <div className={`page-container relative flex min-h-20 items-center justify-between gap-8 ${isHome ? "lg:min-h-20" : "md:min-h-[clamp(80px,7.8vw,112px)]"}`}>
        <Link href="/#portada" aria-label="Expándete Más, inicio" onClick={closeMenus}><Brand className={`text-[34px] md:text-[clamp(28px,2.9vw,42px)] ${isHome ? "!text-[#134387]" : ""}`} /></Link>
        <button ref={menuButton} type="button" className={`flex size-11 items-center justify-center rounded-lg border ${isHome ? "lg:hidden border-[#D8E2FF] text-[#134387] hover:bg-[#EDF0FF]" : "md:hidden border-white/25 bg-navy/50 text-white"}`} aria-label={isOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={isOpen} aria-controls="menu-principal" onClick={() => { setIsOpen(!isOpen); setOpenDropdown(null); }}>
          {isOpen ? <CloseIcon /> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>}
        </button>
        <nav id="menu-principal" aria-label="Navegación principal" className={(isOpen ? "flex " : "hidden ") + (isHome ? "absolute inset-x-0 top-[calc(100%-1px)] flex-col gap-1 border border-[#DFE2EE] bg-white p-4 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:ml-auto" : "absolute inset-x-0 top-[calc(100%-4px)] flex-col gap-2 rounded-2xl border border-white/15 bg-navy p-5 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-5 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:ml-auto lg:gap-8")}>
          {items.map((item, index) => "children" in item ? (
            <div
              key={item.label}
              className="relative"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && window.matchMedia("(min-width: 768px) and (hover: hover)").matches) {
                  dropdownButton.current = event.currentTarget.querySelector("button");
                  setOpenDropdown(item.label);
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement) && window.matchMedia("(min-width: 768px) and (hover: hover)").matches) {
                  setOpenDropdown(null);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
              }}
            >
              <button
                type="button"
                className={`nav-link flex w-fit items-center gap-2 whitespace-nowrap ${isHome ? "!text-[#1A1B20] hover:!text-[#134387]" : ""}`}
                aria-expanded={openDropdown === item.label}
                aria-controls={`menu-${item.label.toLowerCase().replaceAll(" ", "-")}`}
                onFocus={(event) => { dropdownButton.current = event.currentTarget; }}
                onClick={(event) => { dropdownButton.current = event.currentTarget; setOpenDropdown(openDropdown === item.label ? null : item.label); }}
              >
                {item.label}
                <svg className={"size-3 transition-transform " + (openDropdown === item.label ? "rotate-180" : "")} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m3 4.5 3 3 3-3" />
                </svg>
              </button>
              <div id={`menu-${item.label.toLowerCase().replaceAll(" ", "-")}`} hidden={openDropdown !== item.label} className="pt-1 md:absolute md:right-0 md:top-full md:w-72">
                <div className="rounded-xl border border-white/15 bg-navy p-2 shadow-xl">
                  {item.children.map((course) => (
                    <Link
                      key={course.href}
                      href={course.href}
                      className="block rounded-lg px-3 py-3 text-sm font-semibold leading-6 text-white transition-colors hover:bg-white/10 hover:text-green-300 focus-visible:bg-white/10"
                      aria-current={course.href === pathname ? "page" : undefined}
                      onClick={closeMenus}
                    >
                      {course.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link key={item.label} href={item.href} className={`nav-link w-fit whitespace-nowrap ${isHome ? "!text-[#1A1B20] hover:!text-[#134387]" : ""}`} aria-current={(index === 0 && pathname === "/") || item.href === pathname ? "page" : undefined} onClick={closeMenus}>{item.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
