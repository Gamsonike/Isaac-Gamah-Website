import Image from "next/image";
import { Code2, Lightbulb, Server, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Container, SectionHeading, Tag } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { expertise, type Expertise as E } from "@/content/expertise";
import { cn } from "@/lib/utils";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const icons: Record<E["icon"], ReactNode> = {
  code: <Code2 size={24} />,
  shield: <ShieldCheck size={24} />,
  server: <Server size={24} />,
  lightbulb: <Lightbulb size={24} />,
};

/** Banner image per card, keyed by expertise id. width/height are the files' intrinsic sizes (prevents layout shift). */
const cardMedia: Record<string, { modifier: string; src: string; width: number; height: number; alt: string }> = {
  "full-stack": {
    modifier: "card--fullstack",
    src: "/images/cards/Full_stack_development.jpeg",
    width: 442,
    height: 438,
    alt: "Illustration of a folder of web technology tiles including HTML/CSS, JavaScript and Firebase",
  },
  cybersecurity: {
    modifier: "card--security",
    src: "/images/cards/cybersecurity.jpeg",
    width: 473,
    height: 473,
    alt: "Hands typing on a laptop behind a glowing holographic padlock shield",
  },
  infrastructure: {
    modifier: "card--infra",
    src: "/images/cards/IT_Infrastructure___Systems.jpeg",
    width: 736,
    height: 736,
    alt: "Network switch with glowing ethernet cables in front of a monitor showing a cloud growth chart",
  },
  solutions: {
    modifier: "card--digital",
    src: "/images/cards/Digital_Solutions___Innovation.jpeg",
    width: 736,
    height: 736,
    alt: "Hand holding a glowing digital globe surrounded by business and technology icons",
  },
};

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="on-light relative overflow-hidden bg-soft py-20 sm:py-28">
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-60" />
      <Container className="relative">
        <SectionHeading
          id="expertise-title"
          align="center"
          eyebrow="Expertise"
          title="Where software meets security."
          intro="Four complementary disciplines that together produce technology that is useful, dependable and secure."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {expertise.map((e, i) => {
            const media = cardMedia[e.id];
            return (
              <li key={e.id}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <article data-card={e.id} className={cn("expertise-card group", media?.modifier)}>
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-ice transition-transform duration-500 group-hover:scale-x-100" />

                    {/* Banner: image only, never text. Tint is ::after in globals.css. */}
                    {media && (
                      <div className="expertise-card__banner">
                        <Image
                          src={`${basePath}${media.src}`}
                          alt={media.alt}
                          width={media.width}
                          height={media.height}
                          loading="lazy"
                          sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                          unoptimized={basePath !== ""}
                          className="expertise-card__img"
                        />
                      </div>
                    )}

                    <div className="expertise-card__body">
                      <div className="flex items-start justify-between gap-4">
                        <span className="expertise-card__icon inline-flex items-center justify-center rounded-xl bg-midnight-700 text-ice ring-4 transition-colors group-hover:bg-ice group-hover:text-midnight">
                          {icons[e.icon]}
                        </span>
                        <span aria-hidden="true" className="mt-4 font-display text-5xl font-semibold text-white/10 transition-colors group-hover:text-white/20">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">{e.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">{e.description}</p>
                      {/* mt-auto pins label + tags to the bottom so they line up across a row */}
                      <div className="mt-auto pt-6">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mist">{e.itemsLabel}</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {e.items.map((it) => (
                            <li key={it}>
                              <Tag tone="dark">{it}</Tag>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
