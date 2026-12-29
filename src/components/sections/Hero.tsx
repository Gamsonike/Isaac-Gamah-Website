import { ArrowRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { HeroWave } from "@/components/sections/HeroWave";
import { projects } from "@/content/projects";

const mvp = projects.find((p) => p.status === "Working MVP");

/** Facts are derived from the site's own content, never invented. */
const facts = [
  `${projects.length} featured projects`,
  ...(mvp ? [`Working MVP: ${mvp.title}`] : []),
  "Built with Flutter, .NET & web",
];

/** Staggered entrance, skipped for reduced motion. */
const rise = "motion-safe:animate-rise";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative -mt-[calc(4.5rem+1px)] flex min-h-svh flex-col overflow-hidden bg-midnight pt-[calc(4.5rem+1px)] text-white"
    >
      <HeroWave />
      <Container className="relative flex flex-1 flex-col items-center justify-end pb-12 pt-40 text-center sm:pb-16 sm:pt-44">
        <p className={`${rise} rounded-md border border-mist/30 bg-midnight/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ice backdrop-blur sm:text-xs`}>
          <span className="hidden sm:inline">Isaac Gamah · </span>Full-Stack · Cybersecurity
        </p>
        <h1
          id="hero-title"
          className={`${rise} mt-6 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.04em] [animation-delay:100ms] sm:text-6xl lg:text-[4.5rem]`}
        >
          <span className="block">Building Digital Solutions.</span>
          <span className="block text-ice">Securing Digital Futures.</span>
        </h1>
        <p className={`${rise} mt-5 max-w-2xl text-base leading-relaxed text-mist [animation-delay:200ms] sm:text-lg`}>
          I am a technology professional focused on full-stack development, cybersecurity and IT solutions. I build
          practical digital products, explore security challenges and help create reliable technology environments.
        </p>
        <div className={`${rise} mt-8 flex w-full flex-col justify-center gap-3 [animation-delay:300ms] sm:w-auto sm:flex-row`}>
          <ButtonLink href="/#projects" variant="primary">
            Explore My Work <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/#contact" variant="secondary">
            <Mail size={18} aria-hidden="true" /> Let&apos;s Connect
          </ButtonLink>
        </div>
      </Container>
      <Container className="relative">
        <ul className={`${rise} flex flex-col items-center gap-2 border-t border-mist/15 py-6 font-mono text-xs text-mist [animation-delay:450ms] md:flex-row md:justify-between`}>
          {facts.map((fact) => (
            <li key={fact} className="flex items-center gap-3">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ice" />
              {fact}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
