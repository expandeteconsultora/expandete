/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function GestionEmpresarialCreaPage() {
  return (
    <StitchPageShell page="gestion-empresarial-crea">
<div className="min-h-screen flex flex-col">

    {/* HEADER OFICIAL */}
    

    <main className="flex-1">

      {/* SECCIÓN 1. HERO — PRESENTACIÓN DE CREA (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-16 md:py-20 lg:py-24 overflow-hidden border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Columna Izquierda: Titular de gran escala + mensaje secundario + CTA */}
            <div className="lg:col-span-6 flex flex-col gap-7">
              <h1 data-design-text-token="display-lg" className="font-display text-[32px] leading-[1.12] md:text-[40px] lg:text-[46px] lg:leading-[1.1] font-bold text-azul-profundo tracking-tight text-balance">
                El <span className="text-verde-texto">crecimiento</span> de tu empresa comienza con una mejor dirección.
              </h1>

              <p className="font-body text-xl md:text-2xl leading-snug text-light-on-surface-variant text-pretty max-w-xl">
                <span className="font-display font-bold text-azul-profundo mr-1">Te atreves a</span><span className="font-display font-bold text-verde-texto uppercase tracking-wide mr-1">CREAR</span> una empresa organizada, rentable y autónoma.
              </p>

              <div className="pt-2 flex justify-center">
                <a href="#formulario-crea" data-design-component="button-primary" className="inline-flex items-center justify-center rounded-sm bg-azul-principal text-white px-10 py-4 font-label text-base md:text-lg font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-azul-profundo hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-principal">
                  QUIERO CREARLA
                </a>
              </div>
            </div>

            {/* Columna Derecha: Gráfico de crecimiento empresarial */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-2xl lg:max-w-full mx-auto overflow-hidden rounded-sm">
                <img src="/stitch-v2/uploads/crea-gesti-n-empresarial-c810a9.webp" alt="Crecimiento empresarial escalable representado por torres corporativas y curva ascendente" className="block w-full h-auto max-w-full object-contain" fetchPriority="high" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECCIÓN 1 DEBAJO DEL HERO: PROBLEMAS (AZUL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Titular + cinco situaciones integradas como afirmaciones editoriales con separaciones finas */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <h2 className="font-display text-[28px] leading-[1.12] md:text-[36px] lg:text-[40px] lg:leading-[1.08] font-bold text-white tracking-tight text-balance">
              Tu empresa está creciendo.
              <span className="block mt-2 text-white/90">¿Tu gestión está preparada para sostener ese crecimiento?</span>
            </h2>

            <div className="divide-y divide-white/20 border-t border-b border-white/20">
              <p className="py-4 font-body text-lg md:text-[20px] lg:text-[22px] leading-snug font-medium text-white/95">
                Las decisiones importantes siguen dependiendo de mí.
              </p>
              <p className="py-4 font-body text-lg md:text-[20px] lg:text-[22px] leading-snug font-medium text-white/95">
                Trabajo y vendo, pero mi empresa no es suficientemente rentable para crecer.
              </p>
              <p className="py-4 font-body text-lg md:text-[20px] lg:text-[22px] leading-snug font-medium text-white/95">
                Invierto en marketing y publicidad, pero no sé si estoy teniendo resultados.
              </p>
              <p className="py-4 font-body text-lg md:text-[20px] lg:text-[22px] leading-snug font-medium text-white/95">
                Mi equipo trabaja, pero siempre tengo que recordarle todo o hay muchas fallas.
              </p>
              <p className="py-4 font-body text-lg md:text-[20px] lg:text-[22px] leading-snug font-medium text-white/95">
                No sé cómo implementar tecnología e inteligencia artificial.
              </p>
            </div>
          </div>

          {/* Imagen de crecimiento empresarial proporcionada por el usuario */}
          <div className="lg:col-span-6">
            <div className="w-full overflow-hidden rounded-lg bg-white/5 p-2">
              <img src="/stitch-v2/uploads/landind-de-conoce-crea-aae021.webp" alt="Escalera ascendente de bloques de madera con íconos de gestión empresarial, pieza de ajedrez en la cima y flecha verde de crecimiento en una oficina luminosa" className="block w-full h-auto max-w-full object-contain rounded" loading="lazy" />
            </div>
          </div>

        </div>
      </section>

      {/* ¿PARA QUIÉN ES CREA? (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-section-sm lg:py-section-lg border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">

          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <span className="font-display text-2xl md:text-3xl lg:text-[34px] font-bold text-azul-principal uppercase tracking-widest">
              ¿PARA QUIÉN ES CREA?
            </span>
          </div>

          <div className="crea-marquee-wrapper relative overflow-hidden py-2">
            {/* Difuminado lateral para transición suave */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-light-surface to-transparent" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-light-surface to-transparent" aria-hidden="true"></div>

            <div className="crea-marquee-track">
              {/* Conjunto principal */}
              <div className="flex items-start gap-8 pr-8 shrink-0">
                <article className="w-[300px] sm:w-[340px] lg:w-[370px] shrink-0 flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-sm shadow-lg border border-light-outline-variant">
                    <img src="/stitch-v2/uploads/landind-de-conoce-crea-3-1-6fac41.webp" alt="Equipo empresarial reunido frente a una pizarra planificando flujos de trabajo, objetivos y procesos de gestión" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <h3 className="font-display text-xl md:text-2xl leading-snug font-bold text-azul-profundo text-pretty">
                      Empresas en crecimiento que necesitan ordenar su gestión.
                    </h3>
                  </div>
                </article>

                <article className="w-[300px] sm:w-[340px] lg:w-[370px] shrink-0 flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-sm shadow-lg border border-light-outline-variant">
                    <img src="/stitch-v2/uploads/crea-254eae.webp" alt="Empresario abrumado en su escritorio rodeado de documentos y reportes por concentrar demasiadas responsabilidades" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <h3 className="font-display text-xl md:text-2xl leading-snug font-bold text-azul-profundo text-pretty">
                      Empresarios que concentran demasiadas responsabilidades.
                    </h3>
                  </div>
                </article>

                <article className="w-[300px] sm:w-[340px] lg:w-[370px] shrink-0 flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-sm shadow-lg border border-light-outline-variant">
                    <img src="/stitch-v2/uploads/crea-3-57985f.webp" alt="Mano sosteniendo un teléfono móvil rodeado de íconos digitales de procesos, automatización con inteligencia artificial y control de gestión" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <h3 className="font-display text-xl md:text-2xl leading-snug font-bold text-azul-profundo text-pretty">
                      Empresas que buscan mayor control, productividad y autonomía.
                    </h3>
                  </div>
                </article>
              </div>

              {/* Conjunto duplicado para bucle continuo sin cortes */}
              <div className="flex items-start gap-8 pr-8 shrink-0" aria-hidden="true">
                <article className="w-[300px] sm:w-[340px] lg:w-[370px] shrink-0 flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-sm shadow-lg border border-light-outline-variant">
                    <img src="/stitch-v2/uploads/landind-de-conoce-crea-3-1-6fac41.webp" alt="" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <h3 className="font-display text-xl md:text-2xl leading-snug font-bold text-azul-profundo text-pretty">
                      Empresas en crecimiento que necesitan ordenar su gestión.
                    </h3>
                  </div>
                </article>

                <article className="w-[300px] sm:w-[340px] lg:w-[370px] shrink-0 flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-sm shadow-lg border border-light-outline-variant">
                    <img src="/stitch-v2/uploads/crea-254eae.webp" alt="" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <h3 className="font-display text-xl md:text-2xl leading-snug font-bold text-azul-profundo text-pretty">
                      Empresarios que concentran demasiadas responsabilidades.
                    </h3>
                  </div>
                </article>

                <article className="w-[300px] sm:w-[340px] lg:w-[370px] shrink-0 flex flex-col gap-gutter-md">
                  <div className="overflow-hidden rounded-sm shadow-lg border border-light-outline-variant">
                    <img src="/stitch-v2/uploads/crea-3-57985f.webp" alt="" className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <h3 className="font-display text-xl md:text-2xl leading-snug font-bold text-azul-profundo text-pretty">
                      Empresas que buscan mayor control, productividad y autonomía.
                    </h3>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col items-center gap-5 text-center">
            <p className="font-display text-2xl md:text-3xl lg:text-[34px] leading-snug font-bold text-azul-profundo text-balance">
              ¿Es tu caso? <span className="text-verde-texto">Toma acción y cámbialo.</span>
            </p>
            <a href="#formulario-crea" data-design-component="button-primary" className="inline-flex items-center justify-center rounded-sm bg-azul-principal text-white px-8 py-4 font-label text-base md:text-lg font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-verde-acento hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-principal text-center">
              AGENDA TU REUNIÓN DE ENFOQUE GRATIS
            </a>
          </div>

        </div>
      </section>

      {/* TESTIMONIAL EN VIDEO (AZUL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24 lg:py-28">
        <div className="max-w-5xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col items-center gap-10 lg:gap-12">

          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-[30px] leading-tight md:text-[40px] lg:text-[44px] font-bold text-white tracking-tight text-balance">
              La transformación empresarial también se cuenta <span className="text-verde-acento">desde la experiencia</span>.
            </h2>
          </div>

          <div className="w-full max-w-4xl">
            <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-azul-profundo shadow-2xl border border-white/15 group">
              <img src="/stitch-v2/images/crea_testimonial_video_peru.webp" alt="Testimonio en video de empresario peruano contando su experiencia con el método CREA" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" />
              <div className="absolute inset-0 pointer-events-none" style={{"background":"linear-gradient(180deg, rgba(11,44,92,0.12) 0%, rgba(11,44,92,0.45) 100%)"}} aria-hidden="true"></div>

              <button type="button" data-destination="Video testimonial CREA" aria-label="Reproducir video testimonial de experiencia con CREA" className="route-btn absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento">
                <span className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-verde-acento text-white flex items-center justify-center shadow-2xl transition-transform duration-state-change group-hover:scale-110">
                  <span className="material-symbols-outlined text-[42px] md:text-[48px] ml-1" aria-hidden="true">play_arrow</span>
                </span>
              </button>
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <div className="w-full max-w-2xl rounded-2xl bg-white text-light-on-surface px-6 py-6 md:px-8 md:py-7 shadow-xl flex flex-col items-center text-center gap-4">
              <p className="font-body text-base md:text-lg font-medium text-azul-profundo max-w-xl">
                Agenda una sesión de diagnóstico para ordenar y hacer crecer tu empresa.
              </p>
              <a href="#formulario-crea" data-design-component="button-primary" className="inline-flex items-center justify-center rounded-sm bg-azul-principal text-white px-10 py-4 font-label text-base md:text-lg font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-azul-profundo hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-principal text-center">
                QUIERO AGENDAR REUNIÓN
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* SECCIÓN 2 DEBAJO DEL HERO: SOLUCIÓN CREA + LOS CINCO PILARES DE CREA (BLANCO) */}
      <section id="sistema-crea" className="relative bg-light-surface text-light-on-surface py-16 md:py-24 lg:py-28 overflow-hidden scroll-mt-20">
        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12 lg:gap-14">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            <h2 className="font-display text-[34px] leading-tight md:text-[44px] lg:text-[50px] font-bold text-azul-profundo tracking-tight text-balance">
              CREA conecta todo lo que tu empresa necesita para <span className="text-verde-texto">funcionar mejor</span>.
            </h2>
          </div>

          <div className="crea-marquee-wrapper relative overflow-hidden py-2">
            {/* Difuminado lateral sutil */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 bg-gradient-to-r from-light-surface to-transparent" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 bg-gradient-to-l from-light-surface to-transparent" aria-hidden="true"></div>

            <div className="crea-marquee-track-slow">
              {/* Conjunto principal */}
              <div className="flex items-stretch gap-5 pr-5 shrink-0">
                {/* 01. Dirección empresarial */}
                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/crea_hero_director.webp" alt="Dirección empresarial: estrategia y liderazgo" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55" aria-hidden="true"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}} aria-hidden="true">explore</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Dirección empresarial
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Estrategia y liderazgo.
                    </p>
                  </div>
                </div>

                {/* 02. Gestión financiera */}
                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/crea_prob_finanzas.webp" alt="Gestión financiera: control y rentabilidad" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55" aria-hidden="true"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}} aria-hidden="true">account_balance</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Gestión financiera
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Control y rentabilidad.
                    </p>
                  </div>
                </div>

                {/* 03. Gestión comercial */}
                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/servicio_marketing.webp" alt="Gestión comercial: marketing y ventas" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55" aria-hidden="true"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}} aria-hidden="true">trending_up</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Gestión comercial
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Marketing y ventas.
                    </p>
                  </div>
                </div>

                {/* 04. Gestión operativa */}
                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/crea_prob_operacion.webp" alt="Gestión operativa: procesos y productividad" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55" aria-hidden="true"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}} aria-hidden="true">settings</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Gestión operativa
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Procesos y productividad.
                    </p>
                  </div>
                </div>

                {/* 05. Tecnología e IA */}
                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/servicio_tecnologia.webp" alt="Tecnología e inteligencia artificial: automatización e integración" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55" aria-hidden="true"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}} aria-hidden="true">memory</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Tecnología e IA
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Automatización e integración.
                    </p>
                  </div>
                </div>
              </div>

              {/* Conjunto duplicado para bucle continuo sin cortes */}
              <div className="flex items-stretch gap-5 pr-5 shrink-0" aria-hidden="true">
                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/crea_hero_director.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}}>explore</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Dirección empresarial
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Estrategia y liderazgo.
                    </p>
                  </div>
                </div>

                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/crea_prob_finanzas.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}}>account_balance</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Gestión financiera
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Control y rentabilidad.
                    </p>
                  </div>
                </div>

                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/servicio_marketing.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}}>trending_up</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Gestión comercial
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Marketing y ventas.
                    </p>
                  </div>
                </div>

                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/crea_prob_operacion.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}}>settings</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Gestión operativa
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Procesos y productividad.
                    </p>
                  </div>
                </div>

                <div className="w-[230px] sm:w-[250px] shrink-0 group relative overflow-hidden bg-azul-profundo border border-white/15 border-t-4 border-t-verde-acento min-h-[360px] md:min-h-[390px] flex flex-col items-center justify-center text-center px-6 py-12 shadow-xl">
                  <img src="/stitch-v2/images/servicio_tecnologia.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-azul-profundo/55"></div>
                  <div className="relative flex flex-col items-center gap-3.5">
                    <span className="material-symbols-outlined text-[52px] text-white" style={{"fontVariationSettings":"'wght' 250"}}>memory</span>
                    <h3 className="font-display text-[22px] xl:text-[24px] font-bold text-white leading-snug min-h-[3.5rem] flex items-center justify-center">
                      Tecnología e IA
                    </h3>
                    <p className="font-body text-base xl:text-[17px] text-white/90 leading-snug">
                      Automatización e integración.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4 DEBAJO DEL HERO: METODOLOGÍA DE IMPLEMENTACIÓN (AZUL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24 lg:py-28">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-14 lg:gap-16">

          {/* Titular protagonista (sin antetítulos) */}
          <div className="max-w-4xl mx-auto text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-[32px] leading-[1.12] md:text-[40px] lg:text-[44px] font-bold text-white tracking-tight text-balance">
              Este es el <span className="text-white/90">proceso</span> para construir una empresa autónoma y escalable con el método <span className="text-verde-acento">CREA</span>.
            </h2>
          </div>

          {/* Línea de tiempo vertical alternada Desktop */}
          <div className="hidden md:block relative">
            {/* Eje vertical central */}
            <div className="absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-[1.5px] bg-white/25" aria-hidden="true"></div>

            <div className="flex flex-col gap-12">

              {/* Etapa 01: Tarjeta izquierda / Título derecha */}
              <div className="grid grid-cols-12 items-center relative">
                <div className="col-span-5 bg-white text-light-on-surface p-8 shadow-md border border-white/15 flex flex-col gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-azul-principal flex items-center justify-center relative">
                    <span className="w-12 h-12 rounded-full bg-azul-profundo text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">search</span>
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-verde-acento absolute -top-0.5 right-1" aria-hidden="true"></span>
                  </div>
                  <p className="font-body text-base text-slate-600 leading-relaxed">
                    Conocemos la situación de tu empresa e identificamos oportunidades de mejora.
                  </p>
                </div>
                <div className="col-span-2 flex justify-center relative z-10">
                  <span className="w-10 h-10 rounded-full bg-verde-acento text-azul-profundo font-display text-sm font-bold flex items-center justify-center shadow">01</span>
                </div>
                <div className="col-span-5 pl-2">
                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    Diagnóstico empresarial
                  </h3>
                </div>
              </div>

              {/* Etapa 02: Título izquierda / Tarjeta derecha */}
              <div className="grid grid-cols-12 items-center relative">
                <div className="col-span-5 pr-2 text-right">
                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    Diseño del sistema de gestión
                  </h3>
                </div>
                <div className="col-span-2 flex justify-center relative z-10">
                  <span className="w-10 h-10 rounded-full bg-azul-profundo border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow">02</span>
                </div>
                <div className="col-span-5 bg-white text-light-on-surface p-8 shadow-md border border-white/15 flex flex-col gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-azul-principal flex items-center justify-center relative">
                    <span className="w-12 h-12 rounded-full bg-azul-profundo text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">architecture</span>
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-verde-acento absolute -top-0.5 right-1" aria-hidden="true"></span>
                  </div>
                  <p className="font-body text-base text-slate-600 leading-relaxed">
                    Diseñamos una estructura de gestión adaptada a las necesidades de tu empresa.
                  </p>
                </div>
              </div>

              {/* Etapa 03: Tarjeta izquierda / Título derecha */}
              <div className="grid grid-cols-12 items-center relative">
                <div className="col-span-5 bg-white text-light-on-surface p-8 shadow-md border border-white/15 flex flex-col gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-azul-principal flex items-center justify-center relative">
                    <span className="w-12 h-12 rounded-full bg-azul-profundo text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">edit_note</span>
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-verde-acento absolute -top-0.5 right-1" aria-hidden="true"></span>
                  </div>
                  <p className="font-body text-base text-slate-600 leading-relaxed">
                    Acompañamos la incorporación de procesos, herramientas y nuevas formas de trabajo.
                  </p>
                </div>
                <div className="col-span-2 flex justify-center relative z-10">
                  <span className="w-10 h-10 rounded-full bg-verde-acento text-azul-profundo font-display text-sm font-bold flex items-center justify-center shadow">03</span>
                </div>
                <div className="col-span-5 pl-2">
                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    Implementación y transformación
                  </h3>
                </div>
              </div>

              {/* Etapa 04: Título izquierda / Tarjeta derecha */}
              <div className="grid grid-cols-12 items-center relative">
                <div className="col-span-5 pr-2 text-right">
                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    Seguimiento y control
                  </h3>
                </div>
                <div className="col-span-2 flex justify-center relative z-10">
                  <span className="w-10 h-10 rounded-full bg-azul-profundo border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow">04</span>
                </div>
                <div className="col-span-5 bg-white text-light-on-surface p-8 shadow-md border border-white/15 flex flex-col gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-azul-principal flex items-center justify-center relative">
                    <span className="w-12 h-12 rounded-full bg-azul-profundo text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">task_alt</span>
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-verde-acento absolute -top-0.5 right-1" aria-hidden="true"></span>
                  </div>
                  <p className="font-body text-base text-slate-600 leading-relaxed">
                    Revisamos los avances y utilizamos indicadores para evaluar el funcionamiento de la gestión.
                  </p>
                </div>
              </div>

              {/* Etapa 05: Tarjeta izquierda / Título derecha */}
              <div className="grid grid-cols-12 items-center relative">
                <div className="col-span-5 bg-white text-light-on-surface p-8 shadow-md border border-white/15 flex flex-col gap-4">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-azul-principal flex items-center justify-center relative">
                    <span className="w-12 h-12 rounded-full bg-azul-profundo text-white flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">trending_up</span>
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-verde-acento absolute -top-0.5 right-1" aria-hidden="true"></span>
                  </div>
                  <p className="font-body text-base text-slate-600 leading-relaxed">
                    Fortalecemos la estructura y las capacidades del equipo para mejorar la autonomía empresarial.
                  </p>
                </div>
                <div className="col-span-2 flex justify-center relative z-10">
                  <span className="w-10 h-10 rounded-full bg-verde-acento text-azul-profundo font-display text-sm font-bold flex items-center justify-center shadow">05</span>
                </div>
                <div className="col-span-5 pl-2">
                  <h3 className="font-display text-2xl font-bold text-white leading-snug">
                    Consolidación y autonomía
                  </h3>
                </div>
              </div>

            </div>
          </div>

          {/* Línea de tiempo vertical en Móvil */}
          <div className="md:hidden relative border-l-2 border-white/30 pl-6 ml-3 flex flex-col gap-6">
            <article className="relative bg-white text-light-on-surface p-6 shadow-sm border border-white/15 flex flex-col gap-2">
              <span className="absolute -left-[35px] top-6 w-4 h-4 rounded-full bg-verde-acento border-2 border-white"></span>
              <span className="font-display text-xs font-bold tracking-widest text-verde-texto">01</span>
              <h3 className="font-display text-lg font-bold text-azul-profundo">Diagnóstico empresarial</h3>
              <p className="font-body text-sm text-slate-600">Conocemos la situación de tu empresa e identificamos oportunidades de mejora.</p>
            </article>

            <article className="relative bg-white text-light-on-surface p-6 shadow-sm border border-white/15 flex flex-col gap-2">
              <span className="absolute -left-[35px] top-6 w-4 h-4 rounded-full bg-azul-profundo border-2 border-white"></span>
              <span className="font-display text-xs font-bold tracking-widest text-azul-principal">02</span>
              <h3 className="font-display text-lg font-bold text-azul-profundo">Diseño del sistema de gestión</h3>
              <p className="font-body text-sm text-slate-600">Diseñamos una estructura de gestión adaptada a las necesidades de tu empresa.</p>
            </article>

            <article className="relative bg-white text-light-on-surface p-6 shadow-sm border border-white/15 flex flex-col gap-2">
              <span className="absolute -left-[35px] top-6 w-4 h-4 rounded-full bg-verde-acento border-2 border-white"></span>
              <span className="font-display text-xs font-bold tracking-widest text-verde-texto">03</span>
              <h3 className="font-display text-lg font-bold text-azul-profundo">Implementación y transformación</h3>
              <p className="font-body text-sm text-slate-600">Acompañamos la incorporación de procesos, herramientas y nuevas formas de trabajo.</p>
            </article>

            <article className="relative bg-white text-light-on-surface p-6 shadow-sm border border-white/15 flex flex-col gap-2">
              <span className="absolute -left-[35px] top-6 w-4 h-4 rounded-full bg-azul-profundo border-2 border-white"></span>
              <span className="font-display text-xs font-bold tracking-widest text-azul-principal">04</span>
              <h3 className="font-display text-lg font-bold text-azul-profundo">Seguimiento y control</h3>
              <p className="font-body text-sm text-slate-600">Revisamos los avances y utilizamos indicadores para evaluar el funcionamiento de la gestión.</p>
            </article>

            <article className="relative bg-white text-light-on-surface p-6 shadow-sm border border-white/15 flex flex-col gap-2">
              <span className="absolute -left-[35px] top-6 w-4 h-4 rounded-full bg-verde-acento border-2 border-white"></span>
              <span className="font-display text-xs font-bold tracking-widest text-verde-texto">05</span>
              <h3 className="font-display text-lg font-bold text-azul-profundo">Consolidación y autonomía</h3>
              <p className="font-body text-sm text-slate-600">Fortalecemos la estructura y las capacidades del equipo para mejorar la autonomía empresarial.</p>
            </article>
          </div>

        </div>
      </section>

      {/* 8. CIERRE COMERCIAL Y FORMULARIO DE ASESORÍA (BLANCO) */}
      <section id="formulario-crea" className="bg-light-surface text-light-on-surface py-16 md:py-24 lg:py-28 border-t border-light-outline-variant scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Columna izquierda: Mensaje breve y directo */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="font-display text-[36px] leading-tight md:text-[42px] lg:text-[48px] font-bold text-azul-profundo tracking-tight text-balance">
                Hablemos de <span className="text-verde-texto">tu empresa</span>.
              </h2>

              <p className="font-body text-lg md:text-xl leading-relaxed text-light-on-surface-variant text-pretty">
                Cuéntanos qué necesitas mejorar. Conversemos sobre cómo CREA puede ayudarte.
              </p>

              <p className="font-display text-lg font-bold text-azul-profundo text-pretty">
                Tu crecimiento comienza con una mejor gestión.
              </p>
            </div>

            {/* Columna derecha: Formulario protagonista */}
            <div className="lg:col-span-7">
              <form action="#formulario-crea" method="post" className="bg-white border border-slate-200 border-t-4 border-t-verde-acento rounded-sm p-7 sm:p-9 md:p-10 shadow-xl flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="crea-nombre" className="font-body text-sm font-semibold text-azul-profundo">
                      Nombre y apellido
                    </label>
                    <input id="crea-nombre" name="nombre" type="text" required placeholder="Ej. Carlos Mendoza" className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 font-body text-base text-azul-profundo placeholder:text-slate-400 focus:border-azul-principal focus:outline-none focus:ring-1 focus:ring-azul-principal"  autoComplete="name" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="crea-empresa" className="font-body text-sm font-semibold text-azul-profundo">
                      Empresa
                    </label>
                    <input id="crea-empresa" name="empresa" type="text" required placeholder="Nombre de tu empresa" className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 font-body text-base text-azul-profundo placeholder:text-slate-400 focus:border-azul-principal focus:outline-none focus:ring-1 focus:ring-azul-principal"  autoComplete="organization" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="crea-cargo" className="font-body text-sm font-semibold text-azul-profundo">
                      Cargo
                    </label>
                    <input id="crea-cargo" name="cargo" type="text" required placeholder="Ej. Gerente general" className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 font-body text-base text-azul-profundo placeholder:text-slate-400 focus:border-azul-principal focus:outline-none focus:ring-1 focus:ring-azul-principal" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="crea-whatsapp" className="font-body text-sm font-semibold text-azul-profundo">
                      Número de WhatsApp
                    </label>
                    <input id="crea-whatsapp" name="whatsapp" type="tel" required placeholder="+51 999 999 999" className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 font-body text-base text-azul-profundo placeholder:text-slate-400 focus:border-azul-principal focus:outline-none focus:ring-1 focus:ring-azul-principal"  autoComplete="tel" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="crea-correo" className="font-body text-sm font-semibold text-azul-profundo">
                    Correo electrónico
                  </label>
                  <input id="crea-correo" name="correo" type="email" required placeholder="nombre@tuempresa.com" className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 font-body text-base text-azul-profundo placeholder:text-slate-400 focus:border-azul-principal focus:outline-none focus:ring-1 focus:ring-azul-principal"  autoComplete="email" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="crea-desafio" className="font-body text-sm font-semibold text-azul-profundo">
                    Principal desafío de tu empresa
                  </label>
                  <textarea id="crea-desafio" name="desafio" rows={4} required placeholder="Cuéntanos brevemente qué buscas ordenar o mejorar..." className="w-full rounded-sm border border-slate-300 bg-white px-4 py-3 font-body text-base text-azul-profundo placeholder:text-slate-400 focus:border-azul-principal focus:outline-none focus:ring-1 focus:ring-azul-principal resize-y"></textarea>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <button type="submit" data-design-component="button-primary" className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center rounded-sm bg-azul-principal text-white px-9 py-4 font-display text-sm md:text-base font-bold uppercase tracking-wider shadow-md transition-colors duration-state-change hover:bg-azul-profundo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-principal">
                    SOLICITAR ASESORÍA
                  </button>
                  <div id="crea-form-feedback" className="hidden rounded-lg bg-verde-suave border border-[#42AA34] p-4 flex items-start gap-2.5 text-azul-profundo font-body text-sm font-medium" role="status" aria-live="polite">
                    <span className="material-symbols-outlined text-xl text-verde-texto shrink-0" aria-hidden="true">check_circle</span>
                    <span>¡Gracias por contactarnos! Hemos recibido tus datos y un asesor de Expándete Más se contactará contigo pronto.</span>
                  </div>
                </div>
              </form>
              <div id="crea-form-toast" role="status" aria-live="polite" className="hidden fixed bottom-6 right-6 z-50 max-w-sm bg-azul-profundo text-white px-5 py-4 rounded-lg shadow-2xl border border-verde-acento">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-xl text-verde-acento shrink-0" aria-hidden="true">check_circle</span>
                  <p className="font-body text-sm leading-snug">¡Gracias por contactarnos! Un asesor de Expándete Más se contactará contigo pronto.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES (AZUL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">

          <div className="text-center flex flex-col gap-2">
            <h2 className="font-display text-[28px] leading-tight md:text-[36px] lg:text-[40px] font-bold text-white tracking-tight">
              PREGUNTAS FRECUENTES
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            <details className="group rounded-xl border border-white/15 bg-white text-light-on-surface px-6 py-4 shadow-sm" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Qué es CREA y cómo ayuda a ordenar mi empresa?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                CREA es nuestro servicio de gestión empresarial enfocado en estructurar procesos, roles, indicadores y control financiero para que tu negocio deje de depender solo de ti y funcione con orden y previsibilidad.
              </p>
            </details>

            <details className="group rounded-xl border border-white/15 bg-white text-light-on-surface px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Para qué tipo o tamaño de empresas está diseñado?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Está pensado para pequeñas y medianas empresas en crecimiento que ya venden de forma constante, pero sienten desorden operativo, falta de seguimiento o sobrecarga en la dirección del negocio.
              </p>
            </details>

            <details className="group rounded-xl border border-white/15 bg-white text-light-on-surface px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Cómo se realiza el acompañamiento durante el proceso?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Trabajamos mediante sesiones prácticas de diagnóstico, diseño de herramientas de gestión y seguimiento continuo con la gerencia y el equipo clave para asegurar que cada mejora se aplique en el día a día.
              </p>
            </details>

            <details className="group rounded-xl border border-white/15 bg-white text-light-on-surface px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿En cuánto tiempo se percibe mayor orden y control?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Desde las primeras semanas definimos prioridades claras, responsabilidades por área e indicadores básicos de seguimiento para que tomes decisiones con información real y oportuna.
              </p>
            </details>

            <details className="group rounded-xl border border-white/15 bg-white text-light-on-surface px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base md:text-lg font-bold text-azul-profundo">
                <span>¿Cómo solicito una asesoría inicial?</span>
                <span className="material-symbols-outlined text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-sm md:text-base text-slate-600 leading-relaxed">
                Completa el formulario de esta página contándonos el principal desafío de tu empresa. Nuestro equipo se comunicará contigo para coordinar una reunión de evaluación.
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
              <li><Link href="/impulso-comercial" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Impulso Comercial</Link></li>
              <li><Link href="/sitios-web" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Sitios Web</Link></li>
              <li><Link href="/tiendas-en-linea" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Tiendas en Línea</Link></li>
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">CREA — Gestión Empresarial</a></li>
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

  {/* Aviso discreto para botón preparado sin URL ficticia */}
  <div id="route-notice" role="status" aria-live="polite" className="hidden fixed bottom-6 right-6 z-50 max-w-sm bg-azul-profundo text-light-on-secondary px-gutter-lg py-gutter-md rounded-md shadow-lg border border-azul-principal">
    <div className="flex items-start gap-gutter-sm">
      <span className="material-symbols-outlined text-xl text-verde-acento shrink-0" aria-hidden="true">check_circle</span>
      <p id="route-notice-text" data-design-text-token="body-sm" className="font-body text-body-sm"></p>
    </div>
  </div>
    </StitchPageShell>
  );
}
