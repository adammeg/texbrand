"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * 03 — Nos domaines d'expertise.
 * Desktop : liste éditoriale à droite, grande image « scène » sticky à gauche
 * qui se fond dans la suivante au survol / focus de chaque domaine.
 * Mobile : chaque domaine devient un bloc image + titre + texte.
 */
export function ExpertiseShowcase() {
  const { expertise } = homeContent;
  const [active, setActive] = useState(0);
  const activeItem = expertise.items[active];

  return (
    <section
      id="expertises"
      aria-labelledby="expertise-title"
      className="relative scroll-mt-20 overflow-hidden bg-white py-24 sm:py-32 lg:py-40 xl:py-44"
    >
      <div className="shell">
        {/* En-tête */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow number="02">{expertise.eyebrow}</Eyebrow>
            <RevealLines
              as="h2"
              id="expertise-title"
              lines={expertise.titleLines}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-charcoal/65">
              {expertise.description}
            </p>
            <Link
              href={expertise.link.href}
              className="link-reveal group mt-5 inline-flex items-center gap-2 pb-1 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-navy"
            >
              {expertise.link.label}
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.6}
                className="h-3.5 w-3.5 transition-transform duration-500 ease-lux group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>

        {/* ---------- Desktop : scène sticky + liste ---------- */}
        <div className="mt-16 hidden lg:grid lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <div className="col-span-6">
            <div className="sticky top-28 h-[33rem] overflow-hidden bg-cotton-deep xl:h-[39rem]">
              {expertise.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: active === index ? 1 : 0,
                    scale: active === index ? 1 : 1.035,
                  }}
                  transition={{ duration: 0.9, ease: EASE }}
                  aria-hidden="true"
                >
                  <Image
                    src={item.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 46vw, 50vw"
                    placeholder="blur"
                    blurDataURL={item.image.blurDataURL}
                    className="object-cover"
                    quality={80}
                  />
                </motion.div>
              ))}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/5 to-navy-deep/15"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8 text-cotton"
              >
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-cotton/65">
                    {expertise.stageLabel}
                  </p>
                  <p className="mt-2 font-display text-[1.9rem] leading-tight xl:text-[2.2rem]">
                    {activeItem.title}
                  </p>
                </div>
                <p className="font-display text-4xl italic leading-none text-beige-light xl:text-5xl">
                  {activeItem.number}
                </p>
              </div>
            </div>
          </div>

          <ul
            className="col-span-6 flex flex-col justify-center xl:col-span-5 xl:col-start-8"
            onMouseLeave={() => setActive(0)}
          >
            {expertise.items.map((item, index) => {
              const isActive = active === index;
              return (
                <li key={item.id} className="border-t border-navy/10 last:border-b">
                  <Link
                    href={`/savoir-faire#${item.id}`}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className="group block py-8 xl:py-10"
                  >
                    <div className="flex items-baseline gap-5 xl:gap-7">
                      <span
                        className={cn(
                          "shrink-0 text-[0.64rem] font-semibold tracking-[0.24em] transition-colors duration-500",
                          isActive ? "text-beige-deep" : "text-charcoal/40",
                        )}
                      >
                        {item.number}
                      </span>
                      <h3
                        className={cn(
                          "font-display text-[clamp(1.7rem,2.65vw,2.55rem)] leading-[1.06] tracking-[-0.012em] transition-[transform,color] duration-700 ease-lux",
                          isActive ? "translate-x-2 text-navy" : "translate-x-0 text-navy/65",
                        )}
                      >
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.4}
                        className={cn(
                          "ml-auto h-5 w-5 shrink-0 self-center text-beige-deep transition-all duration-500 ease-lux",
                          isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                        )}
                      />
                    </div>

                    <p
                      className={cn(
                        "mt-3 max-w-md text-[0.94rem] leading-relaxed transition-colors duration-500 sm:pl-[1.2rem] xl:pl-[1.75rem]",
                        isActive ? "text-charcoal/70" : "text-charcoal/50",
                      )}
                    >
                      {item.description}
                    </p>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-6 block h-px origin-left bg-navy transition-transform duration-700 ease-lux",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ---------- Mobile / tablette : blocs éditoriaux ---------- */}
        <div className="mt-12 flex flex-col gap-14 lg:hidden">
          {expertise.items.map((item) => (
            <article key={item.id}>
              <ImageReveal
                image={item.image}
                className="aspect-[4/3] w-full"
                sizes="100vw"
                zoomOnHover
              />
              <div className="mt-5 flex items-baseline gap-4 border-t border-navy/10 pt-4">
                <span className="text-[0.64rem] font-semibold tracking-[0.24em] text-beige-deep">
                  {item.number}
                </span>
                <h3 className="type-h3 text-navy">{item.title}</h3>
              </div>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-charcoal/65">
                {item.description}
              </p>
              <Link
                href={`/savoir-faire#${item.id}`}
                className="link-reveal mt-5 inline-flex items-center gap-2 pb-1 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-navy"
              >
                En savoir plus
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="h-3.5 w-3.5"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
