import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative -mt-[calc(4.5rem+1px)] flex min-h-svh flex-col justify-end overflow-hidden bg-midnight text-white"
    >
      <HeroVideo />
      {/* Keeps the text readable wherever the video is bright. */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top_right,rgb(0_0_0/0.65),transparent_60%)]" />
      <Container className="relative grid items-end gap-12 pb-24 pt-32 sm:pb-20 lg:grid-cols-[1fr_auto]">
        <div>
          <h1 id="hero-title" className="max-w-3xl text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.25rem]">
            Building digital solutions. Securing digital futures.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85">
            I am a technology professional focused on full-stack development, cybersecurity and IT solutions. I build
            practical digital products and help create reliable technology environments.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#projects">Explore my work</ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">Let&apos;s connect</ButtonLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-72 sm:max-w-sm lg:w-[min(24rem,calc((100svh-14rem)*0.8))] lg:max-w-none xl:w-[min(26rem,calc((100svh-14rem)*0.8))]">
          <PhotoFrame />
        </div>
      </Container>
    </section>
  );
}
