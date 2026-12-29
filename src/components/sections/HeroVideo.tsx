"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Full-screen looping background behind the hero (a free MotionSites background).
 * Visitors who prefer reduced motion get a still frame; everyone can pause it.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.current?.pause();
      else video.current?.play().catch(() => {}); // autoplay blocked: the still frame stays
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
      <video
        ref={video}
        src={`${basePath}/videos/hero-space.mp4`}
        poster={`${basePath}/videos/hero-space.jpg`}
        preload="metadata"
        loop
        muted
        playsInline
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background animation" : "Play background animation"}
        className="absolute bottom-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur transition-colors hover:border-white sm:right-8"
      >
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </button>
    </>
  );
}
