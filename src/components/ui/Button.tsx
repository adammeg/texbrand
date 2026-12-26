import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "cotton" | "navy" | "outline-light" | "outline-dark";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "md" | "sm";
  className?: string;
  /** Affiche la flèche animée (activée par défaut). */
  arrow?: boolean;
};

const VARIANTS: Record<ButtonVariant, string> = {
  cotton: "bg-cotton text-navy hover:bg-beige-light",
  navy: "bg-navy text-cotton hover:bg-navy-soft",
  "outline-light":
    "border border-cotton/40 text-cotton hover:border-cotton hover:bg-cotton hover:text-navy",
  "outline-dark":
    "border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-cotton",
};

const SIZES = {
  md: "min-h-12 gap-3 px-6 py-4 text-[0.68rem] tracking-[0.2em] lg:px-7",
  sm: "min-h-10 gap-2 px-4 py-2.5 text-[0.62rem] tracking-[0.17em]",
} as const;

/**
 * Bouton d'appel à l'action — rectangles nets, sans arrondi, flèche animée.
 * Lien interne (next/link), téléphone (tel:) ou externe (nouvel onglet) selon le href.
 */
export function Button({
  href,
  children,
  variant = "cotton",
  size = "md",
  className,
  arrow = true,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex w-fit items-center justify-center font-semibold uppercase transition-colors duration-500 ease-lux",
    SIZES[size],
    VARIANTS[variant],
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.6}
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-lux group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

type TextLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light" | "beige";
  arrow?: "right" | "up-right" | "none";
  className?: string;
  external?: boolean;
};

const LINK_TONES = {
  dark: "text-navy",
  light: "text-cotton",
  beige: "text-beige-light",
} as const;

/** Lien texte souligné au survol (filet animé), avec flèche optionnelle. */
export function TextLink({
  href,
  children,
  tone = "dark",
  arrow = "right",
  className,
  external,
}: TextLinkProps) {
  const classes = cn(
    "link-reveal group inline-flex items-center gap-2 pb-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em]",
    LINK_TONES[tone],
    className,
  );

  const inner = (
    <>
      <span>{children}</span>
      {arrow === "right" && (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.6}
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-lux group-hover:translate-x-1"
        />
      )}
      {arrow === "up-right" && (
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.6}
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const isExternal = external ?? (href.startsWith("http") || href.startsWith("tel:"));

  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
