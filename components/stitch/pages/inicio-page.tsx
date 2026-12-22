/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function InicioPage() {
  return (
    <StitchPageShell page="inicio">
<div className="min-h-screen flex flex-col">
    {/* HEADER */}
    
    <main className="flex-1 flex flex-col">
      {/* 1. PORTADA PRINCIPAL (BLANCO) */}
      <section id="portada" className="w-full bg-[#FFFFFF] text-light-on-surface py-12 md:py-16 lg:py-20 overflow-hidden border-b border-light-outline-variant">
        <div className="max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          <div className="lg:col-span-5 relative z-10 flex flex-col items-center text-center">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-[#164A87] tracking-tight w-full text-center">
              Generamos <span className="text-[#2D7E21]">crecimiento</span> empresarial.
            </h1>
            <p className="mt-6 font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-2xl mx-auto">
              Te acompañamos en cada etapa del crecimiento de tu empresa con nuestros servicios de:
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-xl mx-auto text-left" aria-label="Áreas de solución">
              {/* Marketing */}
              <a href="#servicios-marketing" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-[#164A87] border border-[#164A87] text-white font-label text-base font-semibold hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-white/15 flex items-center justify-center text-[#6CD45B] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 11l18-5v12L3 14v-3z"></path>
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                  </svg>
                </span>
                <span>Marketing</span>
              </a>
              {/* Gestión empresarial */}
              <a href="#servicios-gestion" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-[#164A87] border border-[#164A87] text-white font-label text-base font-semibold hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-white/15 flex items-center justify-center text-[#6CD45B] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="2" width="6" height="5" rx="1"></rect>
                    <rect x="2" y="17" width="6" height="5" rx="1"></rect>
                    <rect x="16" y="17" width="6" height="5" rx="1"></rect>
                    <path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"></path>
                  </svg>
                </span>
                <span>Gestión empresarial</span>
              </a>
              {/* Tecnología */}
              <a href="#servicios-tecnologia" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-[#164A87] border border-[#164A87] text-white font-label text-base font-semibold hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-white/15 flex items-center justify-center text-[#6CD45B] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                    <rect x="9" y="9" width="6" height="6"></rect>
                    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>
                  </svg>
                </span>
                <span>Tecnología</span>
              </a>
              {/* Capacitación (debajo de Gestión empresarial) */}
              <a href="#servicios-capacitacion" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-[#164A87] border border-[#164A87] text-white font-label text-base font-semibold hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-white/15 flex items-center justify-center text-[#6CD45B] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                  </svg>
                </span>
                <span>Capacitación</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <img src="/stitch-v2/uploads/slide-home-1-descubre-b52ee8.webp" alt="Servicios de Expándete Más: Marketing, Capacitación y Gestión Empresarial" className="block w-full max-w-none h-auto object-contain" fetchPriority="high" />
          </div>
        </div>
      </section>
      {/* 2. NUESTROS SERVICIOS */}
      <div id="servicios">
        {/* BLOQUE 1: MARKETING DIGITAL (AZUL) */}
        <section id="servicios-marketing" className="w-full bg-[#164A87] text-white py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white">
                Cada empresa tiene sus desafíos
              </h2>
              <h3 className="mt-4 font-headline text-headline-md md:text-headline-lg-mobile text-white">
                Para aumentar tus ventas, esto hacemos con Marketing Digital
              </h3>
            </div>
            {/* Lista informativa de capacidades (sin apariencia de botón) */}
            <div className="mb-10 border-y border-white/20 py-6">
              <p className="text-center font-label text-sm md:text-base uppercase tracking-widest text-[#6CD45B] font-semibold mb-6">
                CONECTAMOS ESTRATEGIA, CREATIVIDAD Y TECNOLOGÍA
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
                {/* 1. Producción audiovisual */}
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#6CD45B] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="6" width="14" height="12" rx="2"></rect>
                    <polygon points="16 10 22 7 22 17 16 14 16 10"></polygon>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-white">
                    Producción audiovisual
                  </h5>
                  <p className="mt-1 font-body text-sm text-white/80">
                    Videos y fotografías.
                  </p>
                </div>
                {/* 2. Diseño publicitario */}
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#6CD45B] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                    <line x1="3" y1="9" x2="21" y2="9"></line>
                    <line x1="9" y1="21" x2="9" y2="9"></line>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-white">
                    Diseño publicitario
                  </h5>
                  <p className="mt-1 font-body text-sm text-white/80">
                    Piezas publicitarias.
                  </p>
                </div>
                {/* 3. Campañas digitales */}
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#6CD45B] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="3 17 9 11 13 15 21 7"></polyline>
                    <polyline points="15 7 21 7 21 13"></polyline>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-white">
                    Campañas digitales
                  </h5>
                  <p className="mt-1 font-body text-sm text-white/80">
                    Publicidad digital.
                  </p>
                </div>
                {/* 4. Automatizaciones de WhatsApp */}
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#6CD45B] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-white">
                    Automatizaciones de WhatsApp
                  </h5>
                  <p className="mt-1 font-body text-sm text-white/80">
                    Atención y venta.
                  </p>
                </div>
                {/* 5. Páginas web de captación */}
                <div className="flex flex-col items-center text-center px-4 sm:col-span-2 lg:col-span-1">
                  <svg className="w-6 h-6 text-[#6CD45B] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <line x1="3" y1="9" x2="21" y2="9"></line>
                    <polyline points="9 14 11 16 15 12"></polyline>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-white">
                    Páginas web de captación
                  </h5>
                  <p className="mt-1 font-body text-sm text-white/80">
                    Conversión y citas.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-center font-headline text-base md:text-lg font-semibold tracking-wide text-white max-w-3xl mx-auto mb-7">
              ELIGE EL SERVICIO DE MARKETING DIGITAL QUE MEJOR SE ADAPTA A TU EMPRESA.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. AGENDA RENTABLE */}
              <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#42AA34]/60 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch-v2/uploads/agenda-rentable-2309d0.webp" alt="AGENDA RENTABLE — Agenda y calendario de citas confirmadas" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline text-headline-md text-[#164A87]">
                      AGENDA RENTABLE
                    </h4>
                    <p className="mt-3 font-body text-body-md text-light-on-surface-variant">
                      Para empresas que buscan integrar sus redes sociales con un sitio web para potenciar sus oportunidades de agendamiento y ventas.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href="/agenda-rentable" className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#164A87] text-white font-semibold font-label text-label-sm tracking-wider hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                      CONOCER SERVICIO
                    </Link>
                  </div>
                </div>
              </article>
              {/* 2. IMPULSO COMERCIAL */}
              <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#42AA34]/60 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch-v2/uploads/impulso-comercial-0b0030.webp" alt="IMPULSO COMERCIAL — Atención comercial y gestión de pedidos" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline text-headline-md text-[#164A87]">
                      IMPULSO COMERCIAL
                    </h4>
                    <p className="mt-3 font-body text-body-md text-light-on-surface-variant">
                      Para empresas que buscan atraer clientes mediante campañas publicitarias en redes sociales, sin necesidad de contar con un sitio web o tienda en línea.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href="/impulso-comercial" className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#164A87] text-white font-semibold font-label text-label-sm tracking-wider hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                      CONOCER SERVICIO
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* BLOQUE 2: SITIOS WEB Y TIENDAS EN LÍNEA (BLANCO) */}
        <section id="servicios-web" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h3 className="font-headline text-headline-md md:text-headline-lg-mobile text-[#164A87]">
                Tus redes sociales fueron el comienzo. ¡Multiplica tus oportunidades de venta!
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Diseño y desarrollo de sitios web */}
              <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#164A87]/40 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch-v2/uploads/pagina-web-11b62a.webp" alt="Diseño y desarrollo de sitios web — Sitio web de citas médicas para empresa de salud" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline text-headline-md text-[#164A87]">
                      Diseño y desarrollo de sitios web
                    </h4>
                    <p className="mt-3 font-body text-body-md text-light-on-surface-variant">
                      Creamos sitios web profesionales para comunicar el valor de tu empresa, fortalecer tu presencia digital y generar oportunidades comerciales.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href="/sitios-web" className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#164A87] text-white font-semibold font-label text-label-sm tracking-wider hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                      CONOCER SERVICIO
                    </Link>
                  </div>
                </div>
              </article>
              {/* Diseño y desarrollo de tiendas en línea */}
              <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#164A87]/40 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch-v2/uploads/web-de-tienda-en-linea-228d82.webp" alt="Diseño y desarrollo de tiendas en línea — Tienda virtual de empresa de productos" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline text-headline-md text-[#164A87]">
                      Diseño y desarrollo de tiendas en línea
                    </h4>
                    <p className="mt-3 font-body text-body-md text-light-on-surface-variant">
                      Creamos tiendas de comercio electrónico para presentar tus productos, gestionar pedidos y facilitar las compras online.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link href="/tiendas-en-linea" className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-[#164A87] text-white font-semibold font-label text-label-sm tracking-wider hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                      CONOCER SERVICIO
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* BLOQUE 3: GESTIÓN EMPRESARIAL — CREA (AZUL) */}
        <section id="servicios-gestion" className="w-full bg-[#164A87] text-white py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1280px] xl:max-w-[1400px] mx-auto px-6">
            {/* Encabezado */}
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white">
                ¿Tu empresa crece, pero cada vez tienes más problemas para gestionarla?
              </h3>
              <p className="mt-3 font-body text-body-md md:text-body-lg text-white/85">
                Mejoramos integralmente la gestión de tu empresa mediante cinco sistemas que trabajan de manera coordinada.
              </p>
            </div>
            {/* Cinco sistemas de CREA (carrusel automático continuo) */}
            <div id="crea-carousel" className="crea-marquee-viewport relative overflow-hidden py-4">
              <div className="crea-marquee-track">
                {/* Set principal */}
                <div className="flex items-stretch gap-8 md:gap-10 pr-8 md:pr-10">
                  {/* 1. Dirección Empresarial */}
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/diresci-n-empresarial-47033a.webp" alt="Dirección Empresarial — Estrategia, planificación, objetivos y liderazgo" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      DIRECCIÓN EMPRESARIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Estrategia, planificación, objetivos y liderazgo.
                    </p>
                  </div>
                  {/* 2. Gestión Financiera */}
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/gesti-n-finaciera-acce42.webp" alt="Gestión Financiera — Control financiero, costos, presupuestos y rentabilidad" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN FINANCIERA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Control financiero, costos, presupuestos y rentabilidad.
                    </p>
                  </div>
                  {/* 3. Gestión Comercial */}
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/gesti-n-comercial-55dc7b.webp" alt="Gestión Comercial — Marketing, comunicación, publicidad, ventas y fidelización" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN COMERCIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Marketing, comunicación, publicidad, ventas y fidelización.
                    </p>
                  </div>
                  {/* 4. Gestión Operativa */}
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/gesti-n-operativa-2df99e.webp" alt="Gestión Operativa — Procesos, funciones, responsabilidades y productividad" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN OPERATIVA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Procesos, funciones, responsabilidades y productividad.
                    </p>
                  </div>
                  {/* 5. Tecnología e Inteligencia Artificial */}
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/videos-con-ia-png_9025052d-f955bc.webp" alt="Tecnología e Inteligencia Artificial — Herramientas digitales, automatización e inteligencia artificial" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      TECNOLOGÍA E INTELIGENCIA ARTIFICIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Herramientas digitales, automatización e inteligencia artificial aplicada a la gestión.
                    </p>
                  </div>
                </div>
                {/* Set duplicado para bucle continuo */}
                <div className="flex items-stretch gap-8 md:gap-10 pr-8 md:pr-10" aria-hidden="true">
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/diresci-n-empresarial-47033a.webp" alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      DIRECCIÓN EMPRESARIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Estrategia, planificación, objetivos y liderazgo.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/gesti-n-finaciera-acce42.webp" alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN FINANCIERA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Control financiero, costos, presupuestos y rentabilidad.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/gesti-n-comercial-55dc7b.webp" alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN COMERCIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Marketing, comunicación, publicidad, ventas y fidelización.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/gesti-n-operativa-2df99e.webp" alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN OPERATIVA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Procesos, funciones, responsabilidades y productividad.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-white p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch-v2/uploads/videos-con-ia-png_9025052d-f955bc.webp" alt="" className="w-full h-full object-cover object-top" loading="lazy" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      TECNOLOGÍA E INTELIGENCIA ARTIFICIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Herramientas digitales, automatización e inteligencia artificial aplicada a la gestión.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Cierre de la sección: Tarjeta blanca de acción con botón azul */}
            <div className="mt-10 flex justify-center">
              <div className="w-full max-w-3xl rounded-2xl bg-white text-light-on-surface px-6 py-6 md:px-8 md:py-7 shadow-xl flex flex-col items-center text-center gap-4">
                <p className="font-body text-base md:text-lg font-medium text-[#0B2C5C] max-w-xl">
                  Ordena y escala tu empresa con el sistema integral CREA.
                </p>
                <Link href="/crea" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#164A87] text-white font-bold font-label text-label-lg tracking-wide hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                  CONOCER CREA
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* BLOQUE 4: CAPACITACIÓN DE EQUIPOS — AFINA (BLANCO, COMPOSICIÓN EDITORIAL 2 COLUMNAS) */}
        <section id="servicios-capacitacion" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Columna izquierda: Contenido editorial */}
              <div className="lg:col-span-6 flex flex-col items-start">
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#164A87]">
                  ¿Tus colaboradores necesitan más habilidades para asumir nuevos retos?
                </h3>
                <p className="mt-4 font-body text-body-md md:text-body-lg text-light-on-surface-variant leading-relaxed">Capacitaciones prácticas orientadas a mejorar su desempeño.
                </p>
                <div className="mt-8">
                  <Link href="/afina" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-[#164A87] text-white font-bold font-label text-label-lg tracking-wide hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                    CONOCER AFINA
                  </Link>
                </div>
              </div>
              {/* Columna derecha: Fotografía amplia de capacitación presencial */}
              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-2xl">
                  <img src="/stitch-v2/uploads/capacitacion-11-3bc359.webp" alt="AFINA — Instructor guiando una sesión práctica de capacitación empresarial con colaboradores" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* BLOQUE 5: SOLUCIONES TECNOLÓGICAS (AZUL) */}
        <section id="servicios-tecnologia" className="w-full bg-[#164A87] text-white py-16 md:py-24 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            {/* Titular principal con jerarquía editorial */}
            <div className="max-w-3xl mb-10 md:mb-12">
              <h3 className="font-headline text-2xl sm:text-3xl lg:text-4xl text-white leading-tight tracking-tight">
                ¿Sientes que la tecnología de tu empresa ya no responde a sus necesidades?
              </h3>
            </div>
            {/* Composición asimétrica de dos columnas sin tarjeta dentro de tarjeta */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Columna izquierda (protagonismo visual): Fotografía editorial */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#0B2C5C]">
                  <img src="/stitch-v2/uploads/tecnologia-1-10235b.webp" alt="Soluciones Tecnológicas — Consultoría y análisis de procesos empresariales con herramientas digitales" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                </div>
              </div>
              {/* Columna derecha: Bloque editorial en blanco para contraste */}
              <div className="lg:col-span-5 lg:self-center bg-white text-light-on-surface rounded-2xl p-8 md:p-10 border border-light-outline-variant shadow-md">
                <h4 className="font-headline text-2xl md:text-3xl text-[#164A87] leading-snug">
                  Soluciones Tecnológicas
                </h4>
                <p className="mt-4 font-body text-lg md:text-[19px] text-light-on-surface-variant leading-relaxed max-w-prose">
                  Implementamos herramientas digitales y soluciones tecnológicas adaptadas a tu operación para simplificar procesos, organizar información y facilitar la toma de decisiones.
                </p>
                <div className="mt-8">
                  <a href="#contacto-footer" className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#164A87] text-white font-semibold font-label text-label-lg tracking-wider hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-md">
                    CONOCER SERVICIO
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* 3. CLUB EXPÁNDETE MÁS (BLANCO) */}
      <section id="club" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#164A87] tracking-tight">
              Emprendedor, potencia tus habilidades.
            </h2>
            <p className="mt-4 font-headline text-xl md:text-2xl font-bold text-[#2D7E21]">
              Te presentamos el Club Expándete Más.
            </p>
            <p className="mt-3 font-body text-base md:text-lg font-medium text-light-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              Un espacio de aprendizaje y desarrollo para fortalecer tus habilidades en marketing estratégico, videos con inteligencia artificial y publicidad digital.
            </p>
          </div>
          {/* 3 vertical rectangular cards aligned horizontally on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 max-w-5xl mx-auto items-stretch">
            <article className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-5 shadow-md flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                <img src="/stitch-v2/uploads/marketing-estrategico-f4e1ef.webp" alt="Marketing Estratégico — Psicología del consumidor, sesgos cognitivos y posicionamiento" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="flex-1 flex items-center justify-center pt-5 pb-1 px-2">
                <h3 className="font-headline text-base md:text-lg font-bold tracking-wide text-[#164A87] leading-snug">
                  MARKETING ESTRATÉGICO
                </h3>
              </div>
            </article>
            <article className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-5 shadow-md flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                <img src="/stitch-v2/uploads/edici-n-de-videos-con-ia-02110e.webp" alt="Videos con Inteligencia Artificial — Club Expándete Más" className="w-full h-full object-cover object-top" loading="lazy" />
              </div>
              <div className="flex-1 flex items-center justify-center pt-5 pb-1 px-2">
                <h3 className="font-headline text-base md:text-lg font-bold tracking-wide text-[#164A87] leading-snug">
                  VIDEOS CON INTELIGENCIA ARTIFICIAL
                </h3>
              </div>
            </article>
            <article className="rounded-2xl bg-light-surface-container-low border border-light-outline-variant p-5 shadow-md flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                <img src="/stitch-v2/uploads/publicidad-digital-f4514f.webp" alt="Publicidad Digital — Club Expándete Más" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="flex-1 flex items-center justify-center pt-5 pb-1 px-2">
                <h3 className="font-headline text-base md:text-lg font-bold tracking-wide text-[#164A87] leading-snug">
                  PUBLICIDAD DIGITAL
                </h3>
              </div>
            </article>
          </div>
          {/* Mensaje complementario y CTA adaptados al ancho de las cajas */}
          <div className="mt-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
            <p className="font-body text-base md:text-lg text-light-on-surface font-semibold leading-relaxed">
              Aprende con videos grabados y transmisiones en vivo junto al acompañamiento del Club.
            </p>
            <a href="#contacto-footer" className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-[#164A87] text-white font-label text-label-lg font-bold tracking-wider hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-md">
              CONOCE EL CLUB
            </a>
          </div>
        </div>
      </section>
      {/* 4. RECURSOS DIGITALES (AZUL) */}
      <section id="recursos" className="w-full bg-[#164A87] text-white py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white tracking-tight">
              RECURSOS DIGITALES
            </h2>
            <p className="mt-3 font-body text-body-md md:text-body-lg text-white/85">
              Gratuitos y listos para aplicar en tu emprendimiento.
            </p>
          </div>
          <div className="mt-10 max-w-3xl mx-auto rounded-2xl overflow-hidden bg-white text-light-on-surface shadow-xl">
            <img src="/stitch-v2/uploads/recursos-digitales-1-47a435.webp" alt="Recursos digitales de Expándete Más" className="w-full aspect-[16/9] object-cover" loading="lazy" />
            <div className="px-6 py-6 md:px-8 md:py-7 flex flex-col items-center text-center gap-4">
              <p className="font-body text-base md:text-lg font-medium text-[#0B2C5C] max-w-xl">
                Descarga guías y plantillas prácticas para aplicar hoy mismo.
              </p>
              <Link href="/recursos-gratis" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#164A87] text-white font-bold font-label text-label-lg tracking-wide hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                VER RECURSOS
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* 5. EL GIMNASIO EMPRESARIAL (BLANCO) */}
      <section id="gimnasio" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block font-label text-label-sm tracking-widest uppercase text-[#2D7E21] font-semibold mb-2"></span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#164A87]">
              El Gimnasio Empresarial
            </h2>
            <p className="mt-4 font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Un espacio gratuito para fortalecer tus conocimientos y mantenerte conectado con contenidos de crecimiento empresarial.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src="/stitch-v2/uploads/live-l-42a250.webp" alt="Transmisiones en vivo — Mentor hablando frente a su computadora en sesión por Google Meet" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6 flex-1">
                <h3 className="font-headline text-headline-sm text-[#164A87]">
                  Transmisiones en vivo
                </h3>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                  Sesiones en directo con enfoque práctico para fortalecer tu criterio empresarial.
                </p>
              </div>
            </article>
            <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src="/stitch-v2/uploads/yutu-a1451d.webp" alt="Podcast y contenidos — Dos personas conversando en un episodio de YouTube" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6 flex-1">
                <h3 className="font-headline text-headline-sm text-[#164A87]">
                  Podcast y contenidos
                </h3>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                  Episodios y contenidos formativos para mantener tu aprendizaje en movimiento.
                </p>
              </div>
            </article>
            <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src="/stitch-v2/uploads/grupo-de-whathsapp-dbe7d9.webp" alt="Comunidad — Espacio donde se comparten los enlaces de transmisiones en vivo y podcasts" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6 flex-1">
                <h3 className="font-headline text-headline-sm text-[#164A87]">
                  Comunidad
                </h3>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                  Canal informativo para recibir los enlaces de cada transmisión en vivo y nuevos contenidos.
                </p>
              </div>
            </article>
          </div>
          <div className="mt-10 text-center">
            <Link href="/gimnasio-empresarial" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#164A87] text-white font-bold font-label text-label-lg tracking-wide hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
              ÚNETE GRATIS
            </Link>
          </div>
        </div>
      </section>
      {/* 6. NUESTRO EQUIPO (AZUL) */}
      <section id="equipo" className="w-full bg-[#164A87] text-white py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-white tracking-tight uppercase">
              NUESTRO EQUIPO
            </h2>
          </div>

          <div className="flex flex-col gap-14 md:gap-16">
            {/* Abraham Miranda */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-square w-full overflow-hidden bg-slate-900 shadow-md rounded-xl border border-white/15">
                  <img src="/stitch-v2/uploads/abraham-a433d0.webp" alt="Abraham Miranda — Dirección y estrategia" className="w-full h-full object-cover object-top" loading="lazy" />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5 font-label text-xs sm:text-sm uppercase tracking-wider text-white/80 font-medium">
                  <p className="text-[#6CD45B] font-bold">ABRAHAM MIRANDA · DIRECCIÓN Y ESTRATEGIA</p>
                  <p>CONSULTOR EN CRECIMIENTO Y GESTIÓN EMPRESARIAL</p>
                  <p>ESTRATEGIA COMERCIAL, SISTEMAS Y LIDERAZGO</p>
                </div>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white leading-snug">
                  “EN ESTA ERA DIGITAL, LA EMPRESA CAPAZ DE ORDENAR SU GESTIÓN Y CONECTARLA CON SU MARKETING TIENE UNA ENORME VENTAJA COMPETITIVA.”
                </blockquote>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white leading-snug">
                  “ME ENTUSIASMA ACOMPAÑAR A EMPRESARIOS A TENER UNA VISIÓN MÁS ESTRATÉGICA QUE LES PERMITA CRECER DE FORMA SOSTENIBLE.”
                </blockquote>
              </div>
            </article>

            {/* Karen */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-white/20">
              <div className="lg:col-span-5">
                <div className="aspect-square w-full overflow-hidden bg-slate-900 shadow-md rounded-xl border border-white/15">
                  <img src="/stitch-v2/uploads/karen-c9d248.webp" alt="Karen — Comunidad y productos digitales" className="w-full h-full object-cover object-top" loading="lazy" />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5 font-label text-xs sm:text-sm uppercase tracking-wider text-white/80 font-medium">
                  <p className="text-[#6CD45B] font-bold">KAREN · COMUNIDAD Y PRODUCTOS DIGITALES</p>
                  <p>DISEÑO DE EXPERIENCIAS FORMATIVAS Y RECURSOS</p>
                  <p>ACOMPAÑAMIENTO AL EMPRENDEDOR</p>
                </div>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white leading-snug">
                  “CADA RECURSO DIGITAL Y ESPACIO DE APRENDIZAJE ESTÁ PENSADO PARA QUE EL EMPRENDEDOR APLIQUE LO APRENDIDO DESDE EL PRIMER DÍA.”
                </blockquote>
              </div>
            </article>

            {/* Marco */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-white/20">
              <div className="lg:col-span-5">
                <div className="aspect-square w-full overflow-hidden bg-slate-900 shadow-md rounded-xl border border-white/15">
                  <img src="/stitch-v2/uploads/marco-50abaf.webp" alt="Marco — Producción audiovisual" className="w-full h-full object-cover object-top" loading="lazy" />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5 font-label text-xs sm:text-sm uppercase tracking-wider text-white/80 font-medium">
                  <p className="text-[#6CD45B] font-bold">MARCO · PRODUCCIÓN AUDIOVISUAL</p>
                  <p>DIRECCIÓN VISUAL, VIDEO Y CONTENIDO DIGITAL</p>
                  <p>COMUNICACIÓN DE MARCA</p>
                </div>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-white leading-snug">
                  “UNA BUENA HISTORIA VISUAL CONECTA CON LA AUDIENCIA CORRECTA Y CONVIERTE EL MENSAJE DE TU EMPRESA EN CONFIANZA.”
                </blockquote>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES (BLANCO, ANTES DEL FOOTER) */}
      <section className="bg-[#FFFFFF] text-slate-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">

          <div className="text-center flex flex-col gap-2">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-[#164A87] tracking-tight">
              PREGUNTAS FRECUENTES
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-[#164A87]">
                <span>¿Qué servicios ofrece Expándete Más?</span>
                <svg className="w-5 h-5 text-[#42AA34] transition-transform duration-200 group-open:rotate-180 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Acompañamos el crecimiento de tu empresa integrando marketing digital y producción audiovisual, desarrollo de sitios web, sistemas de gestión empresarial (CREA) y soluciones tecnológicas adaptadas a tu etapa actual.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-[#164A87]">
                <span>¿Cómo sé qué solución necesita mi empresa en este momento?</span>
                <svg className="w-5 h-5 text-[#42AA34] transition-transform duration-200 group-open:rotate-180 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Iniciamos con una reunión de diagnóstico para entender tus objetivos comerciales, tu operación y tu equipo. Con base en ello te recomendamos el camino más efectivo para tu negocio.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-[#164A87]">
                <span>¿Puedo contratar un servicio específico o un acompañamiento integral?</span>
                <svg className="w-5 h-5 text-[#42AA34] transition-transform duration-200 group-open:rotate-180 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Puedes empezar por el frente que tu empresa necesite con mayor urgencia —como gestión de redes sociales, videos publicitarios, sitio web o gestión empresarial— y sumar más áreas conforme avances.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-[#164A87]">
                <span>¿Trabajan con empresas de distintas ciudades?</span>
                <svg className="w-5 h-5 text-[#42AA34] transition-transform duration-200 group-open:rotate-180 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Sí. Atendemos empresas de forma remota en todo el país en estrategia, publicidad, sitios web, videos con IA y gestión empresarial, y coordinamos jornadas presenciales donde se requiera grabación en sitio.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-[#164A87]">
                <span>¿Cómo puedo agendar una reunión con el equipo?</span>
                <svg className="w-5 h-5 text-[#42AA34] transition-transform duration-200 group-open:rotate-180 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Puedes ingresar a cualquiera de nuestras páginas de servicio para dejar tus datos o escribirnos por los canales de contacto del pie de página para coordinar una conversación.
              </p>
            </details>
          </div>

        </div>
      </section>
    </main>
    {/* FOOTER */}
    <footer id="contacto-footer" className="w-full bg-azul-profundo text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-10 border-b border-white/15">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <a href="#portada" className="flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento rounded">
              <img src="/brand/icon-expandete.png" alt="Logotipo Expándete Más" width={51} height={51} className="w-10 h-10 rounded-lg object-contain ring-1 ring-white/15" loading="lazy" />
            </a>
            <p className="font-headline text-body-md font-bold text-white">
              Generamos crecimiento empresarial.
            </p>
            <p data-design-text-token="body-sm" className="font-body text-body-sm text-white/85 text-pretty max-w-sm">
              Marketing, gestión empresarial, capacitación y tecnología para acompañar a emprendedores y empresas en cada etapa de su desarrollo.
            </p>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm font-bold text-white/80 uppercase tracking-widest">
              SERVICIOS
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li><Link href="/agenda-rentable" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Agenda Rentable</Link></li>
              <li><Link href="/impulso-comercial" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Impulso Comercial</Link></li>
              <li><Link href="/sitios-web" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Sitios Web</Link></li>
              <li><Link href="/tiendas-en-linea" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Tiendas en Línea</Link></li>
              <li><Link href="/crea" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">CREA — Gestión Empresarial</Link></li>
              <li><Link href="/afina" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">AFINA — Capacitación</Link></li>
              <li><a href="#servicios-tecnologia" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Soluciones Tecnológicas</a></li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm font-bold text-white/80 uppercase tracking-widest">
              COMUNIDAD Y RECURSOS
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li><a href="#portada" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Descubre</a></li>
              <li><Link href="/gimnasio-empresarial" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Gimnasio Empresarial</Link></li>
              <li><Link href="/recursos-gratis" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Recursos Gratis</Link></li>
              <li><a href="#club" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Club Expándete Más</a></li>
            </ul>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm font-bold text-white/80 uppercase tracking-widest">
              CONTACTO
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li><a href="mailto:contacto@expandetemas.com" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">contacto@expandetemas.com</a></li>
              <li className="font-body text-body-sm text-white/90">Teléfono: Por definir</li>
            </ul>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-white/80">
            © Expándete Más. Todos los derechos reservados.
          </p>
          <a href="#portada" className="font-body text-body-sm text-white/80 hover:text-verde-acento transition-colors duration-state-change">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>
  </div>
    </StitchPageShell>
  );
}
