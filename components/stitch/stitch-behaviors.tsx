"use client";

import { useEffect, useRef } from "react";
import { SiteNavbar } from "./site-navbar";

export type StitchPageId =
  | "inicio"
  | "agenda-rentable"
  | "capacitaciones-afina"
  | "gestion-empresarial-crea"
  | "gimnasio-empresarial"
  | "impulso-comercial"
  | "recursos-gratis"
  | "sitios-web"
  | "tiendas-en-linea";

interface StitchPageShellProps {
  page: StitchPageId;
  children: React.ReactNode;
}

const AFINA_RETOS: Record<string, Array<{ value: string; label: string }>> = {
  ventas: [
    {
      value: "ventas_seguimiento",
      label: "Se pierden cotizaciones por falta de seguimiento",
    },
    {
      value: "ventas_objeciones",
      label: "Les cuesta defender el precio y cerrar la venta",
    },
    {
      value: "ventas_prospeccion",
      label: "Dependen solo de clientes que llegan solos",
    },
  ],
  servicio: [
    {
      value: "servicio_quejas",
      label: "Demoras o quejas frecuentes en la atención",
    },
    {
      value: "servicio_recompra",
      label: "Los clientes compran una vez y no regresan",
    },
    {
      value: "servicio_estandar",
      label: "Cada asesor atiende a su manera sin un estándar",
    },
  ],
  equipos: [
    {
      value: "equipos_acuerdos",
      label: "No se cumplen acuerdos entre áreas y hay retrasos",
    },
    {
      value: "equipos_errores",
      label: "Se repiten errores y nadie asume la responsabilidad",
    },
    {
      value: "equipos_comunicacion",
      label: "Falta comunicación clara en el día a día",
    },
  ],
  liderazgo: [
    {
      value: "liderazgo_dependencia",
      label: "Todo depende de ti y no resuelven sin consultarte",
    },
    {
      value: "liderazgo_firmeza",
      label: "Jefes sin firmeza para exigir metas y corregir fallas",
    },
    {
      value: "liderazgo_delegacion",
      label: "No saben delegar ni dar seguimiento a su equipo",
    },
  ],
};

const IMPULSO_PAQUETES_MAP: Record<string, string> = {
  "Videos creados con inteligencia artificial|3 videos (S/550)":
    "Videos con IA: 3 videos – S/550",
  "Videos creados con inteligencia artificial|5 videos (S/900)":
    "Videos con IA: 5 videos – S/900",
  "Videos creados con inteligencia artificial|8 videos (S/1,200)":
    "Videos con IA: 8 videos – S/1,200",
  "Producción audiovisual presencial|2 videos (S/700)":
    "Producción presencial: 2 videos – S/700",
  "Producción audiovisual presencial|4 videos (S/1,000)":
    "Producción presencial: 4 videos – S/1,000",
  "Producción audiovisual presencial|6 videos (S/1,400)":
    "Producción presencial: 6 videos – S/1,400",
};

