/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function RecursosGratisPage() {
  return (
    <StitchPageShell page="recursos-gratis">
      <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <main className="flex-1 flex flex-col">

      
      <section className="bg-azul-principal text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-white tracking-tight text-balance">
                Recursos gratis para ordenar y hacer crecer tu empresa.
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-white/90 leading-relaxed text-pretty max-w-prose">
                Descarga nuestros packs prácticos y plantillas listas para aplicar en tu negocio.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="#catalogo" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-verde-acento text-on-verde-acento font-label text-label-lg font-bold tracking-wide hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-state-change shadow-md">
                  Descargar recursos
                </a>
                <a href="#catalogo" className="inline-flex items-center justify-center px-7 py-3.5 rounded border border-white/40 text-white font-label text-label-lg font-semibold tracking-wide hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-state-change">
                  Ver catálogo
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full rounded-xl overflow-hidden shadow-2xl border border-white/15">
                <img src="/stitch/recursos-gratis/image_2.webp" alt="Biblioteca digital de recursos gratis, plantillas y packs de frases empresariales de Expándete Más" className="block w-full h-auto max-w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section id="catalogo" className="bg-light-surface text-light-on-surface py-16 md:py-24 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight text-balance">
              Elige el recurso que necesitas hoy
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/recursos-gratis/image_3.webp" alt="Pack de tarjetas digitales Decisiones para avanzar" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2.5">
                <h3 className="font-headline text-headline-sm text-azul-principal leading-snug">
                  Decisiones para avanzar
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Principios de enfoque, prioridades y dirección diaria.
                </p>
                <form className="card-download-form mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" data-resource="Decisiones para avanzar">
                  <input type="text" name="nombre" required placeholder="Nombre" aria-label="Nombre" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <input type="email" name="correo" required placeholder="Correo electrónico" aria-label="Correo electrónico" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar gratis</span>
                  </button>
                </form>
                <div className="card-download-success mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" hidden>
                  <p className="font-body text-body-sm text-verde-texto font-medium leading-snug card-success-msg">
                    ¡Listo! Ya puedes descargarlo aquí mismo.
                  </p>
                  <button type="button" className="card-direct-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar archivo</span>
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">download</span>
                  </button>
                </div>
              </div>
            </article>

            
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/recursos-gratis/image_4.webp" alt="Pack de tarjetas digitales sobre liderazgo y gestión de equipos" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2.5">
                <h3 className="font-headline text-headline-sm text-azul-principal leading-snug">
                  Liderazgo
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Principios de comunicación, delegación y acuerdos de equipo.
                </p>
                <form className="card-download-form mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" data-resource="Liderazgo">
                  <input type="text" name="nombre" required placeholder="Nombre" aria-label="Nombre" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <input type="email" name="correo" required placeholder="Correo electrónico" aria-label="Correo electrónico" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar gratis</span>
                  </button>
                </form>
                <div className="card-download-success mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" hidden>
                  <p className="font-body text-body-sm text-verde-texto font-medium leading-snug card-success-msg">
                    ¡Listo! Ya puedes descargarlo aquí mismo.
                  </p>
                  <button type="button" className="card-direct-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar archivo</span>
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">download</span>
                  </button>
                </div>
              </div>
            </article>

            
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/recursos-gratis/image_5.webp" alt="Plantilla PDF Matriz para conocer a tu cliente ideal" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2.5">
                <h3 className="font-headline text-headline-sm text-azul-principal leading-snug">
                  Matriz para conocer a tu cliente ideal
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Guía descargable para definir tu cliente ideal y propuesta de valor.
                </p>
                <form className="card-download-form mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" data-resource="Matriz para conocer a tu cliente ideal">
                  <input type="text" name="nombre" required placeholder="Nombre" aria-label="Nombre" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <input type="email" name="correo" required placeholder="Correo electrónico" aria-label="Correo electrónico" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar gratis</span>
                  </button>
                </form>
                <div className="card-download-success mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" hidden>
                  <p className="font-body text-body-sm text-verde-texto font-medium leading-snug card-success-msg">
                    ¡Listo! Ya puedes descargarlo aquí mismo.
                  </p>
                  <button type="button" className="card-direct-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar archivo</span>
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">download</span>
                  </button>
                </div>
              </div>
            </article>

            
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/recursos-gratis/image_6.webp" alt="Pack de tarjetas digitales sobre ventas y seguimiento comercial" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2.5">
                <h3 className="font-headline text-headline-sm text-azul-principal leading-snug">
                  Ventas
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Claves de escucha activa, seguimiento responsable y cierre.
                </p>
                <form className="card-download-form mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" data-resource="Ventas">
                  <input type="text" name="nombre" required placeholder="Nombre" aria-label="Nombre" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <input type="email" name="correo" required placeholder="Correo electrónico" aria-label="Correo electrónico" className="w-full rounded-lg border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-sm focus:border-azul-principal focus:ring-azul-principal" />
                  <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar gratis</span>
                  </button>
                </form>
                <div className="card-download-success mt-auto pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2.5" hidden>
                  <p className="font-body text-body-sm text-verde-texto font-medium leading-snug card-success-msg">
                    ¡Listo! Ya puedes descargarlo aquí mismo.
                  </p>
                  <button type="button" className="card-direct-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold hover:bg-azul-profundo transition-colors duration-state-change cursor-pointer">
                    <span>Descargar archivo</span>
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">download</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section id="comunidad" className="bg-azul-principal text-white py-16 md:py-24 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Da el siguiente paso en la Comunidad del Gimnasio Empresarial
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-white/85 leading-relaxed text-pretty max-w-2xl mx-auto">
              Un espacio gratuito donde empresarios y emprendedores entrenan su negocio cada semana.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="rounded-xl bg-azul-profundo border border-white/15 overflow-hidden flex flex-col h-full">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img src="/stitch/recursos-gratis/image_7.webp" alt="Sesiones en vivo del Gimnasio Empresarial" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-white">
                  Sesiones en vivo
                </h3>
                <p className="font-body text-body-sm text-white/85 leading-relaxed">
                  Espacios semanales de preguntas, análisis y criterio empresarial.
                </p>
              </div>
            </article>

            <article className="rounded-xl bg-azul-profundo border border-white/15 overflow-hidden flex flex-col h-full">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img src="/stitch/recursos-gratis/image_8.webp" alt="Contenido práctico en video y podcast para empresarios" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-white">
                  Contenido práctico
                </h3>
                <p className="font-body text-body-sm text-white/85 leading-relaxed">
                  Cápsulas y episodios sobre gestión, ventas y liderazgo.
                </p>
              </div>
            </article>

            <article className="rounded-xl bg-azul-profundo border border-white/15 overflow-hidden flex flex-col h-full">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img src="/stitch/recursos-gratis/image_9.webp" alt="Comunidad activa de empresarios y emprendedores" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-white">
                  Comunidad activa
                </h3>
                <p className="font-body text-body-sm text-white/85 leading-relaxed">
                  Acompañamiento, avisos de sesiones y red de empresarios.
                </p>
              </div>
            </article>
          </div>

          <div className="text-center">
            <Link href="/gimnasio-empresarial" className="inline-flex items-center justify-center px-8 py-4 rounded bg-verde-acento text-on-verde-acento font-label text-label-lg font-bold tracking-wide hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-state-change shadow-md">
              Unirme gratis a la comunidad
            </Link>
          </div>
        </div>
      </section>
    </main>

    
    <footer id="contacto-footer" className="w-full bg-azul-profundo text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-10 border-b border-white/15">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Link href="/" className="flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento rounded">
              <img src="/stitch/recursos-gratis/image_1.webp" alt="Logotipo Expándete Más" className="w-10 h-10 rounded object-cover" />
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
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Recursos Gratis</a></li>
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
