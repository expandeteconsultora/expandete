"use client";

import { useEffect, useId, useRef, useState } from "react";

const DEFAULT_PUBLIC_URL = "https://calendar.app.google/gtZQPzSHPQgeHBW78";
const DEFAULT_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ07Oio0j8TWEfMbt8qGcmHXNacPhhBwvDidcv_sh_JBIoeBMuVGt400Nvg34yzelNMF18LuxTo2?gv=true";

export interface CalendarBookingCtaProps {
  publicUrl?: string;
  embedUrl?: string;
  buttonLabel?: string;
  modalTitle?: string;
  modalSubtitle?: string;
  cardTitle?: string;
  cardDescription?: string;
  footerNote?: string;
  listenToPlanEvent?: boolean;
}

export function CalendarBookingCta({
  publicUrl = DEFAULT_PUBLIC_URL,
  embedUrl = DEFAULT_EMBED_URL,
  buttonLabel = "Agendar una reunión",
  modalTitle = "Agendar una reunión",
  modalSubtitle = "Expándete Más — Impulso Comercial",
  cardTitle = "Reserva tu espacio en menos de un minuto",
  cardDescription = "Selecciona la fecha y hora disponible directamente desde nuestro calendario.",
  footerNote = "Reunión personalizada con un asesor de Expándete Más",
  listenToPlanEvent = true,
}: CalendarBookingCtaProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setIsOpen(false);
      setIsLoaded(false);
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without native <dialog closedby="any">
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    const handlePlanSelected = (event: Event) => {
      const detail = (event as CustomEvent<{ plan?: string }>).detail;
      if (detail?.plan) {
        setSelectedPlan(detail.plan);
      }
    };
    if (listenToPlanEvent) {
      window.addEventListener("impulso-plan-selected", handlePlanSelected);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (listenToPlanEvent) {
        window.removeEventListener("impulso-plan-selected", handlePlanSelected);
      }
      cleanupFallback?.();
    };
  }, [listenToPlanEvent]);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setIsOpen(true);
    dialog.showModal();
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  return (
    <>
      <div className="bg-white text-azul-profundo rounded-2xl border border-slate-200 border-t-4 border-t-verde-acento p-7 sm:p-10 shadow-xl flex flex-col items-center text-center gap-6">
        {selectedPlan ? (
          <p
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 rounded-full bg-verde-suave border border-verde-acento/30 px-4 py-1.5 font-body text-xs sm:text-sm font-semibold text-verde-texto"
          >
            <span
              className="material-symbols-outlined text-base text-verde-acento shrink-0"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span>Interés seleccionado: {selectedPlan}</span>
          </p>
        ) : null}

        <div className="flex flex-col items-center gap-2 max-w-lg">
          <p className="font-display text-lg sm:text-xl font-bold text-azul-profundo">
            {cardTitle}
          </p>
          <p className="font-body text-sm sm:text-base text-slate-600 leading-relaxed">
            {cardDescription}
          </p>
        </div>

        <button
          id="open-calendar-booking-btn"
          type="button"
          onClick={openModal}
          className="w-full sm:w-auto min-w-[260px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-azul-principal text-white px-8 py-4 font-display text-sm md:text-base font-bold uppercase tracking-wider shadow-lg transition-colors duration-state-change hover:bg-azul-profundo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal focus-visible:ring-offset-2"
        >
          <span
            className="material-symbols-outlined text-xl shrink-0"
            aria-hidden="true"
          >
            calendar_month
          </span>
          <span>{buttonLabel}</span>
        </button>

        <p className="font-body text-xs text-slate-500">{footerNote}</p>
      </div>

      <dialog
        ref={dialogRef}
        id="calendar-booking-modal"
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={titleId}
        className="m-auto w-[calc(100vw-1rem)] sm:w-[min(94vw,1000px)] h-[92dvh] sm:h-[min(88dvh,740px)] max-w-none max-h-none bg-transparent p-0 border-0 overflow-visible"
      >
        <div className="w-full h-full bg-white text-azul-profundo rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-slate-200 bg-light-surface shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-9 h-9 rounded-lg bg-azul-suave text-azul-principal flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-xl">
                  calendar_month
                </span>
              </span>
              <div className="min-w-0">
                <h1
                  id={titleId}
                  className="font-display text-base sm:text-lg font-bold text-azul-profundo truncate"
                >
                  {modalTitle}
                </h1>
                <p className="font-body text-xs text-slate-500 truncate">
                  {modalSubtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 font-label text-xs font-semibold text-azul-principal hover:bg-azul-suave transition-colors duration-state-change"
              >
                <span>Abrir en pestaña nueva</span>
                <span
                  className="material-symbols-outlined text-sm"
                  aria-hidden="true"
                >
                  open_in_new
                </span>
              </a>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Cerrar ventana de agendamiento"
                autoFocus
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-azul-profundo transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azul-principal"
              >
                <span
                  className="material-symbols-outlined text-xl"
                  aria-hidden="true"
                >
                  close
                </span>
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 w-full bg-white">
            {isOpen && !isLoaded ? (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white text-slate-600 p-6 text-center"
              >
                <span className="w-8 h-8 rounded-full border-3 border-azul-suave border-t-azul-principal animate-spin" />
                <p className="font-body text-sm">Cargando calendario de citas…</p>
              </div>
            ) : null}

            {isOpen ? (
              <iframe
                src={embedUrl}
                title={`${modalTitle} — ${modalSubtitle}`}
                onLoad={() => setIsLoaded(true)}
                className="w-full h-full border-0"
              />
            ) : null}
          </div>

          <div className="sm:hidden px-4 py-2.5 border-t border-slate-200 bg-slate-50 flex items-center justify-center shrink-0">
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-azul-principal hover:underline"
            >
              <span>¿Problemas para ver el calendario? Abrir en nueva pestaña</span>
              <span
                className="material-symbols-outlined text-sm"
                aria-hidden="true"
              >
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
