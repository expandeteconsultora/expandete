/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function ImpulsoComercialPage() {
  return (
    <StitchPageShell page="impulso-comercial">
<div className="min-h-screen flex flex-col">

    {/* NAVEGACIÓN PRINCIPAL */}
    

    <main className="flex-1">

      {/* SECCIÓN 1. PORTADA PRINCIPAL (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-16 md:py-20 lg:py-24 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Columna izquierda */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg font-bold text-azul-profundo tracking-tight text-balance">
                Haz que tus redes sociales generen más <span className="text-verde-texto">oportunidades de venta</span>.
              </h1>

              <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-slate-600 leading-relaxed text-pretty max-w-xl">
                Impulsa la presencia digital de tu empresa con videos y campañas publicitarias.</p>

              <div className="pt-2">
                <a href="#planes" data-design-component="button-primary" className="inline-flex items-center justify-center rounded-sm bg-azul-principal text-white px-9 py-4 font-label text-label-lg font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-azul-profundo hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-principal">
                  VER PLANES
                </a>
              </div>
            </div>

            {/* Columna derecha */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full">
                <img src="/stitch-v2/uploads/imagen-1-c4e85d.webp" alt="Laptop con página de Facebook empresarial, reacciones de redes sociales y mensajes de clientes interesados por WhatsApp" className="block w-full h-auto max-w-full object-contain" fetchPriority="high" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECCIÓN 2. LA EXPERIENCIA DE TRABAJAR CON EXPÁNDETE MÁS (AZUL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">

          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-white tracking-tight text-balance">
              LA EXPERIENCIA DE TRABAJAR CON EXPÁNDETE MÁS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Video Testimonial 1: Tasty Chicken */}
            <article className="flex flex-col gap-4 group">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-azul-profundo shadow-md border border-white/15">
                <img src="/stitch-v2/images/ventas_testimonio_tasty.webp" alt="Testimonio en video de Tasty Chicken sobre su experiencia con Expándete Más" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                <div className="absolute inset-0 bg-azul-profundo/30 pointer-events-none" aria-hidden="true"></div>
                <button type="button" data-destination="Video testimonial Tasty Chicken" aria-label="Reproducir testimonio de Tasty Chicken" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                  <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                    <span className="material-symbols-outlined text-[36px] md:text-[42px] ml-1" aria-hidden="true">play_arrow</span>
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between px-1">
                <h3 className="font-display text-xl font-bold text-white">Tasty Chicken</h3>
                <span className="font-body text-sm font-medium text-white/80">Testimonio en video</span>
              </div>
            </article>

            {/* Video Testimonial 2: America Tour */}
            <article className="flex flex-col gap-4 group">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-azul-profundo shadow-md border border-white/15">
                <img src="/stitch-v2/images/ventas_testimonio_america.webp" alt="Testimonio en video de America Tour sobre su experiencia con Expándete Más" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                <div className="absolute inset-0 bg-azul-profundo/30 pointer-events-none" aria-hidden="true"></div>
                <button type="button" data-destination="Video testimonial America Tour" aria-label="Reproducir testimonio de America Tour" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                  <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                    <span className="material-symbols-outlined text-[36px] md:text-[42px] ml-1" aria-hidden="true">play_arrow</span>
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between px-1">
                <h3 className="font-display text-xl font-bold text-white">America Tour</h3>
                <span className="font-body text-sm font-medium text-white/80">Testimonio en video</span>
              </div>
            </article>
          </div>

          <div className="flex justify-center pt-2">
            <div className="w-full max-w-2xl rounded-2xl bg-white text-light-on-surface px-6 py-6 md:px-8 md:py-7 shadow-xl flex flex-col items-center text-center gap-4">
              <p className="font-body text-base md:text-lg font-medium text-azul-profundo max-w-xl">
                Conoce nuestros planes de producción audiovisual y campañas publicitarias.
              </p>
              <a href="#planes" className="inline-flex items-center justify-center rounded-sm bg-azul-principal text-white px-9 py-4 font-label text-label-lg font-bold uppercase tracking-wider shadow-md transition-colors duration-state-change hover:bg-azul-profundo hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-principal">
                VER PLANES
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* SECCIÓN 3A. PRODUCCIÓN AUDIOVISUAL (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">

          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-azul-profundo tracking-tight text-balance">
              PRODUCCIÓN AUDIOVISUAL
            </h2>
            <p className="font-body text-base md:text-lg text-slate-600 leading-relaxed text-pretty">
              Videos publicitarios grabados para marcas y empresas.
            </p>
          </div>

          <div className="impulso-marquee-wrapper relative overflow-hidden py-2">
            {/* Difuminado lateral para transición suave */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-light-surface to-transparent" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-light-surface to-transparent" aria-hidden="true"></div>

            <div className="impulso-marquee-track">
              {/* Conjunto principal */}
              <div className="flex items-start gap-6 pr-6 shrink-0">
                {/* Marca 1: D'Cecy Cafetería */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_dcecy.webp" alt="Video publicitario vertical para D'Cecy Cafetería" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none" aria-hidden="true"></div>
                    <button type="button" data-destination="Video publicitario D'Cecy Cafetería" aria-label="Reproducir video publicitario de D'Cecy Cafetería" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">D&apos;Cecy Cafetería</h3>
                </article>

                {/* Marca 2: Corporación Romero Abogados & Consultores */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_romero.webp" alt="Video publicitario vertical para Corporación Romero Abogados &amp; Consultores" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none" aria-hidden="true"></div>
                    <button type="button" data-destination="Video publicitario Corporación Romero Abogados &amp; Consultores" aria-label="Reproducir video publicitario de Corporación Romero Abogados &amp; Consultores" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">Corporación Romero Abogados &amp; Consultores</h3>
                </article>

                {/* Marca 3: Brigitte Podología */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_brigitte.webp" alt="Video publicitario vertical para Brigitte Podología" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none" aria-hidden="true"></div>
                    <button type="button" data-destination="Video publicitario Brigitte Podología" aria-label="Reproducir video publicitario de Brigitte Podología" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">Brigitte Podología</h3>
                </article>

                {/* Marca 4: Tasty Chicken */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_tasty.webp" alt="Video publicitario vertical para Tasty Chicken" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none" aria-hidden="true"></div>
                    <button type="button" data-destination="Video publicitario Tasty Chicken" aria-label="Reproducir video publicitario de Tasty Chicken" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">Tasty Chicken</h3>
                </article>
              </div>

              {/* Conjunto duplicado para bucle continuo sin cortes */}
              <div className="flex items-start gap-6 pr-6 shrink-0" aria-hidden="true">
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_dcecy.webp" alt="" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none"></div>
                    <button type="button" tabIndex={-1} data-destination="Video publicitario D'Cecy Cafetería" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">D&apos;Cecy Cafetería</h3>
                </article>

                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_romero.webp" alt="" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none"></div>
                    <button type="button" tabIndex={-1} data-destination="Video publicitario Corporación Romero Abogados &amp; Consultores" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">Corporación Romero Abogados &amp; Consultores</h3>
                </article>

                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_brigitte.webp" alt="" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none"></div>
                    <button type="button" tabIndex={-1} data-destination="Video publicitario Brigitte Podología" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">Brigitte Podología</h3>
                </article>

                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg">
                    <img src="/stitch-v2/images/ventas_reel_tasty.webp" alt="" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-azul-profundo/25 pointer-events-none"></div>
                    <button type="button" tabIndex={-1} data-destination="Video publicitario Tasty Chicken" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-azul-profundo text-center">Tasty Chicken</h3>
                </article>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECCIÓN 3B. VIDEOS CON INTELIGENCIA ARTIFICIAL (AZUL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">

          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-white tracking-tight text-balance">
              VIDEOS CON INTELIGENCIA ARTIFICIAL
            </h2>
            <p className="font-body text-base md:text-lg text-slate-100 leading-relaxed text-pretty">
              Videos creativos generados con IA para redes sociales.
            </p>
          </div>

          <div className="impulso-marquee-wrapper relative overflow-hidden py-2">
            {/* Difuminado lateral para transición suave */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-azul-principal to-transparent" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-azul-principal to-transparent" aria-hidden="true"></div>

            <div className="impulso-marquee-track-slow">
              {/* Conjunto principal */}
              <div className="flex items-start gap-6 pr-6 shrink-0">
                {/* Ejemplo IA 1 */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" data-destination="Video con IA — Ejemplo 1" aria-label="Reproducir ejemplo 1 de video generado con inteligencia artificial" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Anuncio comercial con IA</h3>
                </article>

                {/* Ejemplo IA 2 */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" data-destination="Video con IA — Ejemplo 2" aria-label="Reproducir ejemplo 2 de video generado con inteligencia artificial" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Presentador virtual</h3>
                </article>

                {/* Ejemplo IA 3 */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" data-destination="Video con IA — Ejemplo 3" aria-label="Reproducir ejemplo 3 de video generado con inteligencia artificial" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Producto en movimiento</h3>
                </article>

                {/* Ejemplo IA 4 */}
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" data-destination="Video con IA — Ejemplo 4" aria-label="Reproducir ejemplo 4 de video generado con inteligencia artificial" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5" aria-hidden="true">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Reel creativo para redes</h3>
                </article>
              </div>

              {/* Conjunto duplicado para bucle continuo sin cortes */}
              <div className="flex items-start gap-6 pr-6 shrink-0" aria-hidden="true">
                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" tabIndex={-1} data-destination="Video con IA — Ejemplo 1" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Anuncio comercial con IA</h3>
                </article>

                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" tabIndex={-1} data-destination="Video con IA — Ejemplo 2" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Presentador virtual</h3>
                </article>

                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" tabIndex={-1} data-destination="Video con IA — Ejemplo 3" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Producto en movimiento</h3>
                </article>

                <article className="w-[250px] sm:w-[270px] lg:w-[290px] shrink-0 flex flex-col gap-3 group">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br from-azul-profundo via-[#0F3872] to-[#082044] border border-white/15 shadow-lg">
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-label text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Video IA
                    </span>
                    <button type="button" tabIndex={-1} data-destination="Video con IA — Ejemplo 4" className="route-btn absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-xl transition-transform duration-state-change group-hover:scale-110">
                        <span className="material-symbols-outlined text-[32px] ml-0.5">play_arrow</span>
                      </span>
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white text-center">Reel creativo para redes</h3>
                </article>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECCIÓN 4. PLANES Y PRECIOS */}
      <section id="planes" className="bg-light-surface text-light-on-surface py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10 md:gap-12">

          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-azul-profundo tracking-tight text-balance">
              PLANES DE GESTIÓN DE REDES SOCIALES Y PUBLICIDAD
            </h2>
            <p className="font-body text-base md:text-lg text-slate-600 leading-relaxed text-pretty">Incluye  producción de piezas publicitarias, publicación en redes sociales y gestión de campañas para tu empresa y ase<span style={{"fontSize":"1.125rem","textWrapMode":"initial"}}>soria en tu proceso de ventas </span></p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">

            {/* PLAN 1 */}
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 md:p-8 shadow-sm flex flex-col gap-6 transition-all duration-300 hover:bg-[#134487] hover:border-[#134487] hover:shadow-xl hover:-translate-y-1">
              <div className="flex flex-col gap-2 pb-5 border-b border-slate-100 transition-colors duration-300 group-hover:border-white/15">
                <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#134487] leading-snug transition-colors duration-300 group-hover:text-white">
                  PLAN 1: GESTIÓN DE REDES CON VIDEOS IA
                </h3>
                <div className="flex items-baseline gap-2 text-[#134487] transition-colors duration-300 group-hover:text-white">
                  <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums">S/ 800</span>
                  <span className="font-body text-base font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-200">mensuales</span>
                </div>
              </div>

              <ul className="flex-1 flex flex-col gap-3 font-body text-sm md:text-base text-slate-700 leading-relaxed transition-colors duration-300 group-hover:text-slate-100">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Reunión inicial para definir objetivos de ventas y proceso comercial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Publicación de diseños y videos en redes sociales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Gestión de campañas publicitarias en redes sociales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span className="font-semibold text-slate-900 transition-colors duration-300 group-hover:text-white">Total de piezas publicitarias: 12.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span className="font-bold italic text-slate-900 transition-colors duration-300 group-hover:text-white">2 videos publicitarios generados con inteligencia artificial (hasta 30 segundos cada uno).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>10 diseños publicitarios.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Informes de resultados.</span>
                </li>
              </ul>

              <a href="#formulario-plan" data-servicio="Plan 1: S/ 800 – Gestión de Redes con Videos IA" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                ME INTERESA
              </a>
            </article>

            {/* PLAN 2 */}
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 md:p-8 shadow-sm flex flex-col gap-6 transition-all duration-300 hover:bg-[#134487] hover:border-[#134487] hover:shadow-xl hover:-translate-y-1">
              <div className="flex flex-col gap-2 pb-5 border-b border-slate-100 transition-colors duration-300 group-hover:border-white/15">
                <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#134487] leading-snug transition-colors duration-300 group-hover:text-white">
                  PLAN 2: GESTIÓN DE REDES Y GRABACIÓN PRESENCIAL 1
                </h3>
                <div className="flex items-baseline gap-2 text-[#134487] transition-colors duration-300 group-hover:text-white">
                  <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums">S/ 1000</span>
                  <span className="font-body text-base font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-200">mensuales</span>
                </div>
              </div>

              <ul className="flex-1 flex flex-col gap-3 font-body text-sm md:text-base text-slate-700 leading-relaxed transition-colors duration-300 group-hover:text-slate-100">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Reunión inicial para definir objetivos de ventas y proceso comercial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Publicación de diseños y videos en redes sociales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Gestión de campañas publicitarias en redes sociales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span className="font-semibold text-slate-900 transition-colors duration-300 group-hover:text-white">Total de piezas publicitarias: 14.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>1 jornada de grabación presencial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>2 videos publicitarios con grabación presencial (15 a 40 segundos cada uno).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>12 diseños publicitarios.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Informes de resultados.</span>
                </li>
              </ul>

              <a href="#formulario-plan" data-servicio="Plan 2: S/ 1000 – Gestión de Redes con Videos IA y Grabación Presencial 1" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                ME INTERESA
              </a>
            </article>

            {/* PLAN 3 */}
            <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 md:p-8 shadow-sm flex flex-col gap-6 transition-all duration-300 hover:bg-[#134487] hover:border-[#134487] hover:shadow-xl hover:-translate-y-1">
              <div className="flex flex-col gap-2 pb-5 border-b border-slate-100 transition-colors duration-300 group-hover:border-white/15">
                <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#134487] leading-snug transition-colors duration-300 group-hover:text-white">
                  PLAN 3: GESTIÓN DE REDES CON VIDEOS IA Y GRABACIÓN PRESENCIAL
                </h3>
                <div className="flex items-baseline gap-2 text-[#134487] transition-colors duration-300 group-hover:text-white">
                  <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums">S/ 1,800</span>
                  <span className="font-body text-base font-medium text-slate-500 transition-colors duration-300 group-hover:text-slate-200">mensuales</span>
                </div>
              </div>

              <ul className="flex-1 flex flex-col gap-3 font-body text-sm md:text-base text-slate-700 leading-relaxed transition-colors duration-300 group-hover:text-slate-100">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Reunión inicial para definir objetivos de ventas y proceso comercial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Publicación de diseños y videos en redes sociales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Gestión de campañas publicitarias en redes sociales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span className="font-semibold text-slate-900 transition-colors duration-300 group-hover:text-white">Total de piezas publicitarias: 17.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>1 jornada de grabación presencial.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>3 videos publicitarios con grabación presencial (15 a 40 segundos cada uno).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>3 videos publicitarios generados con inteligencia artificial (hasta 30 segundos cada uno).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>11 diseños publicitarios.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5 transition-colors duration-300 group-hover:text-verde-acento" aria-hidden="true">check</span>
                  <span>Informes de resultados.</span>
                </li>
              </ul>

              <a href="#formulario-plan" data-servicio="Plan 3: S/ 1,800 – Gestión de Redes con Videos IA y Grabación Presencial 2" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider shadow-sm hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                ME INTERESA
              </a>
            </article>

          </div>

          <p className="font-display text-lg md:text-xl font-bold text-azul-profundo text-center text-balance">
            El presupuesto destinado a publicidad en redes sociales se paga por separado.
          </p>

        </div>
      </section>

      {/* SECCIÓN 5. PRODUCCIÓN AUDIOVISUAL (AZUL) */}
      <section id="produccion-audiovisual" className="bg-azul-principal text-white py-14 md:py-24 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12 md:gap-16">

          {/* Encabezado centrado (compacto en móvil) */}
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl leading-snug sm:text-3xl md:text-4xl font-bold text-white tracking-tight text-balance">
              ¿SOLO QUIERES VIDEOS PARA LAS REDES SOCIALES DE TU EMPRESA? TENEMOS ESTAS DOS MODALIDADES
            </h2>
          </div>

          {/* PRIMERA MODALIDAD: VIDEOS CREADOS CON INTELIGENCIA ARTIFICIAL */}
          <div className="flex flex-col gap-6 md:gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug tracking-tight">
                    VIDEOS CREADOS CON INTELIGENCIA ARTIFICIAL
                  </h3>
                </div>
                <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed text-pretty">
                  Creamos videos publicitarios mediante herramientas de inteligencia artificial para comunicar y promocionar tu empresa.
                </p>
              </div>

              <div className="lg:col-span-7 w-full overflow-hidden rounded-xl border border-white/20 bg-azul-profundo shadow-sm">
                <img src="/stitch-v2/uploads/videos-con-ia-6ebd05.webp" alt="Producción audiovisual publicitaria con herramientas de inteligencia artificial" className="block w-full aspect-[16/9] object-cover object-center" loading="lazy" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
              <article className="group w-full h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5 transition-all duration-300 hover:bg-[#0B2C5C] hover:border-verde-acento hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start gap-2">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#134487] tracking-tight transition-colors duration-300 group-hover:text-white">
                    3 videos
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#134487] tabular-nums transition-colors duration-300 group-hover:text-white">
                    S/550
                  </p>
                </div>
                <a href="#formulario-plan" data-modalidad="Videos creados con inteligencia artificial" data-paquete="3 videos (S/550)" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                  ME INTERESA
                </a>
              </article>

              <article className="group w-full h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5 transition-all duration-300 hover:bg-[#0B2C5C] hover:border-verde-acento hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start gap-2">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#134487] tracking-tight transition-colors duration-300 group-hover:text-white">
                    5 videos
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#134487] tabular-nums transition-colors duration-300 group-hover:text-white">
                    S/900
                  </p>
                </div>
                <a href="#formulario-plan" data-modalidad="Videos creados con inteligencia artificial" data-paquete="5 videos (S/900)" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                  ME INTERESA
                </a>
              </article>

              <article className="group w-full h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5 transition-all duration-300 hover:bg-[#0B2C5C] hover:border-verde-acento hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start gap-2">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#134487] tracking-tight transition-colors duration-300 group-hover:text-white">
                    8 videos
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#134487] tabular-nums transition-colors duration-300 group-hover:text-white">
                    S/1,200
                  </p>
                </div>
                <a href="#formulario-plan" data-modalidad="Videos creados con inteligencia artificial" data-paquete="8 videos (S/1,200)" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                  ME INTERESA
                </a>
              </article>
            </div>
          </div>

          {/* SEGUNDA MODALIDAD: PRODUCCIÓN AUDIOVISUAL PRESENCIAL */}
          <div className="pt-10 md:pt-14 border-t border-white/20 flex flex-col gap-6 md:gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col gap-3">
                <div>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug tracking-tight">
                    PRODUCCIÓN AUDIOVISUAL PRESENCIAL
                  </h3>
                </div>
                <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed text-pretty">
                  Producimos videos para redes sociales de entre 15 a 30 segundos mediante grabación presencial (máximo 1 jornada de grabación). Incluye creación de guiones, grabación y edición.
                </p>
              </div>

              <div className="lg:col-span-7 w-full overflow-hidden rounded-xl border border-white/20 bg-azul-profundo shadow-sm">
                <img src="/stitch-v2/uploads/producci-n-de-video-presencial-df0661.webp" alt="Grabación audiovisual empresarial profesional con cámara, iluminación y equipo de producción" className="block w-full aspect-[16/9] object-cover object-center" loading="lazy" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
              <article className="group w-full h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5 transition-all duration-300 hover:bg-[#0B2C5C] hover:border-verde-acento hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start gap-2">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#134487] tracking-tight transition-colors duration-300 group-hover:text-white">
                    2 videos
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#134487] tabular-nums transition-colors duration-300 group-hover:text-white">
                    S/700
                  </p>
                </div>
                <a href="#formulario-plan" data-modalidad="Producción audiovisual presencial" data-paquete="2 videos (S/700)" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                  ME INTERESA
                </a>
              </article>

              <article className="group w-full h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5 transition-all duration-300 hover:bg-[#0B2C5C] hover:border-verde-acento hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start gap-2">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#134487] tracking-tight transition-colors duration-300 group-hover:text-white">
                    4 videos
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#134487] tabular-nums transition-colors duration-300 group-hover:text-white">
                    S/1,000
                  </p>
                </div>
                <a href="#formulario-plan" data-modalidad="Producción audiovisual presencial" data-paquete="4 videos (S/1,000)" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                  ME INTERESA
                </a>
              </article>

              <article className="group w-full h-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5 transition-all duration-300 hover:bg-[#0B2C5C] hover:border-verde-acento hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-baseline justify-between lg:flex-col lg:items-start gap-2">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#134487] tracking-tight transition-colors duration-300 group-hover:text-white">
                    6 videos
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#134487] tabular-nums transition-colors duration-300 group-hover:text-white">
                    S/1,400
                  </p>
                </div>
                <a href="#formulario-plan" data-modalidad="Producción audiovisual presencial" data-paquete="6 videos (S/1,400)" className="plan-select-btn mt-auto w-full inline-flex items-center justify-center rounded-lg bg-[#134487] text-white px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider hover:bg-[#0B2C5C] group-hover:bg-verde-acento group-hover:text-azul-profundo group-hover:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-300">
                  ME INTERESA
                </a>
              </article>
            </div>
          </div>

        </div>
      </section>

      {/* SECCIÓN 6. FORMULARIO DE CAPTACIÓN (BLANCO) */}
      <section id="formulario-plan" className="bg-light-surface text-light-on-surface py-16 md:py-24 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">

          <div className="text-center flex flex-col gap-3">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-azul-profundo tracking-tight text-balance">
              HAGAMOS CRECER TU EMPRESA CON PUBLICIDAD DIGITAL.
            </h2>
            <p className="font-body text-base md:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto text-pretty">
              Cuéntanos sobre tu empresa y el plan que te interesa. Un asesor de Expándete Más se comunicará contigo para conocer tus necesidades y coordinar una reunión.
            </p>
          </div>

          <form id="form-ventas-whatsapp" data-crm-form="impulso-comercial" className="lead-form bg-white text-azul-profundo rounded-2xl border border-slate-200 border-t-4 border-t-verde-acento p-6 sm:p-10 shadow-xl flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="lead-nombre" className="font-display text-xs font-bold uppercase tracking-wider text-azul-profundo">
                  Nombres y apellidos
                </label>
                <input id="lead-nombre" name="nombres_apellidos" type="text" required placeholder="Tus nombres y apellidos" className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-azul-profundo placeholder:text-slate-400 focus:bg-white focus:border-azul-principal focus:ring-2 focus:ring-azul-principal/20 transition-colors"  autoComplete="name" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-actividad" className="font-display text-xs font-bold uppercase tracking-wider text-azul-profundo">
                  ¿A qué se dedica tu empresa?
                </label>
                <input id="lead-actividad" name="actividad_empresa" type="text" required placeholder="Cuéntanos brevemente a qué se dedica tu empresa" className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-azul-profundo placeholder:text-slate-400 focus:bg-white focus:border-azul-principal focus:ring-2 focus:ring-azul-principal/20 transition-colors" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-whatsapp" className="font-display text-xs font-bold uppercase tracking-wider text-azul-profundo">
                  Número de WhatsApp
                </label>
                <input id="lead-whatsapp" name="whatsapp" type="tel" required placeholder="Ej. 999 999 999" className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-azul-profundo placeholder:text-slate-400 focus:bg-white focus:border-azul-principal focus:ring-2 focus:ring-azul-principal/20 transition-colors"  autoComplete="tel" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lead-ciudad" className="font-display text-xs font-bold uppercase tracking-wider text-azul-profundo">
                  Ciudad
                </label>
                <input id="lead-ciudad" name="ciudad" type="text" required placeholder="Escribe tu ciudad" className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm text-azul-profundo placeholder:text-slate-400 focus:bg-white focus:border-azul-principal focus:ring-2 focus:ring-azul-principal/20 transition-colors"  autoComplete="address-level2" />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-2">
                <label htmlFor="select-plan" className="font-display text-xs font-bold uppercase tracking-wider text-azul-profundo">
                  ¿Qué servicio te interesa?
                </label>
                <select id="select-plan" name="plan" required className="w-full rounded-lg border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-semibold text-azul-profundo focus:bg-white focus:border-azul-principal focus:ring-2 focus:ring-azul-principal/20 transition-colors" defaultValue="">
                  <option value="" disabled>Selecciona una opción</option>
                  <optgroup label="PLANES DE GESTIÓN DE REDES SOCIALES">
                    <option value="Plan 1: S/ 800 – Gestión de Redes con Videos IA">Plan 1: S/ 800 – Gestión de Redes con Videos IA</option>
                    <option value="Plan 2: S/ 1000 – Gestión de Redes con Videos IA y Grabación Presencial 1">Plan 2: S/ 1000 – Gestión de Redes con Videos IA y Grabación Presencial 1</option>
                    <option value="Plan 3: S/ 1,800 – Gestión de Redes con Videos IA y Grabación Presencial 2">Plan 3: S/ 1,800 – Gestión de Redes con Videos IA y Grabación Presencial 2</option>
                  </optgroup>
                  <optgroup label="VIDEOS CON IA">
                    <option value="Videos con IA: 3 videos – S/550">3 videos – S/550</option>
                    <option value="Videos con IA: 5 videos – S/900">5 videos – S/900</option>
                    <option value="Videos con IA: 8 videos – S/1,200">8 videos – S/1,200</option>
                  </optgroup>
                  <optgroup label="PRODUCCIÓN PRESENCIAL">
                    <option value="Producción presencial: 2 videos – S/700">2 videos – S/700</option>
                    <option value="Producción presencial: 4 videos – S/1,000">4 videos – S/1,000</option>
                    <option value="Producción presencial: 6 videos – S/1,400">6 videos – S/1,400</option>
                  </optgroup>
                  <option value="Aún no lo tengo claro, necesito asesoría">Aún no lo tengo claro, necesito asesoría</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center rounded-lg bg-azul-principal text-white px-6 py-4 font-display text-sm md:text-base font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-azul-profundo hover:text-white">
              SOLICITAR UNA REUNIÓN
            </button>
            <p className="form-feedback hidden font-body text-sm font-semibold text-verde-texto text-center" role="status" aria-live="polite"></p>
          </form>

        </div>
      </section>

      {/* SECCIÓN 7. PREGUNTAS FRECUENTES (AZUL, ANTES DEL FOOTER) */}
      <section className="bg-azul-principal text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">

          <div className="text-center flex flex-col gap-2">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-white tracking-tight">
              PREGUNTAS FRECUENTES
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Qué incluyen las opciones del servicio?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Todas las opciones incluyen reunión de coordinación con el área de ventas, publicación de diseños y videos en redes sociales, gestión de campañas publicitarias e informes de resultados. Además, las Opciones 2 y 3 suman jornada de grabación presencial y Perfil de Negocio en Google.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿La inversión publicitaria está incluida en los planes?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                No. El presupuesto destinado a publicidad en redes sociales se paga por separado directamente en las plataformas según los objetivos de tu empresa. Nosotros nos encargamos de la configuración, optimización, seguimiento e informes de resultados.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Cómo se realiza la producción de videos y diseños?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Nosotros nos encargamos de todas las creatividades: en la Opción 1 producimos 12 piezas (3 videos con inteligencia artificial y 9 diseños publicitarios); en la Opción 2, 13 piezas (1 jornada presencial con 2 videos y 11 diseños); y en la Opción 3, 18 piezas (1 jornada presencial con 3 videos, 3 videos con inteligencia artificial y 12 diseños).
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿En cuánto tiempo veré resultados?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Desde las primeras semanas de activación de campañas comenzamos a generar conversaciones y prospectos hacia tu empresa. Con las reuniones de coordinación e informes de resultados ajustamos continuamente para mejorar tu retorno.
              </p>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Qué pasa si aún no sé qué opción elegir?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Puedes llenar el formulario seleccionando «Aún no lo tengo claro, necesito asesoría». Un asesor de Expándete Más se comunicará contigo para conocer tu negocio y ayudarte a elegir entre la Opción 1, Opción 2 o Opción 3.
              </p>
            </details>
          </div>

        </div>
      </section>

    </main>

    {/* FOOTER OFICIAL */}
    <footer id="contacto-footer" className="w-full bg-azul-profundo text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-10 border-b border-white/15">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Link href="/" className="flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento rounded">
              <img src="/brand/icon-expandete.png" alt="Logotipo Expándete Más" width={51} height={51} className="w-10 h-10 rounded-lg object-contain ring-1 ring-white/15" loading="lazy" />
            </Link>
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
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Impulso Comercial</a></li>
              <li><Link href="/sitios-web" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Sitios Web</Link></li>
              <li><Link href="/tiendas-en-linea" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Tiendas en Línea</Link></li>
              <li><Link href="/crea" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">CREA — Gestión Empresarial</Link></li>
              <li><Link href="/afina" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">AFINA — Capacitación</Link></li>
              <li><Link href="/#servicios-tecnologia" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Soluciones Tecnológicas</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm font-bold text-white/80 uppercase tracking-widest">
              COMUNIDAD Y RECURSOS
            </h3>
            <ul className="flex flex-col gap-gutter-xs">
              <li><Link href="/" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Descubre</Link></li>
              <li><Link href="/gimnasio-empresarial" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Gimnasio Empresarial</Link></li>
              <li><Link href="/recursos-gratis" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Recursos Gratis</Link></li>
              <li><Link href="/#club" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Club Expándete Más</Link></li>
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
          <a href="#top" className="font-body text-body-sm text-white/80 hover:text-verde-acento transition-colors duration-state-change">
            Volver arriba ↑
          </a>
        </div>
      </div>
    </footer>

  </div>

  {/* Aviso discreto para videos preparados */}
  <div id="route-notice" role="status" aria-live="polite" className="hidden fixed bottom-6 right-6 z-50 max-w-sm bg-azul-profundo text-light-on-secondary px-gutter-lg py-gutter-md rounded-md shadow-lg border border-azul-principal">
    <div className="flex items-start gap-gutter-sm">
      <span className="material-symbols-outlined text-xl text-verde-acento shrink-0" aria-hidden="true">check_circle</span>
      <p id="route-notice-text" data-design-text-token="body-sm" className="font-body text-body-sm"></p>
    </div>
  </div>
    </StitchPageShell>
  );
}
