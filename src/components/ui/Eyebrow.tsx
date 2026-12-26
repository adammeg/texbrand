import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  /** Numéro de section (ex. "01"). Affiché en beige, avant le libellé. */
  number?: string;
  /** "dark" = texte foncé sur fond clair ; "light" = texte clair sur fond sombre. */
  tone?: "dark" | "light";
  as?: "p" | "span" | "div";
  className?: string;
};

/**
 * Libellé de section : filet fin + numéro + intitulé en petites capitales espacées.
 * Signature éditoriale récurrente sur toutes les pages.
 */
export function Eyebrow({ children, number, tone = "dark", as: Tag = "p", className }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "type-eyebrow flex flex-wrap items-center gap-x-3 gap-y-1",
        tone === "light" ? "text-cotton/70" : "text-charcoal/65",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-7 shrink-0", tone === "light" ? "bg-cotton/35" : "bg-navy/25")}
      />
      {number && (
        <span className={tone === "light" ? "text-beige" : "text-beige-deep"}>{number}</span>
      )}
      <span>{children}</span>
    </Tag>
  );
}
