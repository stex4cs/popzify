"use client";

import { useEffect, useRef } from "react";

/**
 * Nemi snimak u petlji koji se ucitava i pusta tek kad udje u kadar, a
 * staje cim izadje. Do tada stoji poster, pa strana ne vuce megabajte
 * videa koje niko nije video.
 */
export default function Petlja({ src, poster, className, label }: {
  src: string;
  poster: string;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
