"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { company } from "@/config/company";
import { mainNav, navCta } from "@/config/navigation";
import { Logo } from "@/components/ui/Logo";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

function isActiveRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Menu mobile plein écran : volet bleu marine qui se déploie sous l'en-tête,
 * liens éditoriaux numérotés en Playfair, verrouillage du scroll, piège de focus
 * et fermeture au clavier (Échap).
 */
export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    // Le focus est déplacé après le début de l'animation d'ouverture.
    const focusTimer = window.setTimeout(() => {
      panel?.querySelector<HTMLElement>("[data-menu-link]")?.focus({ preventScroll: true });
    }, 280);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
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
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-navy-deep text-cotton lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div
            aria-hidden="true"
            className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-36 text-cotton opacity-[0.06]"
          />

          <div className="shell relative flex min-h-full flex-col pb-10 pt-24 sm:pt-28">
            <p className="type-eyebrow flex items-center gap-3 text-cotton/50">
              <span className="text-beige">Menu</span>
              <span aria-hidden="true" className="h-px w-8 bg-cotton/25" />
              <span>{company.address.region}</span>
            </p>

            <nav aria-label="Navigation mobile" className="mt-6">
              <ul className="border-t border-cotton/12">
                {mainNav.map((item, index) => {
                  const active = isActiveRoute(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      className="border-b border-cotton/12"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.26 + index * 0.06, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        data-menu-link
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-4 sm:py-5"
                      >
                        <span className="w-7 shrink-0 pt-1 text-[0.62rem] font-semibold tracking-[0.24em] text-beige">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-[clamp(1.85rem,7.2vw,2.8rem)] leading-[1.04] tracking-[-0.012em] transition-colors duration-500",
                            active
                              ? "italic text-beige-light"
                              : "text-cotton group-hover:text-beige-light",
                          )}
                        >
                          {item.label}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.4}
                          className="ml-auto h-5 w-5 shrink-0 self-center text-beige opacity-0 transition-all duration-500 ease-lux group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
              className="mt-8"
            >
              <Link
                href={navCta.href}
                onClick={onClose}
                className="group flex w-full items-center justify-between gap-3 bg-cotton px-6 py-4 text-navy transition-colors duration-500 hover:bg-beige-light"
              >
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em]">
                  {navCta.label}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.76 }}
              className="mt-10 grid gap-6 border-t border-cotton/12 pt-7 text-[0.88rem] leading-relaxed text-cotton/65 sm:grid-cols-2"
            >
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-beige" />
                <address className="not-italic">
                  {company.address.street}
                  <br />
                  {company.address.area}
                  <br />
                  {company.address.city}, {company.address.governorate}
                </address>
              </div>
              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-beige" />
                <div className="flex flex-col gap-1.5">
                  <a href={company.phones.landlines[0].href} className="tabular-nums transition-colors hover:text-cotton">
                    {company.phones.landlines[0].display}
                  </a>
                  <a href={company.phones.mobiles[0].href} className="tabular-nums transition-colors hover:text-cotton">
                    {company.phones.mobiles[0].display}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
