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

/** Background photo and modifier class per card, keyed by expertise id. */
const cardMedia: Record<string, { modifier: string; src: string }> = {
  "full-stack": { modifier: "card--fullstack", src: "/images/cards/Full_stack_development.jpeg" },
  cybersecurity: { modifier: "card--security", src: "/images/cards/cybersecurity.jpeg" },
  infrastructure: { modifier: "card--infra", src: "/images/cards/IT_Infrastructure___Systems.jpeg" },
  solutions: { modifier: "card--digital", src: "/images/cards/Digital_Solutions___Innovation.jpeg" },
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
                  <article
                    data-card={e.id}
                    className={cn("expertise-card group h-full rounded-2xl border border-white/10 p-7 sm:p-8", media?.modifier)}
                  >
                    {/* Background layer: zooms on hover without moving the text. The overlay is ::after in globals.css. */}
                    {media && (
                      <div aria-hidden="true" className="expertise-card__media">
                        <Image
                          src={`${basePath}${media.src}`}
                          alt=""
                          fill
                          loading="lazy"
                          sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
                          unoptimized={basePath !== ""}
                          className="object-cover object-center"
                        />
                      </div>
                    )}
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-ice transition-transform duration-500 group-hover:scale-x-100" />
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-midnight/60 text-ice ring-1 ring-white/20 backdrop-blur-sm transition-colors duration-300 group-hover:bg-ice group-hover:text-midnight">{icons[e.icon]}</span>
                      <span aria-hidden="true" className="font-display text-5xl font-semibold text-white/25">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-white sm:text-2xl">{e.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">{e.description}</p>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ice">{e.itemsLabel}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {e.items.map((it) => (
                        <li key={it}>
                          <Tag tone="glass">{it}</Tag>
                        </li>
                      ))}
                    </ul>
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
