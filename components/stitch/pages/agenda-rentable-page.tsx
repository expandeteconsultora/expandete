/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function AgendaRentablePage() {
  return (
    <StitchPageShell page="agenda-rentable">
<div className="min-h-screen flex flex-col">

    {/* NAVEGACIÓN PRINCIPAL */}
    

    <main className="flex-1">

      {/* 2. HERO – PRESENTACIÓN DEL SERVICIO (BLANCO) */}
      <section className="bg-[#FFFFFF] text-light-on-surface py-12 md:py-16 lg:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Columna izquierda */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg font-bold text-[#164A87] tracking-tight text-balance max-w-xl">
                LLENA TU AGENDA CON MÁS CLIENTES.
              </h1>

              <p className="font-body text-base md:text-lg text-slate-600 leading-relaxed text-pretty max-w-lg">
                Atrae nuevos clientes y automatiza tus reservas con publicidad digital.</p>

              <div className="pt-2">
                <a href="#planes" className="smooth-scroll-btn inline-flex items-center justify-center rounded-sm bg-[#164A87] text-white px-8 py-4 font-label text-label-lg font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-[#0B2C5C] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164A87]">
                  QUIERO UNA AGENDA RENTABLE
                </a>
              </div>
            </div>

            {/* Columna derecha */}
            <div className="lg:col-span-6">
              <div className="relative w-full overflow-hidden rounded-xl shadow-lg bg-white border border-slate-200">
                <img src="/stitch-v2/uploads/servicio-84b565.webp" alt="Agenda y calendario de citas confirmadas con ícono de verificación en escritorio de oficina" className="block w-full h-auto aspect-[4/3] object-cover object-center" fetchPriority="high" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SECCIÓN – ¿PARA QUIÉN ES AGENDA RENTABLE? (AZUL) */}
      <section className="bg-[#164A87] text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">

          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-bold text-white tracking-tight text-balance">
              ¿TU EMPRESA TRABAJA CON CITAS O RESERVAS?
            </h2>
          </div>

          <div className="agenda-marquee-viewport relative overflow-hidden py-2">
            {/* Conector horizontal en escritorio */}
            <div className="hidden lg:block absolute top-32 inset-x-0 h-0.5 bg-white/30 z-0" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-[#164A87] to-transparent z-20" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-[#164A87] to-transparent z-20" aria-hidden="true"></div>

            <div className="agenda-marquee-track relative z-10">
              {/* Set principal */}
              <div className="flex items-start gap-8 md:gap-10 pr-8 md:pr-10">
                {/* Bloque 1 */}
                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-white/40 shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/uploads/1-3f1ef4.webp" alt="Clínicas, consultorios y centros médicos" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">SALUD Y ATENCIÓN ESPECIALIZADA</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Clínicas, consultorios y centros médicos.</p>
                  </div>
                </article>

                {/* Bloque 2 */}
                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-white/40 shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/uploads/2-f77f4d.webp" alt="Centros estéticos, nutrición y bienestar" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">ESTÉTICA Y BIENESTAR</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Centros estéticos, nutrición y bienestar.</p>
                  </div>
                </article>

                {/* Bloque 3 */}
                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-white/40 shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/uploads/3-874705.webp" alt="Asesorías, consultorías y servicios especializados" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">SERVICIOS PROFESIONALES</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Asesorías, consultorías y servicios especializados.</p>
                  </div>
                </article>

                {/* Bloque 4 */}
                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#42AA34] shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/uploads/4-5f7090.webp" alt="Turismo, hospedajes y servicios programados con reservas" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">EMPRESAS QUE TRABAJAN CON RESERVAS</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Turismo, hospedajes y otros servicios programados.</p>
                  </div>
                </article>
              </div>

              {/* Set duplicado para bucle continuo */}
              <div className="flex items-start gap-8 md:gap-10 pr-8 md:pr-10" aria-hidden="true">
                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-white/40 shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/uploads/1-3f1ef4.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">SALUD Y ATENCIÓN ESPECIALIZADA</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Clínicas, consultorios y centros médicos.</p>
                  </div>
                </article>

                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-white/40 shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/images/agenda_rubro_estetica.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">ESTÉTICA Y BIENESTAR</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Centros estéticos, nutrición y bienestar.</p>
                  </div>
                </article>

                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-white/40 shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/images/crea_hero_peru_reunion.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">SERVICIOS PROFESIONALES</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Asesorías, consultorías y servicios especializados.</p>
                  </div>
                </article>

                <article className="w-[240px] sm:w-[260px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#42AA34] shadow-md bg-white shrink-0">
                    <img src="/stitch-v2/images/agenda_rubro_reservas.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-bold text-white leading-snug">EMPRESAS QUE TRABAJAN CON RESERVAS</h3>
                    <p className="font-body text-body-sm text-white/85 max-w-xs">Turismo, hospedajes y otros servicios programados.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <p className="font-body text-body-sm text-white/85 text-center max-w-2xl mx-auto">
            Estos rubros son solo ejemplos: Agenda Rentable se adapta a cualquier empresa cuyo proceso comercial funcione mediante citas, consultas o reservas.
          </p>

        </div>
      </section>

      {/* 4. SECCIÓN – UN SISTEMA INTEGRADO PARA ATRAER Y AGENDAR CLIENTES (BLANCO) */}
      <section id="sistema" className="bg-[#FFFFFF] text-light-on-surface py-14 md:py-16 scroll-mt-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">

          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-bold text-[#164A87] tracking-tight text-balance">
              UN SISTEMA QUE CONECTA LA PUBLICIDAD CON TUS RESERVAS.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-slate-600 leading-relaxed text-pretty">
              Integramos publicidad, agendamiento y automatización para convertir oportunidades comerciales en citas.
            </p>
          </div>

          <div className="agenda-marquee-viewport relative overflow-hidden py-2">
            {/* Conector horizontal en escritorio */}
            <div className="hidden lg:block absolute top-32 inset-x-0 h-0.5 bg-[#164A87]/20 z-0" aria-hidden="true"></div>

            <div className="agenda-marquee-track-slow relative z-10">
              {/* Set principal */}
              <div className="flex items-start gap-8 md:gap-10 pr-8 md:pr-10">
                {/* ETAPA 1 */}
                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/uploads/imagen-1-2e1dc1.webp" alt="Planificación estratégica de campañas y objetivos comerciales" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">1</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">campaign</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 1</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">PLANIFICACIÓN ESTRATÉGICA</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      Definimos campañas y objetivos comerciales.
                    </p>
                  </div>
                </div>

                {/* ETAPA 2 */}
                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/uploads/imagen-2-a106a0.webp" alt="Producción publicitaria de videos y diseños" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">2</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">movie_edit</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 2</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">PRODUCCIÓN PUBLICITARIA</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      Creamos videos y diseños para atraer clientes.
                    </p>
                  </div>
                </div>

                {/* ETAPA 3 */}
                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/uploads/imagen-3-01bf47.webp" alt="Página de agendamiento para conversión en citas" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">3</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">calendar_month</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 3</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">CONVERSIÓN EN CITAS</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      Una página de agendamiento facilita las reservas.
                    </p>
                  </div>
                </div>

                {/* ETAPA 4 */}
                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/uploads/imagen-4-6f158a.webp" alt="Automatización por WhatsApp con inteligencia artificial" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">4</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">smart_toy</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 4</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">AUTOMATIZACIÓN POR WHATSAPP</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      La inteligencia artificial confirma y recuerda las citas.
                    </p>
                  </div>
                </div>

                {/* ETAPA 5 (Destacada como resultado final) */}
                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#42AA34] shadow-md bg-white">
                      <img src="/stitch-v2/uploads/imagen-5-63c795.webp" alt="Cliente llegando puntual a su cita confirmada" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#42AA34] border-2 border-white text-[#0B2C5C] font-display text-sm font-bold flex items-center justify-center shadow-md">5</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 rounded-lg bg-azul-suave/60 text-[#164A87] p-4 border border-[#42AA34] shadow-sm">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">event_available</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 5</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">CITA EFECTUADA</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      El cliente llega puntual y la atención se concreta.
                    </p>
                  </div>
                </div>
              </div>

              {/* Set duplicado para bucle continuo */}
              <div className="flex items-start gap-8 md:gap-10 pr-8 md:pr-10" aria-hidden="true">
                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/images/sistema_etapa1_estrategia.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">1</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">campaign</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 1</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">PLANIFICACIÓN ESTRATÉGICA</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      Definimos campañas y objetivos comerciales.
                    </p>
                  </div>
                </div>

                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/images/sistema_etapa2_produccion.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">2</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">movie_edit</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 2</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">PRODUCCIÓN PUBLICITARIA</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      Creamos videos y diseños para atraer clientes.
                    </p>
                  </div>
                </div>

                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/images/sistema_etapa3_agendamiento.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">3</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">calendar_month</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 3</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">CONVERSIÓN EN CITAS</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      Una página de agendamiento facilita las reservas.
                    </p>
                  </div>
                </div>

                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#164A87] shadow-md bg-white">
                      <img src="/stitch-v2/images/sistema_etapa4_whatsapp.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#164A87] border-2 border-white text-white font-display text-sm font-bold flex items-center justify-center shadow-sm">4</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">smart_toy</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 4</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">AUTOMATIZACIÓN POR WHATSAPP</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      La inteligencia artificial confirma y recuerda las citas.
                    </p>
                  </div>
                </div>

                <div className="w-[220px] sm:w-[240px] shrink-0 flex flex-col items-center text-center gap-4">
                  <div className="relative shrink-0">
                    <div className="w-44 h-64 rounded-xl overflow-hidden border-4 border-white ring-2 ring-[#42AA34] shadow-md bg-white">
                      <img src="/stitch-v2/uploads/imagen-5-63c795.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#42AA34] border-2 border-white text-[#0B2C5C] font-display text-sm font-bold flex items-center justify-center shadow-md">5</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 rounded-lg bg-azul-suave/60 text-[#164A87] p-4 border border-[#42AA34] shadow-sm">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">event_available</span>
                      <span className="font-label text-label-sm font-bold uppercase tracking-wider text-[#164A87]">Etapa 5</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">CITA EFECTUADA</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed max-w-xs">
                      El cliente llega puntual y la atención se concreta.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-[#164A87]">
            <span className="material-symbols-outlined text-lg text-[#42AA34]" aria-hidden="true">autorenew</span>
            <span className="font-body text-body-sm font-semibold tracking-wide">Optimización continua del proceso</span>
          </div>

        </div>
      </section>

      {/* 5. SECCIÓN – TU PÁGINA DE AGENDAMIENTO (AZUL) */}
      <section className="bg-[#164A87] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Columna izquierda: Componentes de la landing page */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-bold text-white tracking-tight text-balance">
                TU LANDING PAGE, PREPARADA PARA GENERAR CITAS.
              </h2>
              <p className="font-body text-body-md text-white/90 leading-relaxed text-pretty max-w-md">
                Creamos una página de agendamiento donde tus clientes conocen tus servicios, consultan horarios disponibles y reservan su cita en línea.
              </p>

              <ul className="flex flex-col gap-3 pt-1 font-body text-body-sm text-white/95">
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                  <span>Presentación profesional de tus servicios.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                  <span>Calendario con horarios disponibles.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                  <span>Reservas en línea desde cualquier dispositivo.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                  <span>Optimización continua para mejorar los agendamientos.</span>
                </li>
              </ul>
            </div>

            {/* Columna derecha: Representación visual de Landing Page de bienestar en navegador de escritorio */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/20 bg-light-surface text-light-on-surface shadow-2xl overflow-hidden">
                {/* Barra superior de navegador de escritorio */}
                <div className="bg-azul-profundo px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/30"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-white/30"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-white/30"></span>
                  </div>
                  <span className="font-label text-label-sm text-slate-200">vitalisbienestar.com/agenda</span>
                  <span className="w-8" aria-hidden="true"></span>
                </div>

                {/* Barra de navegación de la landing page */}
                <div className="bg-light-surface border-b border-light-outline-variant px-4 sm:px-5 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-azul-principal text-white flex items-center justify-center text-[10px] font-bold">V</span>
                    <span className="font-display text-xs font-bold text-azul-profundo">Vitalis Bienestar</span>
                  </div>
                  <div className="hidden sm:flex items-center gap-4 font-label text-[11px] text-light-on-surface-variant">
                    <span>Tratamientos</span>
                    <span>Especialistas</span>
                    <span>Testimonios</span>
                    <span className="rounded-md bg-verde-acento text-azul-profundo font-bold px-2.5 py-1">Agendar cita</span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-4 bg-light-surface-container">
                  {/* Hero de la landing page de bienestar */}
                  <div className="rounded-xl bg-azul-profundo text-white p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-7 flex flex-col gap-2.5">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-label text-slate-200">
                        <span className="material-symbols-outlined text-sm text-verde-acento" aria-hidden="true">star</span>
                        <span className="font-semibold text-white">4.9</span>
                        <span>· +1,200 pacientes atendidos</span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                        Recupera tu bienestar con atención personalizada
                      </h3>
                      <p className="font-body text-xs text-slate-200 leading-relaxed">
                        Elige tu tratamiento, consulta los horarios disponibles y reserva tu sesión en línea.
                      </p>
                      <div className="pt-0.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-verde-acento text-azul-profundo font-label text-[11px] font-bold px-3 py-1.5 uppercase tracking-wide">
                          Reservar evaluación
                        </span>
                        <span className="text-[11px] font-label text-slate-200">Sin filas ni esperas</span>
                      </div>
                    </div>
                    <div className="sm:col-span-5">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/15 bg-azul-principal">
                        <img src="/stitch-v2/images/agenda_landing_clinica.webp" alt="Vista previa ilustrativa de centro de bienestar moderno en una landing page" className="w-full h-full object-cover object-center" loading="lazy" />
                      </div>
                    </div>
                  </div>

                  {/* Cuerpo de la landing: Tratamientos + Calendario mensual */}
                  <div className="rounded-xl bg-light-surface border border-light-outline-variant shadow-sm p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                    {/* Selección de tratamiento / servicio */}
                    <div className="sm:col-span-5 flex flex-col gap-2.5 sm:border-r sm:border-light-outline-variant sm:pr-4">
                      <span className="font-label text-[11px] uppercase tracking-wider text-azul-principal font-bold">1. Elige tu servicio</span>

                      <div className="rounded-lg border-2 border-azul-principal bg-azul-suave/50 p-3 flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold text-azul-profundo">Evaluación Integral</span>
                          <span className="material-symbols-outlined text-sm text-azul-principal" aria-hidden="true">check_circle</span>
                        </div>
                        <span className="font-body text-[11px] text-light-on-surface-variant">45 min · Presencial</span>
                      </div>

                      <div className="rounded-lg border border-light-outline-variant bg-light-surface-container p-3 flex flex-col gap-1">
                        <span className="font-display text-xs font-bold text-azul-profundo">Terapia de Bienestar</span>
                        <span className="font-body text-[11px] text-light-on-surface-variant">60 min · Sesión guiada</span>
                      </div>

                      <div className="pt-1 flex items-center gap-1.5 text-[11px] text-light-on-surface-variant font-body">
                        <span className="material-symbols-outlined text-sm text-verde-texto" aria-hidden="true">verified</span>
                        <span>Especialistas certificados</span>
                      </div>
                    </div>

                    {/* Calendario mensual + Horarios + Botón */}
                    <div className="sm:col-span-7 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-[11px] uppercase tracking-wider text-azul-principal font-bold">2. Fecha y horario</span>
                        <div className="inline-flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-base text-light-on-surface-variant" aria-hidden="true">chevron_left</span>
                          <span className="font-display text-xs font-bold uppercase tracking-wider text-azul-profundo">Julio 2025</span>
                          <span className="material-symbols-outlined text-base text-azul-principal" aria-hidden="true">chevron_right</span>
                        </div>
                      </div>

                      {/* Cabecera días de la semana */}
                      <div className="grid grid-cols-7 gap-1 text-center font-label text-[10px] font-semibold uppercase text-light-on-surface-variant">
                        <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
                      </div>

                      {/* Grilla de días del mes */}
                      <div className="grid grid-cols-7 gap-1 text-center font-label text-xs">
                        <span className="py-1 text-slate-500"></span>
                        <span className="py-1 text-slate-500">1</span>
                        <span className="py-1 text-azul-principal font-semibold">2</span>
                        <span className="py-1 text-azul-principal font-semibold">3</span>
                        <span className="py-1 text-azul-principal font-semibold">4</span>
                        <span className="py-1 text-slate-500">5</span>
                        <span className="py-1 text-slate-500">6</span>

                        <span className="py-1 text-azul-principal font-semibold">7</span>
                        <span className="py-1 text-azul-principal font-semibold">8</span>
                        <span className="py-1 text-azul-principal font-semibold">9</span>
                        <span className="py-1 text-azul-principal font-semibold">10</span>
                        <span className="py-1 text-azul-principal font-semibold">11</span>
                        <span className="py-1 text-slate-500">12</span>
                        <span className="py-1 text-slate-500">13</span>

                        <span className="py-1 text-azul-principal font-semibold">14</span>
                        <span className="py-1 text-azul-principal font-semibold">15</span>
                        <span className="py-1 text-azul-principal font-semibold">16</span>
                        <span className="py-1 rounded-md bg-azul-principal text-white font-bold shadow-sm">17</span>
                        <span className="py-1 text-azul-principal font-semibold">18</span>
                        <span className="py-1 text-slate-500">19</span>
                        <span className="py-1 text-slate-500">20</span>

                        <span className="py-1 text-azul-principal font-semibold">21</span>
                        <span className="py-1 text-azul-principal font-semibold">22</span>
                        <span className="py-1 text-azul-principal font-semibold">23</span>
                        <span className="py-1 text-azul-principal font-semibold">24</span>
                        <span className="py-1 text-azul-principal font-semibold">25</span>
                        <span className="py-1 text-slate-500">26</span>
                        <span className="py-1 text-slate-500">27</span>
                      </div>

                      {/* Horarios disponibles */}
                      <div className="pt-1 flex flex-col gap-1.5">
                        <span className="font-label text-[11px] font-semibold text-azul-profundo">Horarios disponibles · Jue 17</span>
                        <div className="grid grid-cols-3 gap-1.5 text-center font-label text-xs">
                          <span className="rounded-md bg-azul-suave text-azul-profundo py-1.5">09:30</span>
                          <span className="rounded-md bg-azul-principal text-white py-1.5 font-bold">11:00</span>
                          <span className="rounded-md bg-azul-suave text-azul-profundo py-1.5">16:30</span>
                        </div>
                      </div>

                      {/* Botón de reserva */}
                      <div className="rounded-lg bg-verde-acento text-azul-profundo text-center py-2.5 font-label text-xs font-bold uppercase tracking-wider shadow-sm">
                        RESERVAR CITA
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. SECCIÓN – AGENTE DE IA PARA WHATSAPP (BLANCO) */}
      <section className="bg-[#FFFFFF] text-light-on-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* Columna izquierda: Contenido */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-bold text-[#164A87] tracking-tight text-balance">
                  AUTOMATIZA LA CONFIRMACIÓN Y EL SEGUIMIENTO DE TUS CITAS.
                </h2>
                <p className="font-body text-body-md text-slate-600 leading-relaxed text-pretty">
                  Un asistente de inteligencia artificial conectado a WhatsApp confirma las reservas y envía recordatorios automáticos para que tus clientes no olviden sus citas.
                </p>
              </div>

              <ul className="divide-y divide-slate-200 border-t border-b border-slate-200">
                <li className="py-4 flex items-start gap-3.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">mark_chat_read</span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">Confirmación automática</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                      Tus clientes reciben los datos de su cita por WhatsApp.
                    </p>
                  </div>
                </li>

                <li className="py-4 flex items-start gap-3.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">alarm</span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">Recordatorios programados</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                      Un mensaje automático tres horas antes de cada cita.
                    </p>
                  </div>
                </li>

                <li className="py-4 flex items-start gap-3.5">
                  <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">schedule</span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-display text-base font-bold text-[#164A87] leading-snug">Comunicación controlada</h3>
                    <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                      Un solo recordatorio por cita, respetando los horarios establecidos.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Columna derecha: Espacio 16:9 preparado para video demostrativo */}
            <div className="lg:col-span-7">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-[#0B2C5C]">
                <img src="/stitch-v2/images/agenda_video_portada_whatsapp.webp" alt="Vista previa del panel de gestión y conversaciones automatizadas por WhatsApp" className="w-full h-full object-cover object-center" loading="lazy" />
                <div className="absolute inset-0 bg-[#164A87]/15 flex items-center justify-center">
                  <button type="button" aria-label="Reproducir video demostrativo del agente de inteligencia artificial" className="w-16 h-16 rounded-full bg-white/95 hover:bg-white text-[#164A87] shadow-xl ring-4 ring-white/30 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer">
                    <span className="material-symbols-outlined text-4xl ml-0.5" aria-hidden="true">play_arrow</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. SECCIÓN – PORTAFOLIO Y EXPERIENCIA */}
      

      {/* 8. SECCIÓN – PLANES DE AGENDA RENTABLE + TABLA COMPARATIVA */}
      

      {/* 10. PREGUNTAS FRECUENTES (AZUL) */}
      <section className="bg-[#164A87] text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">

          <div className="text-center">
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-bold text-white tracking-tight">
              PREGUNTAS FRECUENTES.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-white/15 border-t border-b border-white/15">
            <details className="group py-5" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-lg font-bold text-white">
                <span>¿Qué incluye el servicio Agenda Rentable?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-white/85 leading-relaxed">
                Integra planificación y administración de campañas publicitarias, producción de videos y diseños gráficos, creación y optimización continua de una landing page, sistema de agendamiento, agente de inteligencia artificial para confirmación y recordatorios por WhatsApp e informe mensual de resultados.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-lg font-bold text-white">
                <span>¿Cómo funciona la página de agendamiento y su optimización?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-white/85 leading-relaxed">
                Recibe a los visitantes de tus campañas, presenta tus servicios y facilita la reserva mediante calendario o formulario integrado. Además, analizamos el comportamiento de los visitantes para optimizar su contenido y mejorar la tasa de agendamiento.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-lg font-bold text-white">
                <span>¿Cómo confirma y recuerda las citas el agente de WhatsApp?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-white/85 leading-relaxed">
                Al registrarse una cita en la landing page, el agente envía automáticamente la confirmación por WhatsApp con fecha y hora (indicando dónde comunicarse si requiere cambios) y un único recordatorio 3 horas antes, sin enviar mensajes antes de las 9:00 a. m.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-lg font-bold text-white">
                <span>¿La inversión publicitaria está incluida en el servicio?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-white/85 leading-relaxed">
                No. La inversión publicitaria destinada a Meta Ads no está incluida y se destina directamente a la plataforma según el presupuesto de tu empresa.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-lg font-bold text-white">
                <span>¿Qué sucede después de contratar el servicio?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-white/85 leading-relaxed">
                Iniciamos con la reunión estratégica de marketing y ventas para conocer tus servicios, definir el público objetivo, planificar la producción publicitaria, estructurar tu landing page y conectar el sistema de agendamiento con WhatsApp.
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
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Agenda Rentable</a></li>
              <li><Link href="/impulso-comercial" className="font-body text-body-sm text-white/90 hover:text-verde-acento transition-colors duration-state-change">Impulso Comercial</Link></li>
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

  

  <div id="agenda-form-toast" role="status" aria-live="polite" className="hidden fixed bottom-6 right-6 z-50 max-w-sm bg-azul-profundo text-white px-5 py-4 rounded-lg shadow-2xl border border-verde-acento">
    <div className="flex items-start gap-3">
      <span className="material-symbols-outlined text-xl text-verde-acento shrink-0" aria-hidden="true">check_circle</span>
      <p className="font-body text-sm leading-snug">¡Gracias por contactarnos! Un asesor de Expándete Más se contactará contigo pronto.</p>
    </div>
  </div>
    </StitchPageShell>
  );
}
