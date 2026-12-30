"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

export type GalleryItem = { kind: "photo"; image: ImageAsset } | { kind: "video"; src: string; label: string };
type Album = { slug: string; name: string; items: GalleryItem[] };

const OWN = "Khejri Journeys";
const keyOf = (it: GalleryItem) => (it.kind === "photo" ? it.image.src : it.src);
const captionOf = (it: GalleryItem) => (it.kind === "photo" ? it.image.alt : it.label);
const isOwn = (it: GalleryItem) => it.kind === "video" || it.image.credit === OWN;

/** 1 column on phones, 2 on tablets, 3 on desktop. */
function useColumns() {
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const md = window.matchMedia("(min-width: 640px)");
    const lg = window.matchMedia("(min-width: 1024px)");
    const update = () => setCols(lg.matches ? 3 : md.matches ? 2 : 1);
    update();
    md.addEventListener("change", update);
    lg.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      lg.removeEventListener("change", update);
    };
  }, []);
  return cols;
}

/** Muted looping preview that only plays while on screen (and never for reduced-motion users). */
function VideoPreview({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`${src}#t=0.1`} muted loop playsInline preload="metadata" aria-hidden="true" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />;
}

/** Album tabs + masonry grid (filled row by row, so our own photos lead) + accessible lightbox. */
export function GalleryGrid({ albums }: { albums: Album[] }) {
  const [album, setAlbum] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cols = useColumns();

  const items = album === "all" ? albums.flatMap((a) => a.items).filter((it, i, arr) => arr.findIndex((x) => keyOf(x) === keyOf(it)) === i) : albums.find((a) => a.slug === album)!.items;
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  // Fill columns in order, always adding to the shortest one: the first row is items 1, 2, 3…
  // (our own photos), and the columns end at roughly the same height.
  const columns: { it: GalleryItem; i: number }[][] = Array.from({ length: cols }, () => []);
  const heights = Array<number>(cols).fill(0);
  items.forEach((it, i) => {
    const c = heights.indexOf(Math.min(...heights));
    columns[c].push({ it, i });
    heights[c] += (it.kind === "photo" && it.image.width && it.image.height ? it.image.height / it.image.width : 1.33) + 0.15;
  });

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    dlg.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => {
      dlg.removeEventListener("keydown", onKey);
      dlg.removeEventListener("close", onClose);
    };
  }, [step]);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const current = index !== null ? items[index] : null;

  return (
    <>
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Albums">
        {[{ slug: "all", name: "All" }, ...albums].map((a) => (
          <button
            key={a.slug}
            type="button"
            aria-pressed={album === a.slug}
            onClick={() => setAlbum(a.slug)}
            className={cn(
              "shrink-0 border px-4 py-2.5 text-[0.8125rem] font-semibold transition-colors",
              album === a.slug ? "border-forest bg-forest text-ivory" : "border-line hover:border-forest",
            )}
          >
            {a.name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid items-start gap-5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {columns.map((col, c) => (
          <ul key={c} className="grid gap-5">
            {col.map(({ it, i }) => (
              <li key={keyOf(it)}>
                <button type="button" onClick={() => open(i)} className="group block w-full text-left" aria-label={`Open ${it.kind === "video" ? "video" : "photo"}: ${captionOf(it)}`}>
                  <span className="relative block overflow-hidden bg-sand">
                    {it.kind === "video" ? (
                      <>
                        <VideoPreview src={it.src} />
                        <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-forest">
                          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                        </span>
                      </>
                    ) : it.image.width && it.image.height ? (
                      <span className="relative block" style={{ aspectRatio: `${it.image.width} / ${it.image.height}` }}>
                        <Photo image={it.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                      </span>
                    ) : (
                      <Photo
                        image={it.image}
                        fill={false}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    )}
                    {isOwn(it) && (
                      <span className="absolute top-3 left-3 bg-ivory/90 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.16em] text-forest uppercase">Our trip</span>
                    )}
                  </span>
                  <span className="mt-2.5 block text-[0.8125rem] text-stone">{captionOf(it)}</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <dialog ref={dialogRef} aria-label="Photo viewer" className="m-auto h-full max-h-none w-full max-w-none bg-charcoal/95 p-0 text-ivory backdrop:bg-charcoal/80">
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4">
              <p className="meta text-ivory/70">
                {index! + 1} / {items.length}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()} className="inline-flex h-11 w-11 items-center justify-center" autoFocus>
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="relative flex-1">
              {current.kind === "video" ? (
                <video key={current.src} src={current.src} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-contain" aria-label={current.label} />
              ) : (
                <Photo image={current.image} sizes="100vw" className="object-contain" />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button type="button" onClick={() => step(-1)} className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Previous</span>
              </button>
              <p className="text-center text-[0.875rem] text-ivory/85">
                {captionOf(current)}
                {current.kind === "photo" && current.image.credit && <span className="ml-2 text-ivory/50">— {current.image.credit}</span>}
              </p>
              <button type="button" onClick={() => step(1)} className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Next</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
