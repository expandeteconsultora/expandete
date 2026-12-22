/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function CapacitacionesAfinaPage() {
  return (
    <StitchPageShell page="capacitaciones-afina">
<div className="min-h-screen flex flex-col">

    {/* HEADER OFICIAL */}
    

    <main className="flex-1 flex flex-col">

      {/* 1. HERO PRINCIPAL (BLANCO) */}
      <section className="w-full bg-light-surface text-light-on-surface py-14 md:py-20 border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            
            <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-azul-principal tracking-tight text-balance">
              Tu equipo tiene potencial. Ayúdalo a dar lo mejor.
            </h1>
            <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Talleres presenciales a medida .Evaluamos el nivel de tu equipo y armamos el plan exacto para mejorar su desempeño y los resultados de tu empresa.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a href="#cotizar-afina" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-azul-principal text-white font-label text-label-lg font-semibold tracking-wide hover:bg-azul-profundo hover:text-white transition-colors duration-state-change shadow-sm">
                <span data-design-text-token="label-lg">Agendar reunión</span>
              </a>
              <a href="#programas" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-azul-principal text-white font-label text-label-lg font-semibold tracking-wide hover:bg-azul-profundo transition-colors duration-state-change shadow-sm">
                <span data-design-text-token="label-lg">Ver programas</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-lg">
              <img src="/stitch-v2/uploads/afina-1-9a49af.webp" alt="AFINA — Manos entregando una bombilla encendida como símbolo de capacitación, impulso del talento y transferencia de conocimiento en el equipo" className="w-full aspect-[4/3] object-cover object-center" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROGRAMAS DE FORMACIÓN (AZUL CORPORATIVO) */}
      <section id="programas" className="w-full bg-azul-principal text-white py-16 md:py-24 scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Programas de formación presencial
            </h2>
            <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-white/85 text-pretty">
              Armamos tu programa según tus necesidades y lo que buscas lograr. Comenzamos con un diagnóstico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Programa 1: Ventas */}
            <article className="rounded-lg border border-white/15 bg-light-surface text-light-on-surface overflow-hidden flex flex-col shadow-lg hover:border-verde-acento/60 transition-colors duration-hover-card">
              <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/uploads/afina-1-1-0c98b6.webp" alt="Conversación de WhatsApp mostrando el proceso desde la consulta inicial del cliente hasta el cierre de la venta" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col gap-3">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-azul-principal">
                  De la consulta al cierre
                </h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Convierte más cotizaciones en ventas cerradas sin perder clientes por falta de seguimiento.
                </p>
              </div>
            </article>

            {/* Programa 2: Servicio y fidelización */}
            <article className="rounded-lg border border-white/15 bg-light-surface text-light-on-surface overflow-hidden flex flex-col shadow-lg hover:border-verde-acento/60 transition-colors duration-hover-card">
              <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/images/afina_taller_servicio.webp" alt="Taller presencial de servicio al cliente y experiencia memorable" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col gap-3">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-azul-principal">
                  Construyendo experiencias memorables
                </h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Logra clientes que vuelvan, te recomienden y elijan tu atención frente a la competencia.
                </p>
              </div>
            </article>

            {/* Programa 3: Gestión de equipos */}
            <article className="rounded-lg border border-white/15 bg-light-surface text-light-on-surface overflow-hidden flex flex-col shadow-lg hover:border-verde-acento/60 transition-colors duration-hover-card">
              <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/images/afina_taller_equipos.webp" alt="Taller presencial de comunicación interna y coordinación de equipos" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col gap-3">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-azul-principal">
                  De la comunicación a la acción
                </h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Ordena tus áreas para que cumplan acuerdos, eviten errores repetidos y trabajen con claridad.
                </p>
              </div>
            </article>

            {/* Programa 4: Liderazgo y cultura */}
            <article className="rounded-lg border border-white/15 bg-light-surface text-light-on-surface overflow-hidden flex flex-col shadow-lg hover:border-verde-acento/60 transition-colors duration-hover-card">
              <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/images/afina_taller_liderazgo.webp" alt="Taller presencial de liderazgo práctico y cultura organizacional" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col gap-3">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-azul-principal">
                  El ADN de un gran equipo
                </h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Forma lideres  que guíen con firmeza y ordenen el día a día sin depender de ti en todo.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. CÓMO ARMAMOS TU PROGRAMA (BLANCO) */}
      <section className="w-full bg-light-surface text-light-on-surface py-20 md:py-28 border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-14">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight text-balance">
              Cómo armamos tu programa
            </h2>
            <p data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              Primero medimos tu nivel. Luego definimos tus sesiones.
            </p>
          </div>

          <div className="afina-marquee-viewport relative overflow-hidden py-3">
            {/* Conector horizontal en escritorio */}
            <div className="hidden lg:block absolute top-40 inset-x-0 h-0.5 bg-azul-principal/20 z-0" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-10 md:w-16 bg-gradient-to-r from-light-surface to-transparent z-20" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-10 md:w-16 bg-gradient-to-l from-light-surface to-transparent z-20" aria-hidden="true"></div>

            <div className="afina-marquee-track relative z-10">
              {/* Set principal */}
              <div className="flex items-start gap-8 md:gap-12 pr-8 md:pr-12">
                {/* 1 */}
                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/sitios_proc_reunion.webp" alt="Empresaria respondiendo datos iniciales para evaluar el nivel de su equipo" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">1</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 data-design-text-token="headline-sm" className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Diagnóstico inicial
                    </h3>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Evaluamos a tu equipo antes de empezar.
                    </p>
                  </div>
                </article>

                {/* 2 */}
                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/crea_organizada_peru.webp" alt="Equipo revisando metas y definiendo el plan de sesiones a medida" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">2</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 data-design-text-token="headline-sm" className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Plan a medida
                    </h3>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Definimos cuántas sesiones necesitas.
                    </p>
                  </div>
                </article>

                {/* 3 */}
                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/cultura_talleres.webp" alt="Colaboradores participando en talleres presenciales prácticos" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">3</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 data-design-text-token="headline-sm" className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Talleres en práctica
                    </h3>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Sesiones presenciales con casos de tu negocio.
                    </p>
                  </div>
                </article>

                {/* 4 */}
                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/crea_hero_peru_reunion.webp" alt="Equipo logrando mejores resultados y orden operativo en su empresa" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">4</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 data-design-text-token="headline-sm" className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Impacto en tu negocio
                    </h3>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Más cierres, mejor atención y orden diario.
                    </p>
                  </div>
                </article>
              </div>

              {/* Set duplicado para bucle continuo */}
              <div className="flex items-start gap-8 md:gap-12 pr-8 md:pr-12" aria-hidden="true">
                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/sitios_proc_reunion.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">1</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Diagnóstico inicial
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Evaluamos a tu equipo antes de empezar.
                    </p>
                  </div>
                </article>

                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/crea_organizada_peru.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">2</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Plan a medida
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Definimos cuántas sesiones necesitas.
                    </p>
                  </div>
                </article>

                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/cultura_talleres.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">3</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Talleres en práctica
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Sesiones presenciales con casos de tu negocio.
                    </p>
                  </div>
                </article>

                <article className="w-[280px] sm:w-[320px] shrink-0 flex flex-col items-center text-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-64 h-80 rounded-xl overflow-hidden border-4 border-white ring-2 ring-azul-principal shadow-lg bg-white">
                      <img src="/stitch-v2/images/crea_hero_peru_reunion.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-3 -right-3 z-10 w-10 h-10 rounded-full bg-azul-principal border-2 border-white text-white font-display text-base font-bold flex items-center justify-center shadow-md tabular-nums">4</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <h3 className="font-headline text-lg md:text-xl font-bold text-azul-principal leading-snug">
                      Impacto en tu negocio
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed max-w-xs">
                      Más cierres, mejor atención y orden diario.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a href="#cotizar-afina" className="inline-flex items-center justify-center px-8 py-4 rounded bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo transition-colors duration-state-change shadow-sm">
              <span>Agendar reunión</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. FORMULARIO DE AGENDAMIENTO (AZUL CORPORATIVO) */}
      <section id="cotizar-afina" className="w-full bg-azul-principal text-white py-16 md:py-24 scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Agenda tu reunión de claridad
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-white/85 leading-relaxed">
              Déjanos tus datos para coordinar una reunión y definir la mejor ruta para tu equipo.
            </p>
            <div className="rounded-lg border border-white/20 bg-azul-profundo p-6 flex flex-col gap-3.5">
              <p className="font-headline text-base md:text-lg font-bold text-white">
                Conversemos sobre:
              </p>
              <ul className="flex flex-col gap-2.5 font-body text-base md:text-[17px] text-white leading-snug">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Las áreas que tu empresa necesita fortalecer</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Cómo funciona nuestro diagnóstico y plan a medida</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-xl text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Alcance, fechas y propuesta de inversión</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form id="afina-form" className="rounded-lg border border-white/20 bg-light-surface text-light-on-surface p-6 md:p-8 shadow-xl flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-azul-principal">1. ¿Qué área te urge reforzar hoy?</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Área prioritaria">
                  <label className="cursor-pointer">
                    <input type="radio" name="area" value="ventas" className="peer sr-only" defaultChecked />
                    <span className="block rounded border border-light-outline-variant bg-white px-4 py-2.5 font-body text-body-sm text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      Ventas y cierres
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="area" value="servicio" className="peer sr-only" />
                    <span className="block rounded border border-light-outline-variant bg-white px-4 py-2.5 font-body text-body-sm text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      Atención al cliente
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="area" value="equipos" className="peer sr-only" />
                    <span className="block rounded border border-light-outline-variant bg-white px-4 py-2.5 font-body text-body-sm text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      Coordinación interna
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="area" value="liderazgo" className="peer sr-only" />
                    <span className="block rounded border border-light-outline-variant bg-white px-4 py-2.5 font-body text-body-sm text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      Liderazgo de jefes
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-azul-principal">2. ¿Cuántos colaboradores son?</span>
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5" role="group" aria-label="Cantidad de colaboradores">
                  <label className="cursor-pointer">
                    <input type="radio" name="participantes" value="4-8" className="peer sr-only" defaultChecked />
                    <span className="block text-center rounded border border-light-outline-variant bg-white px-2 sm:px-3 py-2.5 font-body text-body-sm whitespace-nowrap text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      4 a 8
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="participantes" value="9-15" className="peer sr-only" />
                    <span className="block text-center rounded border border-light-outline-variant bg-white px-2 sm:px-3 py-2.5 font-body text-body-sm whitespace-nowrap text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      9 a 15
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input type="radio" name="participantes" value="16+" className="peer sr-only" />
                    <span className="block text-center rounded border border-light-outline-variant bg-white px-2 sm:px-3 py-2.5 font-body text-body-sm whitespace-nowrap text-light-on-surface peer-checked:border-azul-principal peer-checked:bg-azul-suave peer-checked:text-azul-principal peer-checked:font-semibold transition-colors">
                      Más de 15
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="afina-reto" className="font-label text-label-sm text-azul-principal">3. ¿Cuál es el principal reto hoy?</label>
                <select id="afina-reto" name="reto" className="rounded border-light-outline-variant bg-white font-body text-body-md text-light-on-surface focus:border-azul-principal focus:ring-azul-principal">
                  <option value="ventas_seguimiento">Se pierden cotizaciones por falta de seguimiento</option>
                  <option value="ventas_objeciones">Les cuesta defender el precio y cerrar la venta</option>
                  <option value="ventas_prospeccion">Dependen solo de clientes que llegan solos</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="afina-nombre" className="font-label text-label-sm text-azul-principal">Tu nombre</label>
                  <input id="afina-nombre" name="nombre" type="text" required placeholder="Ej. Carlos Mendoza" className="rounded border-light-outline-variant bg-white font-body text-body-md text-light-on-surface focus:border-azul-principal focus:ring-azul-principal"  autoComplete="name" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="afina-puesto" className="font-label text-label-sm text-azul-principal">Tu puesto en la empresa</label>
                  <select id="afina-puesto" name="puesto" required className="rounded border-light-outline-variant bg-white font-body text-body-md text-light-on-surface focus:border-azul-principal focus:ring-azul-principal">
                    <option value="fundador">Fundador</option>
                    <option value="gerente">Gerente</option>
                    <option value="administrador">Administrador</option>
                    <option value="jefe_area">Jefe de área</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="afina-empresa" className="font-label text-label-sm text-azul-principal">Empresa</label>
                  <input id="afina-empresa" name="empresa" type="text" required placeholder="Tu negocio" className="rounded border-light-outline-variant bg-white font-body text-body-md text-light-on-surface focus:border-azul-principal focus:ring-azul-principal"  autoComplete="organization" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="afina-whatsapp" className="font-label text-label-sm text-azul-principal">WhatsApp</label>
                  <input id="afina-whatsapp" name="whatsapp" type="tel" required placeholder="999 000 000" className="rounded border-light-outline-variant bg-white font-body text-body-md text-light-on-surface focus:border-azul-principal focus:ring-azul-principal"  autoComplete="tel" />
                </div>
              </div>

              <button type="submit" className="w-full inline-flex items-center justify-center px-7 py-4 rounded bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo hover:text-white transition-colors duration-state-change shadow-sm">
                <span>Enviar datos y agendar reunión</span>
              </button>

              <p id="afina-feedback" className="hidden rounded bg-verde-suave border border-verde-acento/40 px-4 py-3 font-body text-body-sm text-verde-texto font-medium">
                ¡Listo! Recibimos tus datos. Te escribiremos por WhatsApp para coordinar la reunión y definir la propuesta para tu empresa en la región San Martín.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 5. PREGUNTAS FRECUENTES (BLANCO) */}
      <section className="w-full bg-light-surface text-light-on-surface py-16 md:py-24 border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
          <div className="text-center flex flex-col gap-2">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            <details className="group rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-4 shadow-sm" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-base md:text-lg font-semibold text-azul-principal">
                <span>¿Los talleres son presenciales en la región San Martín?</span>
                <span className="material-symbols-outlined text-xl text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-sm md:text-body-md text-light-on-surface-variant leading-relaxed">
                Sí. En esta etapa todos los talleres de AFINA se realizan de manera presencial en la región San Martín para trabajar directamente con tu equipo mediante dinámicas y casos reales.
              </p>
            </details>

            <details className="group rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-base md:text-lg font-semibold text-azul-principal">
                <span>¿Pueden dictar el taller dentro de nuestra propia empresa?</span>
                <span className="material-symbols-outlined text-xl text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-sm md:text-body-md text-light-on-surface-variant leading-relaxed">
                Sí. Podemos ir a tus instalaciones si cuentas con un espacio cómodo para tu equipo, o coordinar el taller en una sala equipada en la región San Martín.
              </p>
            </details>

            <details className="group rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-base md:text-lg font-semibold text-azul-principal">
                <span>¿Cuántas personas pueden participar por taller?</span>
                <span className="material-symbols-outlined text-xl text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-sm md:text-body-md text-light-on-surface-variant leading-relaxed">
                Trabajamos con grupos pequeños desde 4 colaboradores hasta equipos completos de 20 o más personas, dividiendo por áreas cuando es necesario para mantener la práctica personalizada.
              </p>
            </details>

            <details className="group rounded-lg border border-light-outline-variant bg-light-surface-container-low px-6 py-4 shadow-sm">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-base md:text-lg font-semibold text-azul-principal">
                <span>¿Se adaptan los ejemplos y ejercicios a nuestro rubro?</span>
                <span className="material-symbols-outlined text-xl text-verde-texto transition-transform duration-200 group-open:rotate-180 shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-sm md:text-body-md text-light-on-surface-variant leading-relaxed">
                Totalmente. Antes de la sesión realizamos una breve reunión de diagnóstico para conocer tus productos, tipo de clientes y retos actuales, y así preparar ejercicios aplicables a tu negocio.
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
              <li><Link href="/crea" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">CREA — Gestión Empresarial</Link></li>
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">AFINA — Capacitación</a></li>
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
    </StitchPageShell>
  );
}
