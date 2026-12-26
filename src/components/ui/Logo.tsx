import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Masque le lien : utile lorsque le logo est déjà entouré d'un lien (menu mobile). */
  asSpan?: boolean;
  /** Taille compacte (menu mobile, pied de page). */
  size?: "md" | "lg";
};

/**
 * Identité verbale TEXBRAND INTERNATIONAL :
 * monogramme tissé (grille de fils + carré beige) et logotype deux niveaux.
 */
export function Logo({ className, asSpan = false, size = "md" }: LogoProps) {
  const content = (
    <>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={cn(
          "shrink-0 transition-transform duration-700 ease-lux group-hover:rotate-90",
          size === "lg" ? "h-10 w-10" : "h-8 w-8",
        )}
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1.1" opacity="0.5">
          <path d="M2 9h28M2 16h28M2 23h28M9 2v28M16 2v28M23 2v28" />
        </g>
        <rect x="11.5" y="11.5" width="9" height="9" fill="#B49B7D" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-semibold tracking-[0.07em]",
            size === "lg" ? "text-[1.7rem]" : "text-[1.38rem]",
          )}
        >
          TEXBRAND
        </span>
        <span
          className={cn(
            "mt-[0.28em] font-sans font-semibold uppercase",
            size === "lg"
              ? "text-[0.56rem] tracking-[0.44em]"
              : "text-[0.5rem] tracking-[0.43em]",
          )}
        >
          International
        </span>
      </span>
    </>
  );

  const classes = cn("group inline-flex items-center gap-3", className);

  if (asSpan) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href="/" aria-label="TEXBRAND INTERNATIONAL — Accueil" className={classes}>
      {content}
    </Link>
  );
}
