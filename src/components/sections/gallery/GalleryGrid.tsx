"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { galleryContent } from "@/content/gallery";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const GROUPS = [1, 2, 3, 4, 5] as const;

/**
 * Grille photographique éditoriale (12 images en cinq mouvements asymétriques).
 * Chaque vignette ouvre une visionneuse accessible : dialogue modal, voile bleu
 * marine, navigation clavier (Échap, flèches, Tab piégé), verrouillage du scroll
 * et retour du focus sur la vignette d'origine.
 */
export function GalleryGrid() {
  const { items, lightbox } = galleryContent;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const indexRef = useRef<number | null>(null);
  indexRef.current = activeIndex;
  const triggersRef = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(
    () => setActiveIndex((current) => (current === null ? current : (current + 1) % items.length)),
    [items.length],
  );
  const prev = useCallback(
    () =>
      setActiveIndex((current) =>
        current === null ? current : (current - 1 + items.length) % items.length,
      ),
    [items.length],
  );

  useEffect(() => {
    if (!isOpen) return;

    const openerIndex = indexRef.current ?? 0;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true });
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]"),
      ).filter((element) => element.offsetParent !== null);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === first || !dialog.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last || !dialog.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      triggersRef.current[openerIndex]?.focus({ preventScroll: true });
    };
  }, [isOpen, close, next, prev]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <section aria-label="Sélection photographique" className="relative bg-cotton pb-24 sm:pb-28 lg:pb-32">
      <div className="shell">
        {GROUPS.map((groupNumber, groupIndex) => {
          const groupItems = items.filter((item) => item.group === groupNumber);
          return (
            <div
              key={groupNumber}
              className={cn(
                "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-0",
                groupIndex > 0 &&
                  "mt-16 border-t border-navy/10 pt-10 sm:mt-20 sm:pt-12 lg:mt-24 lg:pt-14",
              )}
            >
              {groupItems.map((item) => {
                const itemIndex = items.findIndex((entry) => entry.id === item.id);
                return (
                  <figure key={item.id} className={cn("flex flex-col", item.figureClassName)}>
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-cotton-deep",
                        item.aspectClassName,
                      )}
                    >
                      <ImageReveal
                        image={item.image}
                        alt=""
                        fill
                        reveal={false}
                        zoomOnHover
                        quality={78}
                        sizes="(min-width: 1024px) 46vw, (min-width: 640px) 50vw, 100vw"
                      >
                        <button
                          type="button"
                          ref={(element) => {
                            triggersRef.current[itemIndex] = element;
                          }}
                          onClick={() => setActiveIndex(itemIndex)}
                          aria-label={`${lightbox.zoomHint} : ${item.title} — ${item.category}`}
                          aria-haspopup="dialog"
                          className="group/btn absolute inset-0 z-20 block cursor-zoom-in text-left"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-navy-deep/0 transition-colors duration-700 group-hover/btn:bg-navy-deep/30 group-focus-visible/btn:bg-navy-deep/25"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute left-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center bg-cotton text-navy opacity-0 transition-all duration-500 ease-lux group-hover/btn:translate-y-0 group-hover/btn:opacity-100 group-focus-visible/btn:translate-y-0 group-focus-visible/btn:opacity-100"
                          >
                            <Maximize2 strokeWidth={1.5} className="h-4 w-4" />
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute bottom-4 left-4 hidden text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-cotton opacity-0 transition-all duration-500 ease-lux group-hover/btn:translate-y-0 group-hover/btn:opacity-100 group-focus-visible/btn:opacity-100 sm:block sm:translate-y-1"
                          >
                            {lightbox.zoomHint}
                          </span>
                        </button>
                      </ImageReveal>
                    </div>

                    <figcaption className="mt-3 flex flex-col gap-1 border-t border-navy/10 pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                      <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span className="text-[0.58rem] font-semibold tracking-[0.22em] text-beige-deep">
                          {item.index}
                        </span>
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                          {item.title}
                        </span>
                      </span>
                      <span className="text-[0.56rem] font-medium uppercase tracking-[0.18em] text-charcoal/40">
                        {item.category}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* ------------------------- Visionneuse ------------------------- */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.dialogLabel} — ${activeItem.title}`}
            className="fixed inset-0 z-[80] flex flex-col bg-navy-deep/[0.97] text-cotton backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={handleBackdropClick}
          >
            {/* Barre supérieure */}
            <div className="shell flex shrink-0 items-center justify-between gap-4 py-5">
              <p className="type-eyebrow text-[0.58rem] text-cotton/55">
                <span className="text-beige">{activeItem.index}</span>
                <span aria-hidden="true" className="mx-2.5 text-cotton/25">
                  /
                </span>
                {activeItem.category}
              </p>

              <div className="flex items-center gap-5">
                <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-cotton/55 tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")}
                  <span aria-hidden="true" className="mx-1.5 text-cotton/30">
                    /
                  </span>
                  {String(items.length).padStart(2, "0")}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={lightbox.closeLabel}
                  className="flex h-10 w-10 items-center justify-center border border-cotton/25 text-cotton transition-colors duration-500 hover:border-cotton hover:bg-cotton hover:text-navy"
                >
                  <X aria-hidden="true" strokeWidth={1.6} className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image */}
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24"
              onClick={handleBackdropClick}
            >
              <button
                type="button"
                onClick={prev}
                aria-label={lightbox.previousLabel}
                className="absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-cotton/25 text-cotton transition-colors duration-500 hover:border-cotton hover:bg-cotton hover:text-navy sm:flex lg:left-8"
              >
                <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
              </button>

              <motion.figure
                key={activeItem.id}
                className="flex max-h-full max-w-full items-center justify-center"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Image
                  src={activeItem.image.src}
                  width={activeItem.image.width}
                  height={activeItem.image.height}
                  alt={activeItem.image.alt}
                  sizes="(min-width: 640px) 78vw, 94vw"
                  quality={82}
                  placeholder="blur"
                  blurDataURL={activeItem.image.blurDataURL}
                  loading="eager"
                  className="h-auto max-h-[62svh] w-auto max-w-full object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:max-h-[66svh]"
                />
              </motion.figure>

              <button
                type="button"
                onClick={next}
                aria-label={lightbox.nextLabel}
                className="absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-cotton/25 text-cotton transition-colors duration-500 hover:border-cotton hover:bg-cotton hover:text-navy sm:flex lg:right-8"
              >
                <ChevronRight aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
              </button>
            </div>

            {/* Légende et commandes */}
            <div className="shell flex shrink-0 flex-col gap-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:py-6">
              <div className="min-w-0">
                <h2 className="font-display text-[clamp(1.45rem,2.4vw,2.05rem)] font-medium leading-tight tracking-[-0.012em] text-cotton">
                  {activeItem.title}
                </h2>
                <p className="mt-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-cotton/50">
                  {lightbox.creditPrefix} — {activeItem.image.credit.photographer} / Unsplash
                </p>
              </div>

              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={prev}
                  aria-label={lightbox.previousLabel}
                  className="flex h-11 w-11 items-center justify-center border border-cotton/25 text-cotton transition-colors duration-500 hover:border-cotton"
                >
                  <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label={lightbox.nextLabel}
                  className="flex h-11 w-11 items-center justify-center border border-cotton/25 text-cotton transition-colors duration-500 hover:border-cotton"
                >
                  <ChevronRight aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
