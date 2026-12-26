import { ArrowUpRight, Info } from "lucide-react";
import { contactContent } from "@/content/contact";
import {
  company,
  getDirectionsUrl,
  getMapsEmbedUrl,
  getMapsPlaceUrl,
  type Phone,
} from "@/config/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

/** Pictogramme Facebook (tracé officiel simplifié, couleur héritée). */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M13.5 21v-8.2h2.8l.42-3.25H13.5V7.47c0-.94.26-1.58 1.61-1.58h1.72V2.98c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.3v2.4H7.34v3.25h2.81V21h3.35Z" />
    </svg>
  );
}

function PhoneList({ phones }: { phones: readonly Phone[] }) {
  return (
    <ul className="flex flex-col gap-3 sm:gap-4">
      {phones.map((phone) => (
        <li key={phone.href}>
          <a
            href={phone.href}
            className="link-reveal inline-block pb-1 font-display text-[clamp(1.45rem,2vw,1.9rem)] leading-none tracking-[-0.01em] text-navy tabular-nums transition-colors duration-300 hover:text-beige-deep"
          >
            {phone.display}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Coordonnées directes et carte Google Maps.
 * Aucun formulaire, aucune adresse e-mail ni horaire (non communiqués) :
 * uniquement l'adresse, les téléphones, Facebook et l'itinéraire.
 */
export function ContactDetails() {
  const { info } = contactContent;

  return (
    <section aria-label="Coordonnées et localisation" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-16">
          {/* Coordonnées */}
          <div className="lg:col-span-7">
            <div className="border-t border-navy/12">
              {/* Adresse */}
              <Reveal className="grid gap-5 border-b border-navy/12 py-7 sm:grid-cols-[10.5rem_1fr] sm:gap-8 lg:py-9">
                <div className="flex items-baseline gap-3">
                  <span className="text-[0.6rem] font-semibold tracking-[0.24em] text-beige-deep">
                    01
                  </span>
                  <h2 className="type-eyebrow text-charcoal/60">{info.addressTitle}</h2>
                </div>
                <div>
                  <address className="font-display text-[clamp(1.35rem,1.9vw,1.72rem)] not-italic leading-[1.4] text-navy">
                    {company.address.street}
                    <br />
                    {company.address.area}
                    <br />
                    {company.address.city}, {company.address.governorate}
                    <br />
                    {company.address.country}
                  </address>
                  <div className="mt-6">
                    <Button href={getDirectionsUrl()} variant="navy" size="sm">
                      {info.directionsLabel}
                    </Button>
                  </div>
                </div>
              </Reveal>

              {/* Téléphone fixe */}
              <Reveal
                delay={0.05}
                className="grid gap-5 border-b border-navy/12 py-7 sm:grid-cols-[10.5rem_1fr] sm:gap-8 lg:py-9"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-[0.6rem] font-semibold tracking-[0.24em] text-beige-deep">
                    02
                  </span>
                  <h2 className="type-eyebrow text-charcoal/60">{info.landlineTitle}</h2>
                </div>
                <PhoneList phones={company.phones.landlines} />
              </Reveal>

              {/* Mobile */}
              <Reveal
                delay={0.1}
                className="grid gap-5 border-b border-navy/12 py-7 sm:grid-cols-[10.5rem_1fr] sm:gap-8 lg:py-9"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-[0.6rem] font-semibold tracking-[0.24em] text-beige-deep">
                    03
                  </span>
                  <h2 className="type-eyebrow text-charcoal/60">{info.mobileTitle}</h2>
                </div>
                <PhoneList phones={company.phones.mobiles} />
              </Reveal>

              {/* Réseaux */}
              <Reveal
                delay={0.15}
                className="grid gap-5 border-b border-navy/12 py-7 sm:grid-cols-[10.5rem_1fr] sm:gap-8 lg:py-9"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-[0.6rem] font-semibold tracking-[0.24em] text-beige-deep">
                    04
                  </span>
                  <h2 className="type-eyebrow text-charcoal/60">{info.socialTitle}</h2>
                </div>
                <div>
                  <a
                    href={company.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-navy/15 text-navy transition-colors duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-cotton">
                      <FacebookIcon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-display text-[1.3rem] leading-tight text-navy transition-colors duration-300 group-hover:text-beige-deep">
                        Facebook
                      </span>
                      <span className="mt-0.5 block text-[0.8rem] text-charcoal/55">
                        {company.social.facebook.handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="ml-1 h-4 w-4 shrink-0 text-beige-deep transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                  <p className="mt-4 text-[0.84rem] leading-relaxed text-charcoal/55">
                    {info.socialCta}
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <p className="mt-8 flex items-start gap-3 text-[0.83rem] leading-relaxed text-charcoal/55">
                <Info aria-hidden="true" strokeWidth={1.6} className="mt-0.5 h-4 w-4 shrink-0 text-beige-deep" />
                <span>{info.note}</span>
              </p>
            </Reveal>
          </div>

          {/* Carte */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-4">
                <Eyebrow>{info.mapEyebrow}</Eyebrow>
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-beige-deep">
                  Mégrine Riadh
                </span>
              </div>

              <div className="relative mt-5 border border-navy/12 bg-cotton p-2">
                <iframe
                  title={info.mapTitle}
                  src={getMapsEmbedUrl()}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="block aspect-[4/3] w-full border-0 grayscale-[0.3] contrast-[1.03] lg:aspect-[4/5]"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-3">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                  {company.address.short}
                </p>
                <a
                  href={getMapsPlaceUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-reveal group inline-flex items-center gap-2 pb-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-navy"
                >
                  {info.mapOpenLabel}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="h-3.5 w-3.5 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
