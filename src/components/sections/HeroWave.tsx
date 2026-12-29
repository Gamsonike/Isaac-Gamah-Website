"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Looping particle wave behind the hero, tinted to the brand teal.
 * Visitors who prefer reduced motion get the still poster; everyone can pause it.
 */
export function HeroWave() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.current?.pause();
      else video.current?.play().catch(() => {}); // autoplay blocked: the poster stays
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const toggle = () => {
    if (playing) video.current?.pause();
    else video.current?.play().catch(() => {});
  };

  return (
    <>
      {/* "screen" drops the video's black, so only the dots sit on Midnight. */}
      <div aria-hidden="true" className="hero-wave pointer-events-none absolute inset-x-0 top-0 h-[46%] mix-blend-screen sm:h-[58%]">
        <video
          ref={video}
          src={`${basePath}/videos/hero-wave.mp4`}
          poster={`${basePath}/videos/hero-wave.jpg`}
          preload="none"
          loop
          muted
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ice mix-blend-multiply" />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background animation" : "Play background animation"}
        className="absolute right-4 top-24 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-mist/30 bg-midnight/60 text-mist backdrop-blur transition-colors hover:border-ice hover:text-ice sm:right-8"
      >
        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      </button>
    </>
  );
}
