"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useId, useRef, useState } from "react";

export interface YouTubeShortItem {
  youtubeId: string;
  brand: string;
  shortsUrl: string;
  caption?: string;
  thumbnailVariant?: "sardefault" | "oar2";
}

interface YouTubeShortsShowcaseProps {
  videos: readonly YouTubeShortItem[];
  layout?: "marquee" | "grid";
  theme?: "light" | "dark";
  playLabel?: string;
  modalSubtitle?: string;
  itemAriaPrefix?: string;
}

function ShortThumbnail({
  youtubeId,
  alt,
  variant = "sardefault",
}: {
  youtubeId: string;
  alt: string;
  variant?: "sardefault" | "oar2";
}) {
  const [fallbackLevel, setFallbackLevel] = useState<0 | 1 | 2>(0);
  const intrinsicWidth = variant === "oar2" ? 1080 : 940;
  const intrinsicHeight = variant === "oar2" ? 1920 : 1671;

  const handleError = () => {
    setFallbackLevel((prev) => (prev < 2 ? ((prev + 1) as 1 | 2) : prev));
  };

  if (fallbackLevel === 0) {
    return (
      <picture>
        <source
          type="image/webp"
          srcSet={`https://i.ytimg.com/vi_webp/${youtubeId}/${variant}.webp`}
        />
        <img
          src={`https://i.ytimg.com/vi/${youtubeId}/${variant}.jpg`}
          alt={alt}
          width={intrinsicWidth}
          height={intrinsicHeight}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          onError={handleError}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </picture>
    );
  }

  const fallbackSrc =
    fallbackLevel === 1
      ? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`
      : `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <img
      src={fallbackSrc}
      alt={alt}
      width={intrinsicWidth}
      height={intrinsicHeight}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      onError={handleError}
      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function YouTubeShortsShowcase({
  videos,
  layout = "marquee",
  theme = "light",
  playLabel = "Ver video",
  modalSubtitle = "Producción audiovisual — Expándete Más",
  itemAriaPrefix = "Reproducir video publicitario de",
}: YouTubeShortsShowcaseProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const activeVideo = activeIndex !== null ? videos[activeIndex] ?? null : null;
  const isOpen = activeVideo !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setActiveIndex(null);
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

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, []);

  const openVideo = (index: number) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setIsLoaded(false);
    setActiveIndex(index);
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  const stepVideo = (delta: number) => {
    if (activeIndex === null || videos.length === 0) return;
    setIsLoaded(false);
    setActiveIndex((activeIndex + delta + videos.length) % videos.length);
  };

  const isDark = theme === "dark";
  const isGrid = layout === "grid";

  const renderCard = (
    video: YouTubeShortItem,
    index: number,
    isDuplicate: boolean
  ) => (
    <article
      key={`${isDuplicate ? "dup" : "main"}-${video.youtubeId}`}
      className={
        isGrid
          ? "w-full max-w-[300px] sm:max-w-none mx-auto flex flex-col gap-4 group"
          : "w-[225px] sm:w-[245px] lg:w-[265px] shrink-0 flex flex-col gap-3 group"
      }
    >
      <div
        className={`relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-azul-profundo shadow-lg ${
          isDark ? "border border-white/15" : "ring-1 ring-slate-900/10"
        }`}
      >
        <ShortThumbnail
          youtubeId={video.youtubeId}
          variant={video.thumbnailVariant}
          alt={
            isDuplicate
              ? ""
              : `Miniatura de ${video.caption ? `${video.caption.toLowerCase()} de ` : "video de "}${video.brand}`
          }
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-azul-profundo/80 via-azul-profundo/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <button
          type="button"
          tabIndex={isDuplicate ? -1 : undefined}
          onClick={() => openVideo(index)}
          aria-label={
            isDuplicate ? undefined : `${itemAriaPrefix} ${video.brand}`
          }
          className="absolute inset-0 flex items-end justify-center pb-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verde-acento"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-azul-profundo/90 backdrop-blur-sm border border-white/25 pl-1.5 pr-4 py-1.5 shadow-xl transition-transform duration-state-change group-hover:scale-105 group-hover:bg-azul-profundo">
            <span className="w-8 h-8 rounded-full bg-verde-acento text-on-verde-acento flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px] ml-0.5"
                aria-hidden="true"
              >
                play_arrow
              </span>
            </span>
            <span className="font-label text-xs font-bold uppercase tracking-wider text-white">
              {playLabel}
            </span>
          </span>
        </button>
      </div>
      {video.caption ? (
        <div className="flex items-center justify-between gap-2 px-1">
          <h3
            className={`font-display text-xl font-bold leading-snug ${
              isDark ? "text-white" : "text-azul-profundo"
            }`}
          >
            {video.brand}
          </h3>
          <span
            className={`font-body text-sm font-medium shrink-0 ${
              isDark ? "text-white/80" : "text-slate-600"
            }`}
          >
            {video.caption}
          </span>
        </div>
      ) : (
        <h3
          className={`font-display text-lg font-bold text-center leading-snug ${
            isDark ? "text-white" : "text-azul-profundo"
          }`}
        >
          {video.brand}
        </h3>
      )}
    </article>
  );

  return (
    <>
      {isGrid ? (
        <div
          className={
            videos.length >= 3
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 max-w-5xl mx-auto w-full"
              : "grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10 max-w-2xl mx-auto w-full"
          }
        >
          {videos.map((video, index) => renderCard(video, index, false))}
        </div>
      ) : (
        <div className="impulso-marquee-wrapper relative overflow-hidden motion-reduce:overflow-x-auto py-2">
          {/* Difuminado lateral para transición suave */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-light-surface to-transparent motion-reduce:hidden"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-light-surface to-transparent motion-reduce:hidden"
            aria-hidden="true"
          />

          <div
            className={`impulso-marquee-track${
              isOpen ? " [animation-play-state:paused]" : ""
            }`}
          >
            {/* Conjunto principal */}
            <div className="flex items-start gap-6 pr-6 shrink-0">
              {videos.map((video, index) => renderCard(video, index, false))}
            </div>

            {/* Conjunto duplicado para bucle continuo sin cortes */}
            <div
              className="flex items-start gap-6 pr-6 shrink-0 motion-reduce:hidden"
              aria-hidden="true"
            >
              {videos.map((video, index) => renderCard(video, index, true))}
            </div>
          </div>
        </div>
      )}

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={titleId}
        className="m-auto w-[min(calc(100vw-1.5rem),calc((92dvh-7.5rem)*9/16),420px)] max-w-none max-h-none bg-transparent p-0 border-0 overflow-visible"
      >
        <div className="w-full bg-azul-profundo text-white rounded-2xl border border-white/15 shadow-2xl flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/15 bg-azul-profundo shrink-0">
            <div className="min-w-0">
              <h1
                id={titleId}
                className="font-display text-sm sm:text-base font-bold text-white truncate"
              >
                {activeVideo?.brand ?? "Producción audiovisual"}
              </h1>
              <p className="font-body text-xs text-white/75 truncate">
                {modalSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {activeVideo ? (
                <a
                  href={activeVideo.shortsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver video de ${activeVideo.brand} en YouTube`}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-2.5 py-1.5 font-label text-xs font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento"
                >
                  <span className="hidden sm:inline">YouTube</span>
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>
              ) : null}

              <button
                type="button"
                onClick={closeModal}
                aria-label="Cerrar reproductor de video"
                autoFocus
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/20 text-white/90 hover:bg-white/10 hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento"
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

          <div className="relative aspect-[9/16] w-full bg-black">
            {isOpen && !isLoaded ? (
              <div
                role="progressbar"
                aria-label="Cargando video"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-azul-profundo text-white/85 p-6 text-center"
              >
                <span
                  className="w-8 h-8 rounded-full border-3 border-white/20 border-t-verde-acento animate-spin"
                  aria-hidden="true"
                />
                <p className="font-body text-sm">Cargando video…</p>
              </div>
            ) : null}

            {activeVideo ? (
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={`Video publicitario de ${activeVideo.brand}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onLoad={() => setIsLoaded(true)}
                className="w-full h-full border-0"
              />
            ) : null}
          </div>

          {videos.length > 1 && activeIndex !== null ? (
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 border-t border-white/15 bg-azul-profundo shrink-0">
              <button
                type="button"
                onClick={() => stepVideo(-1)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-label text-xs font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento"
              >
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  chevron_left
                </span>
                <span>Anterior</span>
              </button>

              <span className="font-label text-xs font-semibold text-white/75 tabular-nums">
                {activeIndex + 1} / {videos.length}
              </span>

              <button
                type="button"
                onClick={() => stepVideo(1)}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-label text-xs font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-acento"
              >
                <span>Siguiente</span>
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
