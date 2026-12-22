/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function SitiosWebPage() {
  return (
    <StitchPageShell page="sitios-web">
<div className="min-h-screen flex flex-col">

    {/* HEADER OFICIAL */}
    

    <main className="flex-1 flex flex-col">

      {/* BLOQUE 01 — HERO PRINCIPAL (BLANCO #FFFFFF) */}
      <section className="bg-[#FFFFFF] text-light-on-surface py-14 md:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            {/* Texto a la izquierda */}
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-[#134487] tracking-tight text-balance">
                Tus redes sociales atraen. Tu sitio web impulsa más ventas.
              </h1>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="#planes" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-[#134487] text-white font-label text-label-lg font-bold tracking-wide hover:bg-[#0B2C5C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-state-change shadow-md">
                  Ver precios
                </a>
                <a href="#proyectos" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-[#134487] text-white font-label text-label-lg font-semibold tracking-wide hover:bg-[#0B2C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-state-change shadow-md">
                  Ver proyectos
                </a>
              </div>
            </div>

            {/* Mockup visual de sitio web empresarial a la derecha */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full">
                <img src="/stitch-v2/uploads/landin-desarollo-de-sitios-web-21a64f.webp" alt="Redes sociales conectadas con un sitio web empresarial generando ventas y oportunidades comerciales" className="block w-full h-auto max-w-full object-contain" fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 02 — PROYECTOS REALIZADOS (AZUL CORPORATIVO #134487) */}
      <section id="proyectos" className="bg-[#134487] text-white py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Algunos proyectos que hemos desarrollado.
            </h2>
            
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Proyecto 1 */}
            <article className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm hover:border-[#42AA34]/60 transition-colors duration-state-change">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <img src="/stitch-v2/uploads/web-corporativa-c44a06.webp" alt="Captura ilustrativa de proyecto web corporativo en computadora portátil" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-azul-suave text-[#134487] font-label text-label-sm font-semibold">
                  Consultoría y Servicios Empresariales
                </span>
                <h3 className="font-headline text-headline-sm text-[#134487]">
                  Proyecto Web Corporativo 01
                </h3>
                <p className="font-body text-body-md text-slate-600 leading-relaxed">
                  Sitio web institucional orientado a presentar áreas de servicio, experiencia empresarial y canales directos de solicitud de propuesta.
                </p>
              </div>
            </article>

            {/* Proyecto 2 */}
            <article className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm hover:border-[#42AA34]/60 transition-colors duration-state-change">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <img src="/stitch-v2/uploads/web-comercial-43019f.webp" alt="Captura ilustrativa de proyecto web comercial con llamado a la acción" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-azul-suave text-[#134487] font-label text-label-sm font-semibold">
                  Salud y Atención Especializada
                </span>
                <h3 className="font-headline text-headline-sm text-[#134487]">
                  Proyecto Web Comercial 02
                </h3>
                <p className="font-body text-body-md text-slate-600 leading-relaxed">
                  Plataforma comercial diseñada para recibir tráfico desde redes sociales, explicar tratamientos y guiar al visitante hacia WhatsApp o formulario.
                </p>
              </div>
            </article>

            {/* Proyecto 3 */}
            <article className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm hover:border-[#42AA34]/60 transition-colors duration-state-change">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <img src="/stitch-v2/uploads/web-institucional-136b25.webp" alt="Captura ilustrativa de proyecto web institucional en pantalla de escritorio" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-azul-suave text-[#134487] font-label text-label-sm font-semibold">
                  Educación e Instituciones
                </span>
                <h3 className="font-headline text-headline-sm text-[#134487]">
                  Proyecto Web Institucional 03
                </h3>
                <p className="font-body text-body-md text-slate-600 leading-relaxed">
                  Estructura informativa clara con arquitectura de contenidos ordenada para programas, trayectoria institucional y atención a postulantes.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 03 — BENEFICIOS DE TENER UN SITIO WEB (BLANCO #FFFFFF) */}
      <section className="bg-[#FFFFFF] text-light-on-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-4">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-[#134487] tracking-tight text-balance">
              Tu empresa necesita un espacio digital propio.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-slate-600 text-pretty">
              Las redes atraen; tu sitio web ordena tu propuesta y facilita el contacto.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <article className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">verified</span>
              </div>
              <h3 className="font-headline text-headline-sm text-[#134487]">Presencia profesional</h3>
              <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                Proyecta solidez con un dominio propio que respalda tu marca.
              </p>
            </article>

            <article className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">account_tree</span>
              </div>
              <h3 className="font-headline text-headline-sm text-[#134487]">Información organizada</h3>
              <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                Ordena tus servicios y preguntas clave en un solo lugar.
              </p>
            </article>

            <article className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">ads_click</span>
              </div>
              <h3 className="font-headline text-headline-sm text-[#134487]">Generación de oportunidades comerciales</h3>
              <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                Convierte visitas de redes y campañas en consultas reales.
              </p>
            </article>

            <article className="rounded-xl bg-slate-50 border border-slate-200 p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B]">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">handshake</span>
              </div>
              <h3 className="font-headline text-headline-sm text-[#134487]">Mayor confianza para tus potenciales clientes</h3>
              <p className="font-body text-body-sm text-slate-600 leading-relaxed">
                Resuelve dudas antes de la primera llamada y refuerza tu credibilidad.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 04 — TIPOS DE SITIOS WEB (AZUL CORPORATIVO #134487) */}
      <section className="bg-[#134487] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Desarrollamos sitios web según las necesidades de tu empresa.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Web corporativa */}
            <article className="h-full rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <img src="/stitch-v2/images/sitios_tipo_corporativa.webp" alt="Página web corporativa mostrada en monitor de computadora" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-4">
                <h3 className="font-headline text-headline-md text-[#134487]">Web corporativa</h3>
                <p className="font-body text-body-md text-slate-600 leading-relaxed">
                  Presenta tu empresa, fortalece tu imagen y comunica tus servicios.
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase tracking-wider text-[#2D7E21] font-semibold">Aplicaciones principales</span>
                  <ul className="flex flex-col gap-2 font-body text-body-sm text-[#134487]">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Empresas de servicios y consultoría</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Presentación de marca y equipo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Recepción de solicitudes B2B</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Landing Pages y páginas de venta */}
            <article className="h-full rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <img src="/stitch-v2/images/sitios_tipo_comercial.webp" alt="Landing page y página de venta orientada a captar prospectos mostrada en computadora" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-4">
                <h3 className="font-headline text-headline-md text-[#134487]">Landing Pages y páginas de venta</h3>
                <p className="font-body text-body-md text-slate-600 leading-relaxed">
                  Diseñadas para presentar ofertas, promocionar servicios, captar prospectos y generar conversiones.
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase tracking-wider text-[#2D7E21] font-semibold">Aplicaciones principales</span>
                  <ul className="flex flex-col gap-2 font-body text-body-sm text-[#134487]">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Campañas de publicidad digital</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Promoción de servicios y ofertas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Captación de prospectos y agendamientos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Web institucional */}
            <article className="h-full rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                <img src="/stitch-v2/images/sitios_tipo_institucional.webp" alt="Página web institucional de una organización mostrada en pantalla de computadora" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-4">
                <h3 className="font-headline text-headline-md text-[#134487]">Web institucional</h3>
                <p className="font-body text-body-md text-slate-600 leading-relaxed">
                  Organiza información, programas, proyectos y canales de atención.
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex flex-col gap-2">
                  <span className="font-label text-label-sm uppercase tracking-wider text-[#2D7E21] font-semibold">Aplicaciones principales</span>
                  <ul className="flex flex-col gap-2 font-body text-body-sm text-[#134487]">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Centros educativos y organizaciones</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Estructura de información por áreas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                      <span>Comunicación oficial y transparencia</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 05 — CARACTERÍSTICAS Y FUNCIONALIDADES (BLANCO #FFFFFF) */}
      <section className="bg-[#FFFFFF] text-light-on-surface py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12 md:gap-14">
          <div className="max-w-4xl mx-auto text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-3xl md:text-4xl font-extrabold text-[#134487] tracking-tight text-balance leading-tight">
              Todo lo que tu empresa necesita para tener una presencia digital profesional.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 items-stretch">
            {/* 1. Diseño profesional */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">web</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Diseño profesional</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Creamos tu sitio con un diseño moderno y cuidado, con una estructura sólida y ordenada que proyecta la imagen seria y confiable que tu negocio merece.
              </p>
            </article>

            {/* 2. 100% Autoadministrable */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">tune</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">100% Autoadministrable</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Actualiza textos, imágenes y secciones fácilmente desde un panel intuitivo. Tú tienes el control total de tu contenido.
              </p>
            </article>

            {/* 3. Diseño Adaptable */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">devices</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Diseño Adaptable</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Tu página se verá perfecta en cualquier dispositivo: smartphones, tablets o computadoras. Garantizamos una experiencia de navegación sin errores.
              </p>
            </article>

            {/* 4. Contenido Multimedia */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">perm_media</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Contenido Multimedia</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Integramos imágenes y videos de forma estratégica para destacar tus productos o servicios y captar la atención de tus visitantes.
              </p>
            </article>

            {/* 5. Contacto rápido */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">call</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Contacto rápido</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Agregamos botones de WhatsApp y enlaces directos a tus redes sociales para facilitar la comunicación inmediata con tus clientes.
              </p>
            </article>

            {/* 6. Chat en Línea */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">forum</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Chat en Línea</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Ofrece atención en tiempo real mediante un chat que mejora la experiencia del usuario y aumenta tus oportunidades de conversión.
              </p>
            </article>

            {/* 7. Formularios personalizados */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">assignment</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Formularios personalizados</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Recoge información valiosa a través de formularios personalizados: cotizaciones, consultas, reservas o solicitudes de servicio.
              </p>
            </article>

            {/* 8. Optimización SEO básica */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">manage_search</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Optimización SEO básica</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Aplicamos buenas prácticas de SEO para ayudarte a posicionar tu sitio en Google y mejorar su visibilidad orgánica.
              </p>
            </article>

            {/* 9. Estadísticas y Reportes */}
            <article className="h-full rounded-xl bg-slate-50 border border-slate-200 hover:border-[#42AA34]/60 p-7 md:p-8 flex flex-col items-center text-center gap-4 transition-colors duration-state-change">
              <span className="w-12 h-12 rounded-lg bg-[#134487] flex items-center justify-center text-[#6CD45B] shrink-0">
                <span className="material-symbols-outlined text-2xl" style={{"fontVariationSettings":"'FILL' 0, 'wght' 300"}} aria-hidden="true">analytics</span>
              </span>
              <h3 className="font-headline text-lg font-bold text-[#134487] leading-snug">Estadísticas y Reportes</h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Consulta gráficos y métricas claras sobre el comportamiento de tus visitantes para tomar decisiones comerciales informadas.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 07 — NUESTRO PROCESO (AZUL CORPORATIVO #134487) */}
      <section className="bg-[#134487] text-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10 md:gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Así desarrollamos tu sitio web
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-white/85 leading-relaxed text-pretty max-w-2xl mx-auto">
              Te guiamos paso a paso, desde la idea inicial hasta la publicación final, con una metodología eficiente que garantiza resultados profesionales y a tiempo.
            </p>
          </div>

          {/* Barra de pestañas de 4 etapas */}
          <div className="max-w-5xl mx-auto w-full bg-white/10 border border-white/20 rounded-2xl md:rounded-full p-1.5 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5" role="tablist" aria-label="Etapas del proceso de desarrollo web">
            <button type="button" role="tab" aria-selected="true" data-process-tab="0" className="process-tab flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl md:rounded-full font-headline text-sm font-bold transition-colors duration-state-change bg-white text-[#134487] shadow-sm cursor-pointer">
              <span className="process-badge w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 bg-[#42AA34] text-[#0B2C5C] tabular-nums">01</span>
              <span>Diagnóstico y planificación</span>
            </button>
            <button type="button" role="tab" aria-selected="false" data-process-tab="1" className="process-tab flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl md:rounded-full font-headline text-sm font-bold transition-colors duration-state-change text-white/85 hover:bg-white/10 cursor-pointer">
              <span className="process-badge w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 bg-white/15 text-white tabular-nums">02</span>
              <span>Diseño y desarrollo</span>
            </button>
            <button type="button" role="tab" aria-selected="false" data-process-tab="2" className="process-tab flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl md:rounded-full font-headline text-sm font-bold transition-colors duration-state-change text-white/85 hover:bg-white/10 cursor-pointer">
              <span className="process-badge w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 bg-white/15 text-white tabular-nums">03</span>
              <span>Revisión y ajustes</span>
            </button>
            <button type="button" role="tab" aria-selected="false" data-process-tab="3" className="process-tab flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl md:rounded-full font-headline text-sm font-bold transition-colors duration-state-change text-white/85 hover:bg-white/10 cursor-pointer">
              <span className="process-badge w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 bg-white/15 text-white tabular-nums">04</span>
              <span>Publicación y entrega</span>
            </button>
          </div>

          {/* Panel de detalle de la etapa activa */}
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center pt-2">
            <div className="md:col-span-7 relative">
              <div className="rounded-2xl overflow-hidden shadow-md aspect-[16/10] bg-slate-100 border border-white/20">
                <img id="process-step-img" src="/stitch-v2/images/sitios_etapa1_diagnostico.webp" alt="Reunión de planificación y diagnóstico de un proyecto web" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-5 -right-2 md:-right-5 w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#42AA34] text-white shadow-lg ring-4 ring-[#134487] flex items-center justify-center">
                <span id="process-step-icon" className="material-symbols-outlined text-3xl md:text-4xl" aria-hidden="true">assignment</span>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-4 md:pl-2 pt-3 md:pt-0">
              <h3 id="process-step-title" className="font-headline text-2xl md:text-3xl font-bold text-white tracking-tight text-balance">
                Conocemos tu empresa.
              </h3>
              <p id="process-step-desc" className="font-body text-body-md text-white/85 leading-relaxed text-pretty">
                Conversamos contigo para comprender tu empresa, sus servicios, objetivos comerciales y necesidades digitales.
              </p>
              <ul id="process-step-activities" className="flex flex-col gap-2.5 pt-3 border-t border-white/20 font-body text-sm md:text-base text-white/90">
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#6CD45B] shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                  <span>Diagnóstico inicial</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#6CD45B] shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                  <span>Definición de objetivos</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-xl text-[#6CD45B] shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                  <span>Planificación de estructura</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 08 — PREGUNTAS FRECUENTES (BLANCO #FFFFFF) */}
      <section className="bg-[#FFFFFF] text-light-on-surface py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">
          <div className="text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-[#134487] tracking-tight">
              Preguntas frecuentes.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-slate-200 border-t border-b border-slate-200">
            <details className="group py-5" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿Cómo se define la inversión y los precios del sitio web?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                Cada proyecto se cotiza según el tipo de sitio web (corporativo, comercial o institucional), la cantidad de secciones, los contenidos requeridos y las integraciones que necesite tu empresa. Tras conocer tus requerimientos preparamos una propuesta clara y detallada.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿Cuál es el tiempo estimado de desarrollo?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                El plazo depende del alcance del sitio y de la entrega oportuna de información por parte de tu empresa. Desde la etapa de planificación definimos un cronograma claro por fases hasta la publicación.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿Qué sucede con el dominio y el hosting?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                Te asesoramos en la elección y configuración de tu dominio propio y servicio de hosting para que tu empresa mantenga la titularidad y el control técnico de su espacio digital.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿El sitio web se adapta correctamente a celulares y tablets?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                Sí. Todos nuestros desarrollos son completamente responsive, optimizados para ofrecer una lectura clara y botones de contacto accesibles en computadoras, tablets y teléfonos móviles.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿Puedo actualizar los contenidos más adelante?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                Sí. Estructuramos el sitio para que puedas actualizar textos, servicios, imágenes e información comercial de forma ordenada o contar con nuestro soporte cuando lo requieras.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿Incluye integración con WhatsApp?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                Sí, podemos incorporar enlaces y botones estratégicos hacia WhatsApp. Las automatizaciones avanzadas o agentes de atención se configuran de manera opcional según el plan o servicio comercial que elijas.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-[#134487]">
                <span>¿Puedo conectar mi sitio web con campañas de publicidad digital?</span>
                <span className="material-symbols-outlined text-[#42AA34] transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-slate-600 leading-relaxed">
                Por supuesto. Diseñamos el sitio web para que reciba tráfico de tus redes sociales y campañas de publicidad digital, permitiendo medir conversiones y mejorar el proceso de captación comercial.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* BLOQUE 08B — PLANES Y PRECIOS (AZUL CORPORATIVO #134487) */}
      <section id="planes" className="bg-[#134487] text-white py-16 md:py-24 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight">
              Planes y precios
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Plan Express */}
            <article className="rounded-2xl border border-slate-200 bg-white p-7 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-bold text-[#134487]">Plan Express</h3>
                <p className="font-body text-sm text-slate-600">Landing Page Profesional</p>
              </div>

              <div className="flex items-baseline gap-1 text-[#134487]">
                <span className="font-headline text-lg font-bold">S/</span>
                <span className="font-display text-4xl font-extrabold tracking-tight">600</span>
              </div>

              <ul className="flex flex-col gap-2.5 font-body text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Reservas hoy con el 50% · el saldo se cancela a la entrega</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Dominio .com</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Alojamiento Web</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Certificado SSL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>100% Autoadministrable</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Página única (OnePage)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Diseño moderno y profesional</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimizado para PCs, Laptops, Tablets y Smartphones</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Galería de Fotos y Videos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Formulario de contacto</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Botón de contacto directo</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Enlaces a redes sociales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Mapa de ubicación de Google</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Velocidad optimizada</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimización básica en SEO</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Capacitación incluida</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Garantía de 6 meses</span>
                </li>
              </ul>

              <a href="#cierre-comercial" className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#134487] text-white font-label text-label-lg font-bold tracking-wide hover:bg-[#0B2C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-state-change">
                Reservar mi proyecto
              </a>
            </article>

            {/* Plan Empresa */}
            <article className="rounded-2xl border border-slate-200 bg-white p-7 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-bold text-[#134487]">Plan Empresa</h3>
                <p className="font-body text-sm text-slate-600">Hasta 7 Secciones + Blog</p>
              </div>

              <div className="flex items-baseline gap-1 text-[#134487]">
                <span className="font-headline text-lg font-bold">S/</span>
                <span className="font-display text-4xl font-extrabold tracking-tight">1200</span>
              </div>

              <ul className="flex flex-col gap-2.5 font-body text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Reservas hoy con el 50% · el saldo se cancela a la entrega</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Dominio .com</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Alojamiento Web</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Certificado SSL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>100% Autoadministrable</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Hasta 7 secciones informativas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Blog</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Diseño moderno y profesional</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimizado para PCs, Laptops, Tablets y Smartphones</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Galería de Fotos y Videos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Formulario de consultas avanzado</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Botón de contacto directo</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Enlaces a redes sociales</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Mapa de ubicación de Google</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Velocidad optimizada</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimización básica en SEO</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Capacitación incluida</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Garantía de 6 meses</span>
                </li>
              </ul>

              <a href="#cierre-comercial" className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#134487] text-white font-label text-label-lg font-bold tracking-wide hover:bg-[#0B2C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-state-change">
                Reservar mi proyecto
              </a>
            </article>

            {/* Plan Personalizado */}
            <article className="rounded-2xl border border-slate-200 bg-white p-7 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-bold text-[#134487]">Plan Personalizado</h3>
                <p className="font-body text-sm text-slate-600">Proyecto web a medida</p>
              </div>

              <div className="flex items-baseline text-[#2D7E21]">
                <span className="font-display text-3xl font-extrabold tracking-tight">¡COTIZA!</span>
              </div>

              <ul className="flex flex-col gap-2.5 font-body text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Dominio .com, Alojamiento Web y Certificado SSL si lo requieres</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Diseño 100% personalizado a tu marca</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Estructura adaptada a tus objetivos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Integraciones especiales (APIs, CRM, sistemas externos)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Elementos premium y animaciones avanzadas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Formularios y funciones específicas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Integración de multimedia</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Google Maps u otras integraciones</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Velocidad optimizada</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimización Avanzada en SEO</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Acompañamiento técnico completo</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-[#42AA34] shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Garantía según el tipo de proyecto</span>
                </li>
              </ul>

              <a href="#cierre-comercial" className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#134487] text-white font-label text-label-lg font-bold tracking-wide hover:bg-[#0B2C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-state-change">
                Agendar reunión
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 09 — CIERRE COMERCIAL (BLANCO #FFFFFF) */}
      <section id="cierre-comercial" className="bg-[#FFFFFF] text-light-on-surface py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Columna izquierda: Título y llamado a llenar el formulario */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-[#134487] tracking-tight text-balance">
                Tu próximo paso para crecer comienza con una mejor presencia digital.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-slate-600 leading-relaxed text-pretty">
                Llena el formulario  y  un asesor te contactara  para orientarte sobre qué tipo de sitio web es ideal para tu negocio.
              </p>
            </div>

            {/* Columna derecha: Formulario de contacto */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white text-light-on-surface p-6 sm:p-8 shadow-2xl border border-slate-200">
                <form id="sitios-web-form" className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="nombre" className="font-label text-label-sm font-semibold text-[#134487]">Nombre</label>
                    <input id="nombre" name="nombre" type="text" required placeholder="Tu nombre completo" className="rounded-lg border-slate-300 text-body-md focus:border-[#134487] focus:ring-[#134487]"  autoComplete="name" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="empresa" className="font-label text-label-sm font-semibold text-[#134487]">Empresa</label>
                    <input id="empresa" name="empresa" type="text" required placeholder="Nombre de tu empresa" className="rounded-lg border-slate-300 text-body-md focus:border-[#134487] focus:ring-[#134487]"  autoComplete="organization" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tipo-sitio" className="font-label text-label-sm font-semibold text-[#134487]">Tipo de sitio web</label>
                    <select id="tipo-sitio" name="tipo-sitio" required className="rounded-lg border-slate-300 text-body-md focus:border-[#134487] focus:ring-[#134487]">
                      <option value="">Selecciona una opción</option>
                      <option value="corporativa">Web corporativa</option>
                      <option value="landing">Landing Pages y páginas de venta</option>
                      <option value="institucional">Web institucional</option>
                      <option value="orientacion">Aún no estoy seguro, necesito orientación</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="whatsapp" className="font-label text-label-sm font-semibold text-[#134487]">WhatsApp</label>
                    <input id="whatsapp" name="whatsapp" type="tel" required placeholder="+51 900 000 000" className="rounded-lg border-slate-300 text-body-md focus:border-[#134487] focus:ring-[#134487]"  autoComplete="tel" />
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label htmlFor="descripcion" className="font-label text-label-sm font-semibold text-[#134487]">Descripción del proyecto</label>
                    <textarea id="descripcion" name="descripcion" rows={3} required placeholder="Cuéntanos brevemente sobre tus servicios y lo que buscas lograr con tu sitio web" className="rounded-lg border-slate-300 text-body-md focus:border-[#134487] focus:ring-[#134487]"></textarea>
                  </div>

                  <div className="sm:col-span-2 pt-1">
                    <button type="submit" className="w-full inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#134487] text-white font-label text-label-lg font-bold tracking-wide hover:bg-[#0B2C5C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134487] transition-colors duration-state-change shadow-md cursor-pointer">
                      Quiero agendar una reunión
                    </button>
                  </div>

                  <div id="form-feedback" className="sm:col-span-2 hidden rounded-lg bg-verde-suave border border-[#42AA34] p-4 flex items-start gap-2.5 text-[#0B2C5C] font-body text-body-sm" role="status" aria-live="polite">
                    <span className="material-symbols-outlined text-xl text-[#42AA34] shrink-0" aria-hidden="true">check_circle</span>
                    <span>¡Gracias por contactarnos! Hemos recibido tus datos y un asesor de Expándete Más se contactará contigo pronto.</span>
                  </div>
                </form>
              </div>
              <div id="sitios-form-toast" role="status" aria-live="polite" className="hidden fixed bottom-6 right-6 z-50 max-w-sm bg-[#0B2C5C] text-white px-5 py-4 rounded-lg shadow-2xl border border-[#42AA34]">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-xl text-[#6CD45B] shrink-0" aria-hidden="true">check_circle</span>
                  <p className="font-body text-sm leading-snug">¡Gracias por contactarnos! Un asesor de Expándete Más se contactará contigo pronto.</p>
                </div>
              </div>
            </div>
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
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Sitios Web</a></li>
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
    </StitchPageShell>
  );
}