const SITIOS_PROCESS_STEPS = [
  {
    img: "/stitch/sitios-web/image_9.webp",
    alt: "Reunión de planificación y diagnóstico de un proyecto web",
    icon: "assignment",
    title: "Conocemos tu empresa.",
    desc: "Conversamos contigo para comprender tu empresa, sus servicios, objetivos comerciales y necesidades digitales.",
    activities: [
      "Diagnóstico inicial",
      "Definición de objetivos",
      "Planificación de estructura",
    ],
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrDTR6erdo2hTr94u09Fh7jN19atqYlmCS5OtxAOu_10GHFNEMkntHPiWzhvUIdDBjtLJ3FpcnSld61gu9ijCumKO-lrpO2O0HOdHo5KA0rvaJ1OJBiJWp0L9oaeskUXNPnapiUlXEJBVnhT45e8zo1U9IBCcVObgqPPOTm3gbOTXOEgw9M0p3tLlRlCfy37hSL9E1Y1qMzS1itY-Sdu6Uu4lzySGQJSfAPKdlTEXpEVNIOrFSf1VCAW_m1RkEAJQw",
    alt: "Diseñador trabajando en una interfaz web profesional",
    icon: "design_services",
    title: "Damos forma a tu sitio web.",
    desc: "Transformamos la planificación en una experiencia digital profesional, alineada con tu marca y las necesidades de tus clientes.",
    activities: [
      "Diseño visual",
      "Desarrollo web",
      "Integración de funcionalidades",
    ],
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAyaaREuqvcltDX6W_ExKhvxXpHiopilSy9oGtdksOUqxN7UBiENxHL6CzsV9P92d4lcZDbTjkQ7bZCD2e4HBR15yS6A586inn7s3dSJDL2FBaW5jeZ1OFDi8PYXeIFGe61njgcQL5tSFt0L1S2GYaBciCamxAel6wtCGsrwLTs7FYpay9_Ud4jl1Jsm-e7CpYHSvA3FfenzwstixGfcTf6hlhYQj9ka5IQsj6Pc6QBBowbZMr5TcoK1aAEiEsuGLfj",
    alt: "Profesional comprobando un sitio web en diferentes dispositivos",
    icon: "devices",
    title: "Revisamos cada detalle.",
    desc: "Evaluamos contigo el diseño, contenido y funcionamiento del sitio web antes de su publicación.",
    activities: ["Revisión visual", "Pruebas funcionales", "Ajustes finales"],
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrB8gPt0pkNSz16kRZqzpz0_6Y8aVpe7mC8gAUmIdRQ6J8QEpms2nL_mzxgvjMTlPGAaAWTo14GoXQy7E_yYBTRCV3BF0PsLwi1DjoT1nPmluv0VGhRybq1HORyILBE0iHz6FHIwoCqxRk0vTmhbEGge8ZyegRRl2kxFJc075Gmt2gfUyDY6DSuWE6zNidXPcQ1JR9NKWUjCk3C1CBDrGMV-Lzcleqp5G6-qwdQtY8nz9LU67nphj35w_0mMJLaGnmWi7yg",
    alt: "Sitio web terminado y visualizado en una computadora",
    icon: "rocket_launch",
    title: "Tu sitio web entra en funcionamiento.",
    desc: "Realizamos la configuración final y publicamos tu sitio web, verificando su correcta visualización y funcionamiento.",
    activities: ["Configuración", "Publicación", "Entrega"],
  },
];

declare global {
  interface Window {
    __solicitudesReunion?: Array<Record<string, string>>;
  }
}

