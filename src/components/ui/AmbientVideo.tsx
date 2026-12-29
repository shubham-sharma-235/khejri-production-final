"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  poster: string;
  /** Describes what the video shows, for screen readers */
  label: string;
  className?: string;
};

/**
 * Silent looping video with a visible pause control (WCAG 2.2.2).
 * Does not autoplay for visitors who prefer reduced motion.
 */
export function AmbientVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={cn("relative overflow-hidden bg-sand", className)}>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute right-4 bottom-4 inline-flex h-11 w-11 items-center justify-center bg-ivory/90 text-forest transition-colors hover:bg-ivory"
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
