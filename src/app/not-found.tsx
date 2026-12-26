import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page introuvable",
  description:
    "La page demandée n'existe pas ou a été déplacée. Revenez à l'accueil ou contactez TEXBRAND INTERNATIONAL.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="theme-dark grain relative isolate flex min-h-svh items-center overflow-hidden bg-navy-deep text-cotton"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-36 text-cotton opacity-[0.05] sm:w-48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[clamp(10rem,32vw,26rem)] italic leading-none text-cotton/[0.04] sm:-bottom-16"
      >
        404
      </div>

      <div className="shell relative z-10 pb-16 pt-32 sm:pb-20 lg:pb-24 lg:pt-40">
        <p className="type-eyebrow flex items-center gap-3 text-cotton/60">
          <span aria-hidden="true" className="h-px w-7 bg-cotton/35" />
          Erreur 404
        </p>

        <p
          aria-hidden="true"
          className="mt-6 font-display text-[clamp(4.5rem,12vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.02em] text-beige"
        >
          404
        </p>

        <h1 id="not-found-title" className="type-h2 mt-8 max-w-3xl text-cotton">
          Cette page n'existe pas{" "}
          <em className="font-display font-normal italic text-beige-light">ou plus.</em>
        </h1>

        <p className="type-lead mt-6 max-w-xl text-cotton/70">
          Le lien que vous avez suivi ne mène à aucune page de notre site. Revenez à l'accueil ou
          contactez-nous directement : nous vous orienterons avec plaisir.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/" variant="cotton">
            Retour à l'accueil
          </Button>
          <Button href="/contact" variant="outline-light">
            Contactez-nous
          </Button>
        </div>
      </div>
    </section>
  );
}
