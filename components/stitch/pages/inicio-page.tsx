/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function InicioPage() {
  return (
    <StitchPageShell page="inicio">
      <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <main className="flex-1 flex flex-col">
      
      <section id="portada" className="w-full bg-[#164A87] text-white py-12 md:py-16 lg:py-20 overflow-hidden">
        <div className="max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          <div className="lg:col-span-5 relative z-10 flex flex-col items-center text-center">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white tracking-tight w-full text-center">
              Generamos <span className="text-[#6CD45B]">crecimiento</span> empresarial.
            </h1>
            <p className="mt-6 font-body text-body-md md:text-body-lg text-white/85 max-w-2xl mx-auto">
              Te acompañamos en cada etapa del crecimiento de tu empresa con nuestros servicios de:
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-xl mx-auto text-left" aria-label="Áreas de solución">
              
              <a href="#servicios-marketing" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-white text-[#164A87] font-label text-base font-semibold hover:bg-light-primary-container transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-[#164A87] flex items-center justify-center text-[#42AA34] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 11l18-5v12L3 14v-3z"></path>
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                  </svg>
                </span>
                <span>Marketing</span>
              </a>
              
              <a href="#servicios-gestion" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-white text-[#164A87] font-label text-base font-semibold hover:bg-light-primary-container transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-[#164A87] flex items-center justify-center text-[#42AA34] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="2" width="6" height="5" rx="1"></rect>
                    <rect x="2" y="17" width="6" height="5" rx="1"></rect>
                    <rect x="16" y="17" width="6" height="5" rx="1"></rect>
                    <path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"></path>
                  </svg>
                </span>
                <span>Gestión empresarial</span>
              </a>
              
              <a href="#servicios-tecnologia" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-white text-[#164A87] font-label text-base font-semibold hover:bg-light-primary-container transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-[#164A87] flex items-center justify-center text-[#42AA34] shrink-0" aria-hidden="true">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                    <rect x="9" y="9" width="6" height="6"></rect>
                    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path>
                  </svg>
                </span>
                <span>Tecnología</span>
              </a>
              
              <a href="#servicios-capacitacion" className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg bg-white text-[#164A87] font-label text-base font-semibold hover:bg-light-primary-container transition-colors duration-state-change shadow-sm">
                <span className="w-8 h-8 rounded-md bg-[#164A87] flex items-center justify-center text-[#42AA34] shrink-0" aria-hidden="true">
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
            <img src="/stitch/inicio/image_2.webp" alt="Servicios de Expándete Más: Marketing, Capacitación y Gestión Empresarial" className="block w-full max-w-none h-auto object-contain" />
          </div>
        </div>
      </section>
      
      <div id="servicios">
        
        <section id="servicios-marketing" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-20 border-b border-light-outline-variant scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#164A87]">
                Cada empresa tiene sus desafíos
              </h2>
              <h3 className="mt-4 font-headline text-headline-md md:text-headline-lg-mobile text-[#164A87]">
                Para aumentar tus ventas, esto hacemos con Marketing Digital
              </h3>
            </div>
            
            <div className="mb-10 border-y border-light-outline-variant py-6">
              <p className="text-center font-label text-sm md:text-base uppercase tracking-widest text-[#2D7E21] font-semibold mb-6">
                CONECTAMOS ESTRATEGIA, CREATIVIDAD Y TECNOLOGÍA
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-0 lg:divide-x lg:divide-light-outline-variant">
                
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#2D7E21] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="6" width="14" height="12" rx="2"></rect>
                    <polygon points="16 10 22 7 22 17 16 14 16 10"></polygon>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-[#164A87]">
                    Producción audiovisual
                  </h5>
                  <p className="mt-1 font-body text-sm text-light-on-surface-variant">
                    Videos y fotografías.
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#2D7E21] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                    <line x1="3" y1="9" x2="21" y2="9"></line>
                    <line x1="9" y1="21" x2="9" y2="9"></line>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-[#164A87]">
                    Diseño publicitario
                  </h5>
                  <p className="mt-1 font-body text-sm text-light-on-surface-variant">
                    Piezas publicitarias.
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#2D7E21] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="3 17 9 11 13 15 21 7"></polyline>
                    <polyline points="15 7 21 7 21 13"></polyline>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-[#164A87]">
                    Campañas digitales
                  </h5>
                  <p className="mt-1 font-body text-sm text-light-on-surface-variant">
                    Publicidad digital.
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center px-4">
                  <svg className="w-6 h-6 text-[#2D7E21] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-[#164A87]">
                    Automatizaciones de WhatsApp
                  </h5>
                  <p className="mt-1 font-body text-sm text-light-on-surface-variant">
                    Atención y venta.
                  </p>
                </div>
                
                <div className="flex flex-col items-center text-center px-4 sm:col-span-2 lg:col-span-1">
                  <svg className="w-6 h-6 text-[#2D7E21] mb-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <line x1="3" y1="9" x2="21" y2="9"></line>
                    <polyline points="9 14 11 16 15 12"></polyline>
                  </svg>
                  <h5 className="font-headline text-base font-semibold text-[#164A87]">
                    Páginas web de captación
                  </h5>
                  <p className="mt-1 font-body text-sm text-light-on-surface-variant">
                    Conversión y citas.
                  </p>
                </div>
              </div>
            </div>
            <p className="text-center font-headline text-base md:text-lg font-semibold tracking-wide text-[#164A87] max-w-3xl mx-auto mb-7">
              ELIGE EL SERVICIO DE MARKETING DIGITAL QUE MEJOR SE ADAPTA A TU EMPRESA.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#164A87]/40 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch/inicio/image_3.webp" alt="AGENDA RENTABLE — Agenda y calendario de citas confirmadas" className="w-full h-full object-cover" />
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
              
              <article className="bg-light-surface-container-low text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#164A87]/40 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch/inicio/image_4.webp" alt="IMPULSO COMERCIAL — Atención comercial y gestión de pedidos" className="w-full h-full object-cover" />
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
        
        <section id="servicios-web" className="w-full bg-[#164A87] text-white py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h3 className="font-headline text-headline-md md:text-headline-lg-mobile text-white">
                Tus redes sociales fueron el comienzo. ¡Multiplica tus oportunidades de venta!
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#164A87]/40 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch/inicio/image_5.webp" alt="Diseño y desarrollo de sitios web — Sitio web de citas médicas para empresa de salud" className="w-full h-full object-cover" />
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
              
              <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm hover:border-[#164A87]/40 transition-colors duration-state-change">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                  <img src="/stitch/inicio/image_6.webp" alt="Diseño y desarrollo de tiendas en línea — Tienda virtual de empresa de productos" className="w-full h-full object-cover" />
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
        
        <section id="servicios-gestion" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-20 border-b border-light-outline-variant scroll-mt-24">
          <div className="max-w-[1280px] xl:max-w-[1400px] mx-auto px-6">
            
            <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#164A87]">
                ¿Tu empresa crece, pero cada vez tienes más problemas para gestionarla?
              </h3>
              <p className="mt-3 font-body text-body-md md:text-body-lg text-light-on-surface-variant">
                Mejoramos integralmente la gestión de tu empresa mediante cinco sistemas que trabajan de manera coordinada.
              </p>
            </div>
            
            <div id="crea-carousel" className="crea-marquee-viewport relative overflow-hidden py-4">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-white to-transparent z-10" aria-hidden="true"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-white to-transparent z-10" aria-hidden="true"></div>
              <div className="crea-marquee-track">
                
                <div className="flex items-stretch gap-8 md:gap-10 pr-8 md:pr-10">
                  
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_7.webp" alt="Dirección Empresarial — Estrategia, planificación, objetivos y liderazgo" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      DIRECCIÓN EMPRESARIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Estrategia, planificación, objetivos y liderazgo.
                    </p>
                  </div>
                  
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_8.webp" alt="Gestión Financiera — Control financiero, costos, presupuestos y rentabilidad" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN FINANCIERA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Control financiero, costos, presupuestos y rentabilidad.
                    </p>
                  </div>
                  
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_9.webp" alt="Gestión Comercial — Marketing, comunicación, publicidad, ventas y fidelización" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN COMERCIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Marketing, comunicación, publicidad, ventas y fidelización.
                    </p>
                  </div>
                  
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_10.webp" alt="Gestión Operativa — Procesos, funciones, responsabilidades y productividad" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN OPERATIVA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Procesos, funciones, responsabilidades y productividad.
                    </p>
                  </div>
                  
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_11.webp" alt="Tecnología e Inteligencia Artificial — Herramientas digitales, automatización e inteligencia artificial" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      TECNOLOGÍA E INTELIGENCIA ARTIFICIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Herramientas digitales, automatización e inteligencia artificial aplicada a la gestión.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-stretch gap-8 md:gap-10 pr-8 md:pr-10" aria-hidden="true">
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_7.webp" alt="" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      DIRECCIÓN EMPRESARIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Estrategia, planificación, objetivos y liderazgo.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_8.webp" alt="" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN FINANCIERA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Control financiero, costos, presupuestos y rentabilidad.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_9.webp" alt="" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN COMERCIAL
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Marketing, comunicación, publicidad, ventas y fidelización.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_10.webp" alt="" className="w-full h-full object-cover object-top" />
                    </div>
                    <h4 className="mt-5 font-headline text-sm font-bold tracking-wide text-[#164A87] uppercase leading-snug">
                      GESTIÓN OPERATIVA
                    </h4>
                    <p className="mt-2 font-body text-xs md:text-sm text-light-on-surface-variant leading-relaxed">
                      Procesos, funciones, responsabilidades y productividad.
                    </p>
                  </div>
                  <div className="w-[260px] sm:w-[280px] shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low/60 p-5 shadow-sm flex flex-col items-center text-center">
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container">
                      <img src="/stitch/inicio/image_11.webp" alt="" className="w-full h-full object-cover object-top" />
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
            
            <div className="mt-10 text-center">
              <Link href="/crea" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#164A87] text-white font-semibold font-label text-label-lg tracking-wide hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                CONOCER CREA
              </Link>
            </div>
          </div>
        </section>
        
        <section id="servicios-capacitacion" className="w-full bg-[#164A87] text-white py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              <div className="lg:col-span-6 flex flex-col items-start">
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white">
                  ¿Tus colaboradores necesitan más habilidades para asumir nuevos retos?
                </h3>
                <p className="mt-4 font-body text-body-md md:text-body-lg text-white/85 leading-relaxed">Capacitaciones prácticas orientadas a mejorar su desempeño.
                </p>
                <div className="mt-8">
                  <Link href="/afina" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-[#42AA34] text-[#0B2C5C] font-bold font-label text-label-lg tracking-wide hover:bg-white hover:text-[#164A87] transition-colors duration-state-change shadow-sm">
                    CONOCER AFINA
                  </Link>
                </div>
              </div>
              
              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-white/20 bg-[#164A87] shadow-2xl">
                  <img src="/stitch/inicio/image_12.webp" alt="AFINA — Instructor guiando una sesión práctica de capacitación empresarial con colaboradores" className="w-full aspect-[4/3] object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section id="servicios-tecnologia" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-24 border-b border-light-outline-variant scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            
            <div className="max-w-3xl mb-10 md:mb-12">
              <h3 className="font-headline text-2xl sm:text-3xl lg:text-4xl text-[#164A87] leading-tight tracking-tight">
                ¿Sientes que la tecnología de tu empresa ya no responde a sus necesidades?
              </h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden shadow-2xl bg-[#164A87]">
                  <img src="/stitch/inicio/image_13.webp" alt="Soluciones Tecnológicas — Consultoría y análisis de procesos empresariales con herramientas digitales" className="w-full aspect-[4/3] object-cover" />
                </div>
              </div>
              
              <div className="lg:col-span-5 lg:self-center bg-light-surface-container-low text-light-on-surface rounded-2xl p-8 md:p-10 border border-light-outline-variant shadow-md">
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
      
      <section id="club" className="w-full bg-[#164A87] text-white py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white tracking-tight">
              Emprendedor, potencia tus habilidades.
            </h2>
            <p className="mt-4 font-headline text-xl md:text-2xl font-bold text-[#6CD45B]">
              Te presentamos el Club Expándete Más.
            </p>
            <p className="mt-3 font-body text-base md:text-lg font-medium text-white/85 max-w-2xl mx-auto leading-relaxed">
              Un espacio de aprendizaje y desarrollo para fortalecer tus habilidades en marketing estratégico, videos con inteligencia artificial y publicidad digital.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 max-w-5xl mx-auto items-stretch">
            <article className="rounded-2xl bg-white/10 border border-white/20 p-5 shadow-lg flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-white/20 shadow-md bg-[#0B2C5C]">
                <img src="/stitch/inicio/image_14.webp" alt="Marketing Estratégico — Psicología del consumidor, sesgos cognitivos y posicionamiento" className="w-full h-full object-cover object-center" />
              </div>
              <div className="flex-1 flex items-center justify-center pt-5 pb-1 px-2">
                <h3 className="font-headline text-base md:text-lg font-bold tracking-wide text-white leading-snug">
                  MARKETING ESTRATÉGICO
                </h3>
              </div>
            </article>
            <article className="rounded-2xl bg-white/10 border border-white/20 p-5 shadow-lg flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-white/20 shadow-md bg-[#0B2C5C]">
                <img src="/stitch/inicio/image_15.webp" alt="Videos con Inteligencia Artificial — Club Expándete Más" className="w-full h-full object-cover object-top" />
              </div>
              <div className="flex-1 flex items-center justify-center pt-5 pb-1 px-2">
                <h3 className="font-headline text-base md:text-lg font-bold tracking-wide text-white leading-snug">
                  VIDEOS CON INTELIGENCIA ARTIFICIAL
                </h3>
              </div>
            </article>
            <article className="rounded-2xl bg-white/10 border border-white/20 p-5 shadow-lg flex flex-col items-center text-center">
              <div className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-white/20 shadow-md bg-[#0B2C5C]">
                <img src="/stitch/inicio/image_16.webp" alt="Publicidad Digital — Club Expándete Más" className="w-full h-full object-cover object-center" />
              </div>
              <div className="flex-1 flex items-center justify-center pt-5 pb-1 px-2">
                <h3 className="font-headline text-base md:text-lg font-bold tracking-wide text-white leading-snug">
                  PUBLICIDAD DIGITAL
                </h3>
              </div>
            </article>
          </div>
          
          <div className="mt-10 max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
            <p className="font-body text-base md:text-lg text-white/90 font-semibold leading-relaxed">
              Aprende con videos grabados y transmisiones en vivo junto al acompañamiento del Club.
            </p>
            <a href="#contacto-footer" className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg bg-[#42AA34] text-[#0B2C5C] font-label text-label-lg font-bold tracking-wider hover:bg-white hover:text-[#164A87] transition-colors duration-state-change shadow-md">
              CONOCE EL CLUB
            </a>
          </div>
        </div>
      </section>
      
      <section id="recursos" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-20 border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#164A87] tracking-tight">
              RECURSOS DIGITALES
            </h2>
            <p className="mt-3 font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Gratuitos y listos para aplicar en tu emprendimiento.
            </p>
          </div>
          <div className="mt-10 max-w-3xl mx-auto">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-md bg-light-surface-container-low">
              <img src="/stitch/inicio/image_17.webp" alt="Recursos digitales de Expándete Más" className="w-full aspect-[16/9] object-cover" />
            </div>
            <div className="mt-8 text-center">
              <Link href="/recursos-gratis" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#164A87] text-white font-semibold font-label text-label-lg tracking-wide hover:bg-[#0B2C5C] transition-colors duration-state-change shadow-sm">
                VER RECURSOS
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <section id="gimnasio" className="w-full bg-[#164A87] text-white py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block font-label text-label-sm tracking-widest uppercase text-[#2D7E21] font-semibold mb-2"></span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white">
              El Gimnasio Empresarial
            </h2>
            <p className="mt-4 font-body text-body-md md:text-body-lg text-white/85">
              Un espacio gratuito para fortalecer tus conocimientos y mantenerte conectado con contenidos de crecimiento empresarial.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src="/stitch/inicio/image_18.webp" alt="Transmisiones en vivo — Mentor hablando frente a su computadora en sesión por Google Meet" className="w-full h-full object-cover" />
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
            <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src="/stitch/inicio/image_19.webp" alt="Podcast y contenidos — Dos personas conversando en un episodio de YouTube" className="w-full h-full object-cover" />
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
            <article className="bg-light-surface text-light-on-surface rounded-lg border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
                <img src="/stitch/inicio/image_20.webp" alt="Comunidad — Espacio donde se comparten los enlaces de transmisiones en vivo y podcasts" className="w-full h-full object-cover" />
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
            <Link href="/gimnasio-empresarial" className="inline-flex items-center justify-center px-8 py-3.5 rounded bg-[#42AA34] text-[#0B2C5C] font-bold font-label text-label-lg tracking-wide hover:bg-[#164A87] hover:text-white transition-colors duration-state-change shadow-sm">
              ÚNETE GRATIS
            </Link>
          </div>
        </div>
      </section>
      
      <section id="equipo" className="w-full bg-[#FFFFFF] text-light-on-surface py-16 md:py-24 border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-display text-headline-lg-mobile md:text-display-lg text-[#164A87] tracking-tight uppercase">
              NUESTRO EQUIPO
            </h2>
          </div>

          <div className="flex flex-col gap-14 md:gap-16">
            
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-square w-full overflow-hidden bg-slate-900 shadow-md">
                  <img src="/stitch/inicio/image_21.webp" alt="Abraham Miranda — Dirección y estrategia" className="w-full h-full object-cover object-top" />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5 font-label text-xs sm:text-sm uppercase tracking-wider text-slate-600 font-medium">
                  <p className="text-[#164A87] font-bold">ABRAHAM MIRANDA · DIRECCIÓN Y ESTRATEGIA</p>
                  <p>CONSULTOR EN CRECIMIENTO Y GESTIÓN EMPRESARIAL</p>
                  <p>ESTRATEGIA COMERCIAL, SISTEMAS Y LIDERAZGO</p>
                </div>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-[#164A87] leading-snug">
                  “EN ESTA ERA DIGITAL, LA EMPRESA CAPAZ DE ORDENAR SU GESTIÓN Y CONECTARLA CON SU MARKETING TIENE UNA ENORME VENTAJA COMPETITIVA.”
                </blockquote>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-[#164A87] leading-snug">
                  “ME ENTUSIASMA ACOMPAÑAR A EMPRESARIOS A TENER UNA VISIÓN MÁS ESTRATÉGICA QUE LES PERMITA CRECER DE FORMA SOSTENIBLE.”
                </blockquote>
              </div>
            </article>

            
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-slate-200">
              <div className="lg:col-span-5">
                <div className="aspect-square w-full overflow-hidden bg-slate-900 shadow-md">
                  <img src="/stitch/inicio/image_22.webp" alt="Karen — Comunidad y productos digitales" className="w-full h-full object-cover object-top" />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5 font-label text-xs sm:text-sm uppercase tracking-wider text-slate-600 font-medium">
                  <p className="text-[#164A87] font-bold">KAREN · COMUNIDAD Y PRODUCTOS DIGITALES</p>
                  <p>DISEÑO DE EXPERIENCIAS FORMATIVAS Y RECURSOS</p>
                  <p>ACOMPAÑAMIENTO AL EMPRENDEDOR</p>
                </div>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-[#164A87] leading-snug">
                  “CADA RECURSO DIGITAL Y ESPACIO DE APRENDIZAJE ESTÁ PENSADO PARA QUE EL EMPRENDEDOR APLIQUE LO APRENDIDO DESDE EL PRIMER DÍA.”
                </blockquote>
              </div>
            </article>

            
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-slate-200">
              <div className="lg:col-span-5">
                <div className="aspect-square w-full overflow-hidden bg-slate-900 shadow-md">
                  <img src="/stitch/inicio/image_23.webp" alt="Marco — Producción audiovisual" className="w-full h-full object-cover object-top" />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-1.5 font-label text-xs sm:text-sm uppercase tracking-wider text-slate-600 font-medium">
                  <p className="text-[#164A87] font-bold">MARCO · PRODUCCIÓN AUDIOVISUAL</p>
                  <p>DIRECCIÓN VISUAL, VIDEO Y CONTENIDO DIGITAL</p>
                  <p>COMUNICACIÓN DE MARCA</p>
                </div>
                <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-tight text-[#164A87] leading-snug">
                  “UNA BUENA HISTORIA VISUAL CONECTA CON LA AUDIENCIA CORRECTA Y CONVIERTE EL MENSAJE DE TU EMPRESA EN CONFIANZA.”
                </blockquote>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section className="bg-slate-50 text-slate-900 py-16 md:py-24 border-t border-slate-200">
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
    
    <footer id="contacto-footer" className="w-full bg-azul-profundo text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-10 border-b border-white/15">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <a href="#portada" className="flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento rounded">
              <img src="/stitch/inicio/image_1.webp" alt="Logotipo Expándete Más" className="w-10 h-10 rounded object-cover" />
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
