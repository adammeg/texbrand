import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/config/company";
import { footerNav } from "@/config/navigation";
import { site } from "@/config/site";
import { footerContent } from "@/content/shared";
import { Logo } from "@/components/ui/Logo";

/** Pictogramme Facebook (tracé officiel simplifié, couleur héritée). */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M13.5 21v-8.2h2.8l.42-3.25H13.5V7.47c0-.94.26-1.58 1.61-1.58h1.72V2.98c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.3v2.4H7.34v3.25h2.81V21h3.35Z" />
    </svg>
  );
}

/**
 * Pied de page éditorial sur fond bleu marine profond :
 * identité + navigation + coordonnées, puis grand logotype en filigrane et
 * barre légale avec le crédit discret du concepteur du site.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-dark relative overflow-hidden bg-navy-deep text-cotton">
      {/* Filet supérieur beige, signature de marque */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-beige/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute -right-8 top-28 hidden h-72 w-44 text-cotton opacity-[0.05] lg:block"
      />

      <div className="shell relative">
        <div className="grid gap-x-8 gap-y-12 pb-16 pt-20 lg:grid-cols-12 lg:pb-20 lg:pt-28">
          {/* Marque */}
          <div className="lg:col-span-5">
            <Logo className="text-cotton" size="lg" />
            <p className="mt-7 max-w-sm text-[0.95rem] leading-[1.75] text-cotton/65">
              {footerContent.description}
            </p>
            <p className="mt-6 font-display text-[1.45rem] italic leading-snug text-beige-light">
              {footerContent.signature}
            </p>

            <div className="mt-9">
              <p className="type-eyebrow text-[0.6rem] text-cotton/50">
                {footerContent.socialLabel}
              </p>
              <a
                href={company.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-3 text-sm text-cotton/75 transition-colors duration-300 hover:text-cotton"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-cotton/20 transition-colors duration-500 group-hover:border-beige group-hover:bg-beige group-hover:text-navy-deep">
                  <FacebookIcon className="h-4 w-4" />
                </span>
                <span className="hidden sm:inline">
                  Facebook
                  <span className="text-cotton/45"> — {company.social.facebook.handle}</span>
                </span>
                <span className="sm:hidden">Facebook</span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5 shrink-0 text-cotton/45 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation du pied de page" className="lg:col-span-2 lg:col-start-7">
            <h2 className="type-eyebrow text-[0.6rem] text-cotton/50">
              {footerContent.navigationLabel}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-reveal pb-0.5 text-[0.9rem] text-cotton/70 transition-colors hover:text-cotton"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Adresse */}
          <div className="lg:col-span-2">
            <h2 className="type-eyebrow text-[0.6rem] text-cotton/50">
              {footerContent.addressLabel}
            </h2>
            <address className="mt-6 text-[0.9rem] not-italic leading-[1.8] text-cotton/70">
              {company.address.street}
              <br />
              {company.address.area}
              <br />
              {company.address.city}, {company.address.governorate}
              <br />
              {company.address.country}
            </address>
            <Link
              href="/contact"
              className="link-reveal mt-5 inline-flex items-center gap-2 pb-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-beige-light"
            >
              Nous trouver
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-3.5 w-3.5"
              />
            </Link>
          </div>

          {/* Téléphones */}
          <div className="lg:col-span-3">
            <h2 className="type-eyebrow text-[0.6rem] text-cotton/50">
              {footerContent.phoneLabel}
            </h2>
            <ul className="mt-6 space-y-2 text-[0.9rem]">
              {company.phones.landlines.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="link-reveal pb-0.5 tabular-nums text-cotton/75 transition-colors hover:text-cotton"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="type-eyebrow mt-7 text-[0.6rem] text-cotton/50">
              {footerContent.mobileLabel}
            </h2>
            <ul className="mt-4 space-y-2 text-[0.9rem]">
              {company.phones.mobiles.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="link-reveal pb-0.5 tabular-nums text-cotton/75 transition-colors hover:text-cotton"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Grand logotype en filigrane */}
      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden">
        <p className="translate-y-[0.16em] whitespace-nowrap text-center font-display text-[clamp(4.2rem,15.2vw,16rem)] font-medium leading-[0.8] tracking-[-0.02em] text-cotton/[0.055]">
          TEXBRAND
        </p>
      </div>

      {/* Barre légale */}
      <div className="shell relative">
        <div className="flex flex-col gap-4 border-t border-cotton/10 py-6 text-[0.63rem] font-medium uppercase tracking-[0.17em] text-cotton/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.name} — {footerContent.rights}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <Link href="/mentions-legales" className="transition-colors hover:text-cotton">
              {footerContent.legalLabel}
            </Link>
            <span aria-hidden="true" className="hidden h-3 w-px bg-cotton/15 sm:block" />
            <a
              href={site.designer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 normal-case tracking-[0.08em] text-cotton/55 transition-colors hover:text-beige-light"
            >
              {footerContent.creditPrefix}{" "}
              <span className="underline decoration-cotton/25 underline-offset-4 transition-colors group-hover:decoration-beige-light">
                {site.designer.name}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-3 w-3 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
