/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { StitchPageShell } from "@/components/stitch/stitch-behaviors";

export function TiendasEnLineaPage() {
  return (
    <StitchPageShell page="tiendas-en-linea">
<div className="min-h-screen flex flex-col">

    {/* HEADER OFICIAL */}
    

    <main className="flex-1 flex flex-col">

      {/* BLOQUE 01 — HERO PRINCIPAL (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-14 md:py-20 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Texto a la izquierda */}
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg-mobile md:text-display-lg text-azul-principal tracking-tight text-balance">
                Vende tus productos las 24 horas con tu propia tienda en línea.
              </h1>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="#planes" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal transition-colors duration-state-change shadow-md">
                  Ver precios
                </a>
                <a href="#proyectos" className="inline-flex items-center justify-center px-7 py-3.5 rounded bg-azul-principal text-white font-label text-label-lg font-semibold tracking-wide hover:bg-azul-profundo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal transition-colors duration-state-change shadow-md">
                  Ver proyectos
                </a>
              </div>
            </div>

            {/* Mockup visual de tienda en línea a la derecha */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <div className="relative w-full rounded-xl overflow-hidden shadow-2xl border border-light-outline-variant">
                <img src="/stitch-v2/images/tiendas_hero_ecommerce.webp" alt="Tienda en línea profesional en computadora y celular con catálogo de productos y carrito de compras" className="block w-full h-auto max-w-full object-cover" fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 02 — PROYECTOS REALIZADOS (AZUL PRINCIPAL) */}
      <section id="proyectos" className="bg-azul-principal text-white py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Algunos proyectos que hemos desarrollado.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Proyecto 1 */}
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-verde-acento/60 transition-colors duration-state-change">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/images/tiendas_proyecto_moda.webp" alt="Captura ilustrativa de tienda en línea de moda y accesorios en computadora portátil" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-azul-suave text-azul-principal font-label text-label-sm font-semibold">
                  Moda y Accesorios
                </span>
                <h3 className="font-headline text-headline-sm text-azul-principal">
                  Tienda Online Moda &amp; Estilo 01
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Catálogo visual por tallas y colores, carrito ágil y pagos integrados para convertir visitas de redes sociales en pedidos confirmados.
                </p>
              </div>
            </article>

            {/* Proyecto 2 */}
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-verde-acento/60 transition-colors duration-state-change">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/images/tiendas_proyecto_salud.webp" alt="Captura ilustrativa de tienda en línea de salud y cuidado personal en laptop" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-azul-suave text-azul-principal font-label text-label-sm font-semibold">
                  Salud y Cuidado Personal
                </span>
                <h3 className="font-headline text-headline-sm text-azul-principal">
                  Tienda Online Bienestar 02
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Tienda diseñada para presentar líneas de productos, packs promocionales, cálculo de envíos y checkout directo en pocos pasos.
                </p>
              </div>
            </article>

            {/* Proyecto 3 */}
            <article className="rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm hover:border-verde-acento/60 transition-colors duration-state-change">
              <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                <img src="/stitch-v2/images/tiendas_proyecto_hogar.webp" alt="Captura ilustrativa de tienda en línea de hogar y equipamiento en pantalla de escritorio" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 md:p-7 flex-1 flex flex-col gap-3">
                <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-azul-suave text-azul-principal font-label text-label-sm font-semibold">
                  Hogar y Equipamiento
                </span>
                <h3 className="font-headline text-headline-sm text-azul-principal">
                  Tienda Online Hogar &amp; Diseño 03
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  Arquitectura multi-categoría con filtros de búsqueda, fichas técnicas claras y gestión centralizada de inventario y entregas.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 03 — BENEFICIOS DE TENER UNA TIENDA EN LÍNEA (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10 md:gap-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight text-balance">
              Tu negocio necesita un canal propio para vender sin límites.
            </h2>
          </div>

          <div className="beneficios-marquee-viewport relative overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-light-surface to-transparent z-10" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-light-surface to-transparent z-10" aria-hidden="true"></div>

            <div className="beneficios-marquee-track">
              {/* Set principal */}
              <div className="flex items-stretch gap-6 md:gap-8 pr-6 md:pr-8">
                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_catalogo.webp" alt="Catálogo disponible 24/7" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Catálogo disponible 24/7</h3>
                  </div>
                </article>

                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_pagos.webp" alt="Cobros seguros y variados" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Cobros seguros y variados</h3>
                  </div>
                </article>

                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_stock.webp" alt="Control de pedidos y stock" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Control de pedidos y stock</h3>
                  </div>
                </article>

                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_confianza.webp" alt="Mayor confianza al comprar" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Mayor confianza al comprar</h3>
                  </div>
                </article>
              </div>

              {/* Set duplicado para bucle continuo */}
              <div className="flex items-stretch gap-6 md:gap-8 pr-6 md:pr-8" aria-hidden="true">
                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_catalogo.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Catálogo disponible 24/7</h3>
                  </div>
                </article>

                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_pagos.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Cobros seguros y variados</h3>
                  </div>
                </article>

                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_stock.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Control de pedidos y stock</h3>
                  </div>
                </article>

                <article className="w-[270px] sm:w-[300px] shrink-0 rounded-xl bg-light-surface-container border border-light-outline-variant overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                    <img src="/stitch-v2/images/tiendas_ben_confianza.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Mayor confianza al comprar</h3>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 04 — TIPOS DE TIENDAS EN LÍNEA (AZUL PRINCIPAL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Desarrollamos tiendas en línea según las necesidades de tu negocio.
            </h2>
          </div>

          <div className="beneficios-marquee-viewport relative overflow-hidden py-2">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-azul-principal to-transparent z-10" aria-hidden="true"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-azul-principal to-transparent z-10" aria-hidden="true"></div>

            <div className="beneficios-marquee-track">
              {/* Set principal */}
              <div className="flex items-stretch gap-6 md:gap-8 pr-6 md:pr-8">
                {/* Tipo 1: Catálogo con WhatsApp */}
                <article className="w-[310px] sm:w-[360px] shrink-0 rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                    <img src="/stitch-v2/images/tiendas_tipo_catalogo.webp" alt="Tienda catálogo con pedidos directos por WhatsApp mostrada en computadora y celular" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Catálogo con WhatsApp</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      Muestra tus productos con precios y recibe pedidos directos a tu WhatsApp.
                    </p>
                  </div>
                </article>

                {/* Tipo 2: Tienda con Pasarela de Pagos */}
                <article className="w-[310px] sm:w-[360px] shrink-0 rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                    <img src="/stitch-v2/images/tiendas_tipo_pasarela.webp" alt="Tienda online con pasarela de pagos y carrito de compras en computadora" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Tienda con Pasarela de Pagos</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      Vende en automático con carrito de compras y cobros con tarjeta, Yape o Plin.
                    </p>
                  </div>
                </article>

                {/* Tipo 3: Tienda Multi-categoría y B2B */}
                <article className="w-[310px] sm:w-[360px] shrink-0 rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                    <img src="/stitch-v2/images/tiendas_tipo_mayorista.webp" alt="Tienda en línea multi-categoría y mayorista en monitor de escritorio" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Tienda Multi-categoría y B2B</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      Catálogos amplios, precios por volumen e integraciones con pasarela de pagos y ERP.
                    </p>
                  </div>
                </article>
              </div>

              {/* Set duplicado para bucle continuo */}
              <div className="flex items-stretch gap-6 md:gap-8 pr-6 md:pr-8" aria-hidden="true">
                <article className="w-[310px] sm:w-[360px] shrink-0 rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                    <img src="/stitch-v2/images/tiendas_tipo_catalogo.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Catálogo con WhatsApp</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      Muestra tus productos con precios y recibe pedidos directos a tu WhatsApp.
                    </p>
                  </div>
                </article>

                <article className="w-[310px] sm:w-[360px] shrink-0 rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                    <img src="/stitch-v2/images/tiendas_tipo_pasarela.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Tienda con Pasarela de Pagos</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      Vende en automático con carrito de compras y cobros con tarjeta, Yape o Plin.
                    </p>
                  </div>
                </article>

                <article className="w-[310px] sm:w-[360px] shrink-0 rounded-xl border border-light-outline-variant bg-light-surface overflow-hidden flex flex-col shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container border-b border-light-outline-variant">
                    <img src="/stitch-v2/images/tiendas_tipo_mayorista.webp" alt="" className="w-full h-full object-cover object-center" loading="lazy" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-azul-principal">Tienda Multi-categoría y B2B</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      Catálogos amplios, precios por volumen e integraciones con pasarela de pagos y ERP.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 05 — CARACTERÍSTICAS Y FUNCIONALIDADES (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12 md:gap-14">
          <div className="max-w-4xl mx-auto text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight text-balance">
              Todo lo que tu negocio necesita para vender por internet de forma profesional.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 items-stretch">
            {/* 1. Diseño profesional y adaptable */}
            <article className="h-full rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-azul-principal/40 overflow-hidden flex flex-col shadow-sm transition-colors duration-state-change">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                <img src="/stitch-v2/images/tiendas_feat_diseno.webp" alt="Diseño profesional y adaptable a celulares, tablets y computadoras" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col gap-2 text-center">
                <h3 className="font-headline text-headline-sm text-azul-principal">Diseño profesional y adaptable</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Vitrina moderna optimizada para celulares, tablets y computadoras.
                </p>
              </div>
            </article>

            {/* 2. 100% Autoadministrable */}
            <article className="h-full rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-azul-principal/40 overflow-hidden flex flex-col shadow-sm transition-colors duration-state-change">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                <img src="/stitch-v2/images/tiendas_feat_panel.webp" alt="Panel autoadministrable para gestionar productos, precios y pedidos" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col gap-2 text-center">
                <h3 className="font-headline text-headline-sm text-azul-principal">100% Autoadministrable</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Sube productos, edita precios y gestiona pedidos desde un panel intuitivo.
                </p>
              </div>
            </article>

            {/* 3. Carrito y Pasarela de Pagos */}
            <article className="h-full rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-azul-principal/40 overflow-hidden flex flex-col shadow-sm transition-colors duration-state-change">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                <img src="/stitch-v2/images/tiendas_feat_pagos.webp" alt="Carrito de compras y pasarela de pagos con tarjetas, Yape y Plin" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col gap-2 text-center">
                <h3 className="font-headline text-headline-sm text-azul-principal">Carrito y Pasarela de Pagos</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Cobra en línea con tarjetas, Yape, Plin, transferencias o cupones.
                </p>
              </div>
            </article>

            {/* 4. Stock y Variantes */}
            <article className="h-full rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-azul-principal/40 overflow-hidden flex flex-col shadow-sm transition-colors duration-state-change">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                <img src="/stitch-v2/images/tiendas_feat_stock.webp" alt="Control de inventario, tallas, colores y variantes en tiempo real" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col gap-2 text-center">
                <h3 className="font-headline text-headline-sm text-azul-principal">Stock y Variantes</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Controla tallas, colores y disponibilidad de inventario en tiempo real.
                </p>
              </div>
            </article>

            {/* 5. Zonas y Tarifas de Envío */}
            <article className="h-full rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-azul-principal/40 overflow-hidden flex flex-col shadow-sm transition-colors duration-state-change">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                <img src="/stitch-v2/images/tiendas_feat_envios.webp" alt="Configuración de zonas de reparto, tarifas de envío y recojo en tienda" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col gap-2 text-center">
                <h3 className="font-headline text-headline-sm text-azul-principal">Zonas y Tarifas de Envío</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Configura tarifas por distrito, provincia o recojo en tienda.
                </p>
              </div>
            </article>

            {/* 6. SEO y Reportes de Ventas */}
            <article className="h-full rounded-xl bg-light-surface-container border border-light-outline-variant hover:border-azul-principal/40 overflow-hidden flex flex-col shadow-sm transition-colors duration-state-change">
              <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface">
                <img src="/stitch-v2/images/tiendas_feat_reportes.webp" alt="Optimización SEO en Google y reportes claros de ventas" className="w-full h-full object-cover object-center" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col gap-2 text-center">
                <h3 className="font-headline text-headline-sm text-azul-principal">SEO y Reportes de Ventas</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  Mejora tu visibilidad en Google y sigue tus ingresos y productos más vendidos.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 07 — NUESTRO PROCESO (AZUL PRINCIPAL) */}
      <section className="bg-azul-principal text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10 md:gap-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
              Así desarrollamos tu tienda en línea
            </h2>
          </div>

          {/* Timeline horizontal de 4 etapas visibles */}
          <div className="relative">
            <div className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-0.5 bg-white/25 z-0" aria-hidden="true"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch relative z-10">
              {/* Etapa 01 */}
              <article className="flex flex-col h-full">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-full bg-white text-azul-principal ring-4 ring-azul-principal font-headline text-body-sm font-bold flex items-center justify-center tabular-nums shadow-sm shrink-0">01</span>
                  <span className="px-3 py-1 rounded-full bg-azul-profundo border border-white/25 ring-4 ring-azul-principal font-label text-label-sm font-semibold text-white">Días 1–2</span>
                </div>
                <div className="flex-1 flex flex-col bg-light-surface border border-light-outline-variant rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container">
                    <img src="/stitch-v2/images/tiendas_etapa1_catalogo.webp" alt="Organización de catálogo de productos, categorías y zonas de envío" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <h3 className="font-headline text-headline-sm text-azul-principal font-bold leading-snug">
                      Diagnóstico y catálogo
                    </h3>
                    <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Categorías y productos</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Pagos y zonas de envío</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* Etapa 02 */}
              <article className="flex flex-col h-full">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-full bg-white text-azul-principal ring-4 ring-azul-principal font-headline text-body-sm font-bold flex items-center justify-center tabular-nums shadow-sm shrink-0">02</span>
                  <span className="px-3 py-1 rounded-full bg-azul-profundo border border-white/25 ring-4 ring-azul-principal font-label text-label-sm font-semibold text-white">Días 3–7</span>
                </div>
                <div className="flex-1 flex flex-col bg-light-surface border border-light-outline-variant rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container">
                    <img src="/stitch-v2/images/tiendas_etapa2_diseno.webp" alt="Diseño visual de la tienda en línea y configuración de pasarelas de pago" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <h3 className="font-headline text-headline-sm text-azul-principal font-bold leading-snug">
                      Diseño y configuración
                    </h3>
                    <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Vitrina con tu marca</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Pasarela de pagos y delivery</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* Etapa 03 */}
              <article className="flex flex-col h-full">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-full bg-white text-azul-principal ring-4 ring-azul-principal font-headline text-body-sm font-bold flex items-center justify-center tabular-nums shadow-sm shrink-0">03</span>
                  <span className="px-3 py-1 rounded-full bg-azul-profundo border border-white/25 ring-4 ring-azul-principal font-label text-label-sm font-semibold text-white">Días 8–9</span>
                </div>
                <div className="flex-1 flex flex-col bg-light-surface border border-light-outline-variant rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container">
                    <img src="/stitch-v2/images/tiendas_etapa3_pruebas.webp" alt="Pruebas reales de compra en celular y computadora antes del lanzamiento" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <h3 className="font-headline text-headline-sm text-azul-principal font-bold leading-snug">
                      Pruebas de compra
                    </h3>
                    <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Simulación de pagos</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Revisión en celular y PC</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* Etapa 04 */}
              <article className="flex flex-col h-full">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-10 h-10 rounded-full bg-verde-acento text-on-verde-acento ring-4 ring-azul-principal font-headline text-body-sm font-bold flex items-center justify-center tabular-nums shadow-sm shrink-0">04</span>
                  <span className="px-3 py-1 rounded-full bg-azul-profundo border border-white/25 ring-4 ring-azul-principal font-label text-label-sm font-semibold text-white">Día 10</span>
                </div>
                <div className="flex-1 flex flex-col bg-light-surface border border-light-outline-variant rounded-2xl overflow-hidden shadow-sm">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-light-surface-container">
                    <img src="/stitch-v2/images/tiendas_etapa4_lanzamiento.webp" alt="Lanzamiento de tienda en línea y capacitación para gestionar pedidos" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <h3 className="font-headline text-headline-sm text-azul-principal font-bold leading-snug">
                      Lanzamiento y entrega
                    </h3>
                    <ul className="mt-auto pt-3 border-t border-light-outline-variant flex flex-col gap-2 font-body text-body-sm text-light-on-surface">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Dominio propio y SSL</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-base text-verde-acento shrink-0" style={{"fontVariationSettings":"'FILL' 1"}} aria-hidden="true">check_circle</span>
                        <span>Capacitación de uso</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 08B — PLANES Y PRECIOS (BLANCO) */}
      <section id="planes" className="bg-light-surface text-light-on-surface py-16 md:py-24 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-12">
          <div className="text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight">
              Planes y precios
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Plan Catálogo */}
            <article className="rounded-2xl border border-light-outline-variant bg-light-surface p-7 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-azul-principal">Plan Catálogo</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">Catálogo Digital + Pedidos por WhatsApp</p>
              </div>

              <div className="flex items-baseline gap-1 text-azul-principal tabular-nums">
                <span className="font-headline text-headline-sm font-bold">S/</span>
                <span className="font-display text-display-lg font-extrabold tracking-tight">900</span>
              </div>

              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Reservas hoy con el 50% · el saldo se cancela a la entrega</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Dominio .com, Alojamiento Web y SSL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>100% Autoadministrable</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Carga inicial de hasta 25 productos</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Organización por categorías y buscador</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Resumen de pedido directo a WhatsApp</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimizado para PCs, Tablets y Smartphones</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Enlaces a redes sociales y Google Maps</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Capacitación incluida y garantía de 6 meses</span>
                </li>
              </ul>

              <a href="#cierre-comercial" className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal transition-colors duration-state-change">
                Reservar mi tienda
              </a>
            </article>

            {/* Plan Tienda Pro */}
            <article className="rounded-2xl border border-light-outline-variant bg-light-surface p-7 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-azul-principal">Plan Tienda Pro</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">Tienda Online + Pasarela de Pagos</p>
              </div>

              <div className="flex items-baseline gap-1 text-azul-principal tabular-nums">
                <span className="font-headline text-headline-sm font-bold">S/</span>
                <span className="font-display text-display-lg font-extrabold tracking-tight">1600</span>
              </div>

              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Reservas hoy con el 50% · el saldo se cancela a la entrega</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Dominio .com, Alojamiento Web y SSL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>100% Autoadministrable con control de stock</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Carga inicial de hasta 60 productos con variantes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Carrito de compras y checkout automatizado</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Pasarela de pagos (Tarjetas, Yape, Plin)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Configuración de zonas y tarifas de envío</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Cupones de descuento y promociones</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimización SEO básica y reportes de ventas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Capacitación incluida y garantía de 6 meses</span>
                </li>
              </ul>

              <a href="#cierre-comercial" className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal transition-colors duration-state-change">
                Reservar mi tienda
              </a>
            </article>

            {/* Plan Personalizado */}
            <article className="rounded-2xl border border-light-outline-variant bg-light-surface p-7 md:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-azul-principal">Plan Personalizado</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">Tienda e-commerce a medida</p>
              </div>

              <div className="flex items-baseline text-verde-texto">
                <span className="font-display text-headline-lg font-extrabold tracking-tight">¡COTIZA!</span>
              </div>

              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Dominio .com, Alojamiento Web y Certificado SSL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Diseño 100% personalizado a tu marca</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Catálogo amplio sin límite de categorías</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Integraciones especiales (ERP, facturación, CRM)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Precios mayoristas o listas diferenciadas B2B</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Múltiples almacenes o sucursales de despacho</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Optimización avanzada en SEO y analítica</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-lg text-verde-acento shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Acompañamiento técnico completo y garantía a medida</span>
                </li>
              </ul>

              <a href="#cierre-comercial" className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal transition-colors duration-state-change">
                Agendar reunión
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* BLOQUE 09 — CIERRE COMERCIAL (AZUL PRINCIPAL) */}
      <section id="cierre-comercial" className="bg-azul-principal text-white py-16 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Columna izquierda: Título y llamado a llenar el formulario */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-white tracking-tight text-balance">
                Tu próximo paso para vender más comienza con tu tienda en línea.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-azul-suave leading-relaxed text-pretty">
                Llena el formulario y un asesor te contactará para orientarte sobre qué tipo de tienda en línea es ideal para tu negocio.
              </p>
            </div>

            {/* Columna derecha: Formulario de contacto */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-light-surface text-light-on-surface p-6 sm:p-8 shadow-2xl border border-light-outline-variant">
                <form id="tiendas-form" className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="nombre" className="font-label text-label-sm font-semibold text-azul-principal">Nombre</label>
                    <input id="nombre" name="nombre" type="text" required placeholder="Tu nombre completo" className="rounded-lg border-light-outline-variant text-body-md focus:border-azul-principal focus:ring-azul-principal"  autoComplete="name" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="empresa" className="font-label text-label-sm font-semibold text-azul-principal">Empresa</label>
                    <input id="empresa" name="empresa" type="text" required placeholder="Nombre de tu empresa" className="rounded-lg border-light-outline-variant text-body-md focus:border-azul-principal focus:ring-azul-principal"  autoComplete="organization" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="tipo-tienda" className="font-label text-label-sm font-semibold text-azul-principal">Tipo de tienda</label>
                    <select id="tipo-tienda" name="tipo-tienda" required className="rounded-lg border-light-outline-variant text-body-md focus:border-azul-principal focus:ring-azul-principal">
                      <option value="">Selecciona una opción</option>
                      <option value="catalogo">Catálogo con pedidos por WhatsApp</option>
                      <option value="pasarela">Tienda Online con Pasarela de Pagos</option>
                      <option value="b2b">Tienda Multi-categoría y B2B</option>
                      <option value="orientacion">Aún no estoy seguro, necesito orientación</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="whatsapp" className="font-label text-label-sm font-semibold text-azul-principal">WhatsApp</label>
                    <input id="whatsapp" name="whatsapp" type="tel" required placeholder="+51 900 000 000" className="rounded-lg border-light-outline-variant text-body-md focus:border-azul-principal focus:ring-azul-principal"  autoComplete="tel" />
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label htmlFor="descripcion" className="font-label text-label-sm font-semibold text-azul-principal">Descripción del proyecto</label>
                    <textarea id="descripcion" name="descripcion" rows={3} required placeholder="Cuéntanos brevemente qué productos vendes y cómo te gustaría cobrar y entregar" className="rounded-lg border-light-outline-variant text-body-md focus:border-azul-principal focus:ring-azul-principal"></textarea>
                  </div>

                  <div className="sm:col-span-2 pt-1">
                    <button type="submit" className="w-full inline-flex items-center justify-center px-8 py-4 rounded-lg bg-azul-principal text-white font-label text-label-lg font-bold tracking-wide hover:bg-azul-profundo hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal transition-colors duration-state-change shadow-md cursor-pointer">
                      Quiero agendar una reunión
                    </button>
                  </div>

                  <div id="form-feedback" className="sm:col-span-2 hidden rounded-lg bg-verde-suave border border-verde-acento p-4 flex items-start gap-2.5 text-azul-profundo font-body text-body-sm" role="status" aria-live="polite">
                    <span className="material-symbols-outlined text-xl text-verde-acento shrink-0" aria-hidden="true">check_circle</span>
                    <span>¡Gracias por contactarnos! Hemos recibido tus datos y un asesor de Expándete Más se contactará contigo pronto.</span>
                  </div>
                </form>
              </div>
              <div id="tiendas-form-toast" role="status" aria-live="polite" className="hidden fixed bottom-6 right-6 z-50 max-w-sm bg-azul-profundo text-white px-5 py-4 rounded-lg shadow-2xl border border-verde-acento">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-xl text-verde-acento shrink-0" aria-hidden="true">check_circle</span>
                  <p className="font-body text-body-sm leading-snug">¡Gracias por contactarnos! Un asesor de Expándete Más se contactará contigo pronto.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 08 — PREGUNTAS FRECUENTES (BLANCO) */}
      <section className="bg-light-surface text-light-on-surface py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-10">
          <div className="text-center">
            <h2 data-design-text-token="headline-lg" className="font-display text-headline-lg-mobile md:text-headline-lg text-azul-principal tracking-tight">
              Preguntas frecuentes.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
            <details className="group py-5" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-azul-principal">
                <span>¿Cómo se define la inversión de una tienda en línea?</span>
                <span className="material-symbols-outlined text-verde-acento transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Depende del tipo de tienda (catálogo por WhatsApp, tienda con pasarela de pagos o proyecto B2B a medida), la cantidad inicial de productos y las integraciones de pago o envío que requiera tu negocio.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-azul-principal">
                <span>¿Qué métodos de pago puedo aceptar en mi tienda?</span>
                <span className="material-symbols-outlined text-verde-acento transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Integramos pasarelas de pago compatibles con tarjetas de crédito y débito, Yape, Plin, transferencias bancarias y pago contra entrega según tu operación.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-azul-principal">
                <span>¿Puedo subir nuevos productos y controlar mi stock?</span>
                <span className="material-symbols-outlined text-verde-acento transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Sí. Tu tienda es 100% autoadministrable: podrás agregar productos, editar precios, gestionar variantes, activar ofertas y revisar el estado de cada pedido con capacitación incluida.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-azul-principal">
                <span>¿Cómo se configuran los envíos y entregas?</span>
                <span className="material-symbols-outlined text-verde-acento transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Configuramos tarifas diferenciadas por zona, distrito o provincia, opción de recojo en tienda y reglas de envío gratis según el monto de compra.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-azul-principal">
                <span>¿Qué pasa con el dominio, hosting y certificado SSL?</span>
                <span className="material-symbols-outlined text-verde-acento transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Incluimos la configuración de tu dominio propio, alojamiento web y certificado de seguridad SSL para que tus clientes naveguen y paguen con total confianza.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-headline text-headline-sm text-azul-principal">
                <span>¿Puedo conectar la tienda con campañas de publicidad digital?</span>
                <span className="material-symbols-outlined text-verde-acento transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="pt-3 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Sí. Dejamos la tienda lista para conectarse con Meta Ads, Google Ads y herramientas de analítica para medir visitas, carritos iniciados y compras completadas.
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
              <li><a href="#top" className="font-body text-body-sm text-verde-acento font-semibold hover:text-white transition-colors duration-state-change">Tiendas en Línea</a></li>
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
