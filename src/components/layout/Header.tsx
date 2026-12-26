"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { mainNav, navCta } from "@/config/navigation";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

/**
 * Pages dont le hero est sombre et plein écran : la navigation est transparente
 * au-dessus, puis passe sur fond coton dès que l'on défile.
 */
const OVERLAY_ROUTES = new Set(["/", "/a-propos", "/savoir-faire"]);

function isActiveRoute(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const overlayRoute = OVERLAY_ROUTES.has(pathname);
  /** En-tête clair et transparent au-dessus d'un hero sombre. */
  const transparent = overlayRoute && !scrolled && !open;

  const closeMenu = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => toggleRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = window.requestAnimationFrame(update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-500 ease-lux",
          transparent
            ? "border-transparent bg-transparent text-cotton"
            : "border-navy/10 bg-cotton/90 text-navy backdrop-blur-md",
        )}
      >
        <div className="shell flex h-20 items-center justify-between gap-3 lg:h-24">
          <Logo className="shrink-0" />

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {mainNav.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative inline-block py-2 text-[0.63rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 xl:text-[0.67rem] xl:tracking-[0.17em]"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-500 ease-lux group-hover:scale-x-100",
                          active ? "scale-x-100 bg-beige" : "scale-x-0 bg-current",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={navCta.href}
              className={cn(
                "group hidden items-center gap-2 border px-4 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-500 lg:inline-flex xl:text-[0.62rem]",
                transparent
                  ? "border-cotton/40 text-cotton hover:border-cotton hover:bg-cotton hover:text-navy"
                  : "border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-cotton",
              )}
            >
              {navCta.label}
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-3.5 w-3.5 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-all duration-500 ease-lux",
                    open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-all duration-500 ease-lux",
                    open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-full",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