export function StitchPageShell({ page, children }: StitchPageShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: Array<() => void> = [];
    const timers: Array<ReturnType<typeof setTimeout>> = [];

    const on = <K extends keyof HTMLElementEventMap>(
      el: EventTarget | null,
      type: K | string,
      handler: EventListenerOrEventListenerObject,
      options?: AddEventListenerOptions | boolean
    ) => {
      if (!el) return;
      el.addEventListener(type, handler, options);
      cleanups.push(() => el.removeEventListener(type, handler, options));
    };

    // 1. Page-specific Stitch behaviors (mobile navbar is managed directly by SiteNavbar)
    if (page === "inicio") {
      const carousel = root.querySelector<HTMLElement>("#crea-carousel");
      const prevBtn = root.querySelector<HTMLButtonElement>("#crea-prev");
      const nextBtn = root.querySelector<HTMLButtonElement>("#crea-next");
      const dots = root.querySelectorAll<HTMLButtonElement>("#crea-dots button");

      if (carousel && prevBtn && nextBtn) {
        const getStep = () => {
          const item = carousel.firstElementChild;
          return item ? item.getBoundingClientRect().width + 24 : 319;
        };

        const updateButtons = () => {
          const maxScroll = carousel.scrollWidth - carousel.clientWidth;
          prevBtn.disabled = carousel.scrollLeft <= 4;
          nextBtn.disabled = carousel.scrollLeft >= maxScroll - 4;
          if (dots.length) {
            const step = getStep();
            let activeIdx = Math.round(carousel.scrollLeft / step);
            if (carousel.scrollLeft >= maxScroll - 8) activeIdx = dots.length - 1;
            dots.forEach((dot, idx) => {
              const isActive = idx === activeIdx;
              dot.className = isActive
                ? "w-6 h-2 rounded-full bg-[#42AA34] transition-all"
                : "w-2 h-2 rounded-full bg-white/35 hover:bg-white/60 transition-all";
            });
          }
        };

        on(prevBtn, "click", () => {
          carousel.scrollBy({ left: -getStep(), behavior: "smooth" });
        });
        on(nextBtn, "click", () => {
          carousel.scrollBy({ left: getStep(), behavior: "smooth" });
        });
        dots.forEach((dot) => {
          on(dot, "click", () => {
            const idx = Number(dot.getAttribute("data-index") || 0);
            const items = carousel.children;
            if (items[idx]) {
              items[idx].scrollIntoView({
                behavior: "smooth",
                inline: idx === items.length - 1 ? "end" : "start",
                block: "nearest",
              });
            }
          });
        });
        on(carousel, "scroll", updateButtons, { passive: true });
        on(window, "resize", updateButtons);
        updateButtons();
      }
    }

    if (page === "agenda-rentable") {
      root.querySelectorAll<HTMLAnchorElement>(".smooth-scroll-btn").forEach((btn) => {
        on(btn, "click", (e) => {
          const targetId = btn.getAttribute("href");
          if (!targetId || targetId.charAt(0) !== "#") return;
          const targetEl = root.querySelector(targetId);
          if (!targetEl) return;
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          if (targetId === "#formulario-plan") {
            timers.push(
              setTimeout(() => {
                const input = root.querySelector<HTMLElement>("#lead-nombre");
                input?.focus();
              }, 350)
            );
          }
        });
      });

      let toastTimer: ReturnType<typeof setTimeout> | null = null;
      window.__solicitudesReunion = window.__solicitudesReunion || [];

      root.querySelectorAll<HTMLFormElement>(".lead-form").forEach((form) => {
        on(form, "submit", (e) => {
          e.preventDefault();
          if (typeof form.reportValidity === "function" && !form.reportValidity()) {
            return;
          }

          const nombreField = form.querySelector<HTMLInputElement>("#lead-nombre");
          const actividadField = form.querySelector<HTMLInputElement>("#lead-actividad");
          const whatsappField = form.querySelector<HTMLInputElement>("#lead-whatsapp");
          const ciudadField = form.querySelector<HTMLInputElement>("#lead-ciudad");
          const planField = form.querySelector<HTMLSelectElement>("#select-plan");

          const solicitud = {
            tipo: "solicitud_reunion",
            servicio: "agenda_rentable",
            estado: "pendiente_coordinacion",
            nombresApellidos: nombreField ? nombreField.value.trim() : "",
            actividadEmpresa: actividadField ? actividadField.value.trim() : "",
            whatsapp: whatsappField ? whatsappField.value.trim() : "",
            ciudad: ciudadField ? ciudadField.value.trim() : "",
            planInteres: planField ? planField.value : "",
            fechaRegistro: new Date().toISOString(),
          };

          window.__solicitudesReunion?.push(solicitud);
          form.dataset.lastSubmission = JSON.stringify(solicitud);
          form.dispatchEvent(
            new CustomEvent("solicitud-reunion", { detail: solicitud, bubbles: true })
          );

          const feedback = form.querySelector<HTMLElement>(".form-feedback");
          if (feedback) {
            feedback.textContent =
              "¡Gracias por contactarnos! Hemos recibido tus datos. Un asesor de Expándete Más se contactará contigo pronto.";
            feedback.classList.remove("hidden");
          }
          const toast = root.querySelector<HTMLElement>("#agenda-form-toast");
          if (toast) {
            toast.classList.remove("hidden");
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
              toast.classList.add("hidden");
            }, 5000);
            timers.push(toastTimer);
          }
          form.reset();
        });
      });
    }

    if (page === "capacitaciones-afina") {
      const areaInputs = root.querySelectorAll<HTMLInputElement>('input[name="area"]');
      const retoSelect = root.querySelector<HTMLSelectElement>("#afina-reto");

      const actualizarRetos = (area: string) => {
        if (!retoSelect || !AFINA_RETOS[area]) return;
        retoSelect.innerHTML = "";
        AFINA_RETOS[area].forEach((item) => {
          const opt = document.createElement("option");
          opt.value = item.value;
          opt.textContent = item.label;
          retoSelect.appendChild(opt);
        });
      };

      areaInputs.forEach((input) => {
        on(input, "change", () => {
          if (input.checked) {
            actualizarRetos(input.value);
          }
        });
      });

      const form = root.querySelector<HTMLFormElement>("#afina-form");
      const feedback = root.querySelector<HTMLElement>("#afina-feedback");
      if (form && feedback) {
        on(form, "submit", (e) => {
          e.preventDefault();
          feedback.classList.remove("hidden");
          form.reset();
          actualizarRetos("ventas");
        });
      }
    }

    if (page === "gestion-empresarial-crea") {
      const notice = root.querySelector<HTMLElement>("#route-notice");
      const noticeText = root.querySelector<HTMLElement>("#route-notice-text");
      let noticeTimer: ReturnType<typeof setTimeout> | null = null;

      root.querySelectorAll<HTMLElement>(".route-btn").forEach((btn) => {
        on(btn, "click", () => {
          const dest = btn.getAttribute("data-destination");
          if (!notice || !noticeText || !dest) return;
          noticeText.textContent = "Enlace preparado para conectar con: " + dest;
          notice.classList.remove("hidden");
          if (noticeTimer) clearTimeout(noticeTimer);
          noticeTimer = setTimeout(() => {
            notice.classList.add("hidden");
          }, 3000);
          timers.push(noticeTimer);
        });
      });

      let creaToastTimer: ReturnType<typeof setTimeout> | null = null;
      const creaForm = root.querySelector<HTMLFormElement>("#formulario-crea form");
      if (creaForm) {
        on(creaForm, "submit", (e) => {
          e.preventDefault();
          const fb = root.querySelector<HTMLElement>("#crea-form-feedback");
          fb?.classList.remove("hidden");
          const toast = root.querySelector<HTMLElement>("#crea-form-toast");
          if (toast) {
            toast.classList.remove("hidden");
            if (creaToastTimer) clearTimeout(creaToastTimer);
            creaToastTimer = setTimeout(() => {
              toast.classList.add("hidden");
            }, 5000);
            timers.push(creaToastTimer);
          }
          creaForm.reset();
        });
      }
    }

    if (page === "gimnasio-empresarial") {
      const joinBtn = root.querySelector<HTMLElement>("#join-whatsapp-btn");
      const modal = root.querySelector<HTMLElement>("#comunidad-modal");
      const modalCloseX = root.querySelector<HTMLElement>("#modal-close-x");
      const modalOkBtn = root.querySelector<HTMLElement>("#modal-ok-btn");

      const closeModal = () => {
        if (modal) modal.hidden = true;
      };

      on(joinBtn, "click", () => {
        if (modal) modal.hidden = false;
      });
      on(modalCloseX, "click", closeModal);
      on(modalOkBtn, "click", closeModal);
      on(modal, "click", (e) => {
        if (e.target === modal) closeModal();
      });
      on(document, "keydown", (e) => {
        if ((e as KeyboardEvent).key === "Escape" && modal && !modal.hidden) {
          closeModal();
        }
      });
    }

    if (page === "impulso-comercial") {
      const notice = root.querySelector<HTMLElement>("#route-notice");
      const noticeText = root.querySelector<HTMLElement>("#route-notice-text");
      let noticeTimer: ReturnType<typeof setTimeout> | null = null;

      root.querySelectorAll<HTMLElement>(".route-btn").forEach((btn) => {
        on(btn, "click", () => {
          const dest = btn.getAttribute("data-destination");
          if (!notice || !noticeText || !dest) return;
          noticeText.textContent = "Espacio preparado para reproducir: " + dest;
          notice.classList.remove("hidden");
          if (noticeTimer) clearTimeout(noticeTimer);
          noticeTimer = setTimeout(() => {
            notice.classList.add("hidden");
          }, 3000);
          timers.push(noticeTimer);
        });
      });

      const formSection = root.querySelector<HTMLElement>("#formulario-plan");
      const leadForm = root.querySelector<HTMLFormElement>("#form-ventas-whatsapp");
      const selectPlan = root.querySelector<HTMLSelectElement>("#select-plan");

      root.querySelectorAll<HTMLElement>(".plan-select-btn").forEach((btn) => {
        on(btn, "click", (e) => {
          e.preventDefault();
          const servicio = btn.getAttribute("data-servicio");
          const modalidad = btn.getAttribute("data-modalidad");
          const paquete = btn.getAttribute("data-paquete");
          const targetOption =
            servicio ||
            (modalidad && paquete ? IMPULSO_PAQUETES_MAP[`${modalidad}|${paquete}`] : "");

          if (selectPlan && targetOption) {
            selectPlan.value = targetOption;
          }
          if (leadForm) {
            if (modalidad && paquete) {
              leadForm.dataset.modalidadSeleccionada = modalidad;
              leadForm.dataset.paqueteSeleccionado = paquete;
            } else {
              delete leadForm.dataset.modalidadSeleccionada;
              delete leadForm.dataset.paqueteSeleccionado;
            }
          }
          formSection?.scrollIntoView({ behavior: "smooth", block: "start" });
          timers.push(
            setTimeout(() => {
              const input = root.querySelector<HTMLElement>("#lead-nombre");
              input?.focus();
            }, 350)
          );
        });
      });

      window.__solicitudesReunion = window.__solicitudesReunion || [];
      root.querySelectorAll<HTMLFormElement>(".lead-form").forEach((form) => {
        on(form, "submit", (e) => {
          e.preventDefault();
          if (typeof form.reportValidity === "function" && !form.reportValidity()) {
            return;
          }

          const nombreField = form.querySelector<HTMLInputElement>("#lead-nombre");
          const actividadField = form.querySelector<HTMLInputElement>("#lead-actividad");
          const whatsappField = form.querySelector<HTMLInputElement>("#lead-whatsapp");
          const ciudadField = form.querySelector<HTMLInputElement>("#lead-ciudad");
          const planField = form.querySelector<HTMLSelectElement>("#select-plan");

          const solicitud = {
            tipo: "solicitud_reunion",
            estado: "pendiente_coordinacion",
            nombresApellidos: nombreField ? nombreField.value.trim() : "",
            actividadEmpresa: actividadField ? actividadField.value.trim() : "",
            whatsapp: whatsappField ? whatsappField.value.trim() : "",
            ciudad: ciudadField ? ciudadField.value.trim() : "",
            planInteres: planField ? planField.value : "",
            modalidadAudiovisual: form.dataset.modalidadSeleccionada || "",
            paqueteAudiovisual: form.dataset.paqueteSeleccionado || "",
            fechaRegistro: new Date().toISOString(),
          };

          window.__solicitudesReunion?.push(solicitud);
          form.dataset.lastSubmission = JSON.stringify(solicitud);
          form.dispatchEvent(
            new CustomEvent("solicitud-reunion", { detail: solicitud, bubbles: true })
          );

          const feedback = form.querySelector<HTMLElement>(".form-feedback");
          if (feedback) {
            feedback.textContent =
              "¡Gracias por contactarnos! Hemos recibido tus datos. Un asesor de Expándete Más se comunicará contigo pronto.";
            feedback.classList.remove("hidden");
          }
          if (notice && noticeText) {
            noticeText.textContent =
              "¡Gracias por contactarnos! Un asesor de Expándete Más se contactará contigo pronto.";
            notice.classList.remove("hidden");
            if (noticeTimer) clearTimeout(noticeTimer);
            noticeTimer = setTimeout(() => {
              notice.classList.add("hidden");
            }, 5000);
            timers.push(noticeTimer);
          }
          form.reset();
        });
      });
    }

    if (page === "recursos-gratis") {
      root.querySelectorAll<HTMLFormElement>(".card-download-form").forEach((form) => {
        on(form, "submit", (e) => {
          e.preventDefault();
          const card = form.closest("article");
          if (!card) return;
          const correoInput = form.querySelector<HTMLInputElement>('input[name="correo"]');
          const correo = correoInput?.value ? correoInput.value.trim() : "tu correo";
          const successBox = card.querySelector<HTMLElement>(".card-download-success");
          const successMsg = card.querySelector<HTMLElement>(".card-success-msg");
          const directBtn = card.querySelector<HTMLButtonElement>(".card-direct-btn");

          if (successMsg) {
            successMsg.textContent = `¡Listo! Descarga habilitada y copia enviada a ${correo}.`;
          }
          form.hidden = true;
          if (successBox) successBox.hidden = false;

          if (directBtn && !directBtn.dataset.bound) {
            directBtn.dataset.bound = "1";
            on(directBtn, "click", () => {
              const label = directBtn.querySelector("span");
              if (label) label.textContent = "Descarga iniciada";
            });
          }
        });
      });
    }

    if (page === "sitios-web") {
      const form = root.querySelector<HTMLFormElement>("#sitios-web-form");
      const feedback = root.querySelector<HTMLElement>("#form-feedback");
      const toast = root.querySelector<HTMLElement>("#sitios-form-toast");
      let toastTimer: ReturnType<typeof setTimeout> | null = null;

      if (form && feedback) {
        on(form, "submit", (e) => {
          e.preventDefault();
          feedback.classList.remove("hidden");
          if (toast) {
            toast.classList.remove("hidden");
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
              toast.classList.add("hidden");
            }, 5000);
            timers.push(toastTimer);
          }
          form.reset();
        });
      }

      const tabs = root.querySelectorAll<HTMLButtonElement>(".process-tab");
      const stepImg = root.querySelector<HTMLImageElement>("#process-step-img");
      const stepIcon = root.querySelector<HTMLElement>("#process-step-icon");
      const stepTitle = root.querySelector<HTMLElement>("#process-step-title");
      const stepDesc = root.querySelector<HTMLElement>("#process-step-desc");
      const stepActivities = root.querySelector<HTMLElement>("#process-step-activities");

      if (stepImg) {
        on(stepImg, "error", () => {
          if (!stepImg.src.endsWith("/stitch/sitios-web/image_9.webp")) {
            stepImg.src = "/stitch/sitios-web/image_9.webp";
          }
        });
      }

      if (tabs.length && stepImg && stepIcon && stepTitle && stepDesc && stepActivities) {
        tabs.forEach((tab) => {
          on(tab, "click", () => {
            const idx = parseInt(tab.getAttribute("data-process-tab") || "0", 10);
            const data = SITIOS_PROCESS_STEPS[idx];
            if (!data) return;

            tabs.forEach((t) => {
              const badge = t.querySelector<HTMLElement>(".process-badge");
              t.setAttribute("aria-selected", "false");
              t.classList.remove("bg-[#134487]", "text-white", "shadow-sm");
              t.classList.add("text-slate-700", "hover:bg-white/70");
              if (badge) {
                badge.classList.remove("bg-[#42AA34]", "text-[#0B2C5C]");
                badge.classList.add("bg-[#42AA34]/15", "text-[#134487]");
              }
            });

            const activeBadge = tab.querySelector<HTMLElement>(".process-badge");
            tab.setAttribute("aria-selected", "true");
            tab.classList.add("bg-[#134487]", "text-white", "shadow-sm");
            tab.classList.remove("text-slate-700", "hover:bg-white/70");
            if (activeBadge) {
              activeBadge.classList.add("bg-[#42AA34]", "text-[#0B2C5C]");
              activeBadge.classList.remove("bg-[#42AA34]/15", "text-[#134487]");
            }

            stepImg.src = data.img;
            stepImg.alt = data.alt;
            stepIcon.textContent = data.icon;
            stepTitle.textContent = data.title;
            stepDesc.textContent = data.desc;

            stepActivities.textContent = "";
            data.activities.forEach((act) => {
              const li = document.createElement("li");
              li.className = "flex items-center gap-2.5";

              const iconSpan = document.createElement("span");
              iconSpan.className =
                "material-symbols-outlined text-xl text-[#42AA34] shrink-0";
              iconSpan.style.fontVariationSettings = "'FILL' 1";
              iconSpan.setAttribute("aria-hidden", "true");
              iconSpan.textContent = "check_circle";

              const textSpan = document.createElement("span");
              textSpan.textContent = act;

              li.appendChild(iconSpan);
              li.appendChild(textSpan);
              stepActivities.appendChild(li);
            });
          });
        });
      }
    }

    if (page === "tiendas-en-linea") {
      const form = root.querySelector<HTMLFormElement>("#tiendas-form");
      const feedback = root.querySelector<HTMLElement>("#form-feedback");
      const toast = root.querySelector<HTMLElement>("#tiendas-form-toast");
      let toastTimer: ReturnType<typeof setTimeout> | null = null;

      if (form && feedback) {
        on(form, "submit", (e) => {
          e.preventDefault();
          feedback.classList.remove("hidden");
          if (toast) {
            toast.classList.remove("hidden");
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
              toast.classList.add("hidden");
            }, 5000);
            timers.push(toastTimer);
          }
          form.reset();
        });
      }
    }

    return () => {
      cleanups.forEach((fn) => fn());
      timers.forEach((t) => clearTimeout(t));
    };
  }, [page]);

  return (
    <div ref={rootRef}>
      <SiteNavbar page={page} />
      {children}
    </div>
  );
}
