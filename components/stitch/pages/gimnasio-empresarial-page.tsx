/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function GimnasioEmpresarialPage() {
  return (
    <StitchPageShell page="gimnasio-empresarial">
      <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
    <main className="flex-1 flex flex-col">

      
      <section className="bg-azul-principal text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-white tracking-tight text-balance">
                Entrena tu negocio cada semana en el Gimnasio Empresarial.
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="#unirme" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-verde-acento text-on-verde-acento font-label text-label-lg font-bold tracking-wide hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-state-change shadow-md">
                  Unirme gratis ahora
                </a>
                
              </div>
            </div>

            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full rounded-xl overflow-hidden shadow-2xl border border-white/15">
                <img src="/stitch/gimnasio-empresarial/image_2.webp" alt="Estudio de transmisiones y podcast del Gimnasio Empresarial de Expándete Más" className="block w-full h-auto max-w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section id="pilares" className="bg-light-surface text-light-on-surface py-16 md:py-24 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight text-balance">
              Todo lo que recibes al unirte gratis
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
              Contenidos semanales y espacios directos para tu negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/gimnasio-empresarial/image_3.webp" alt="Transmisiones en vivo semanales del Gimnasio Empresarial" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-azul-principal">
                  Transmisiones en vivo
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Sesiones semanales en vivo para resolver dudas y tomar mejores decisiones.
                </p>
              </div>
            </article>

            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/gimnasio-empresarial/image_4.webp" alt="Podcast y contenidos en video para empresarios" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-azul-principal">
                  Podcast y contenidos
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Episodios y cápsulas sobre gestión, ventas, finanzas y liderazgo.
                </p>
              </div>
            </article>

            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-azul-principal/40 transition-colors duration-state-change h-full">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch/gimnasio-empresarial/image_5.webp" alt="Comunidad del Gimnasio Empresarial" className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-azul-principal">
                  Comunidad
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Canal informativo con enlaces de sesiones en vivo y nuevos contenidos.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      

      
      <section id="unirme" className="bg-azul-principal text-white py-16 md:py-20 scroll-mt-10">
        <div className="max-w-3xl mx-auto px-gutter-lg md:px-gutter-xl text-center flex flex-col items-center gap-6">
          <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
            Únete gratis a la comunidad
          </h2>
          <p data-design-text-token="body-md" className="font-body text-body-md text-white/85 leading-relaxed text-pretty max-w-xl">
            Entra directo al canal de WhatsApp en un clic.
          </p>
          <button id="join-whatsapp-btn" type="button" className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-verde-acento text-on-verde-acento font-label text-label-lg font-bold tracking-wide hover:bg-white hover:text-azul-principal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors duration-state-change shadow-lg cursor-pointer">
            Unirme a la comunidad de WhatsApp
          </button>
        </div>
      </section>

    </main>

    
    <div id="comunidad-modal" className="fixed inset-0 z-50 bg-azul-profundo/75 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
      <div className="w-full max-w-md bg-light-surface text-light-on-surface rounded-2xl border border-light-outline-variant shadow-2xl p-6 md:p-8 flex flex-col items-center text-center gap-4 relative">
        <button id="modal-close-x" type="button" aria-label="Cerrar ventana" className="absolute top-4 right-4 w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container flex items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">close</span>
        </button>

        <div className="w-14 h-14 rounded-full bg-verde-suave text-verde-texto flex items-center justify-center">
          <span className="material-symbols-outlined text-3xl" style={{ "fontVariationSettings": "'FILL' 1" }} aria-hidden="true">groups</span>
        </div>

        <h2 id="modal-title" className="font-display text-headline-md text-azul-principal">
          ¡Bienvenido a la comunidad!
        </h2>

        <p id="modal-desc" className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
          Tu acceso a la comunidad oficial de WhatsApp del Gimnasio Empresarial está listo.
        </p>

        <div className="w-full flex flex-col gap-3 pt-2">
          <button id="modal-ok-btn" type="button" className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg bg-verde-acento text-on-verde-acento font-label text-label-lg font-bold hover:bg-azul-principal hover:text-white transition-colors duration-state-change cursor-pointer">
            Ir a la comunidad de WhatsApp
          </button>
          <Link href="/recursos-gratis" className="w-full inline-flex items-center justify-center px-6 py-3 rounded-lg border border-azul-principal text-azul-principal font-label text-label-lg font-semibold hover:bg-azul-suave transition-colors duration-state-change">
            Explorar Recursos Gratis
          </Link>
        </div>
      </div>
    </div>

    
    <footer id="contacto-footer" className="w-full bg-azul-profundo text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl py-section-sm md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-10 border-b border-white/15">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <Link href="/" className="flex items-center gap-gutter-sm w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento rounded">
              <img src="/stitch/gimnasio-empresarial/image_1.webp" alt="Logotipo Expándete Más" className="w-10 h-10 rounded object-cover" />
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
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Gimnasio Empresarial</a></li>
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
