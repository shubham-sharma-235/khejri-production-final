"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { ImageAsset } from "@/types/travel";
import { cn } from "@/lib/utils";

type Album = { slug: string; name: string; photos: ImageAsset[] };

/** Album tabs + photo grid + accessible lightbox (native <dialog>). */
export function GalleryGrid({ albums }: { albums: Album[] }) {
  const [album, setAlbum] = useState("all");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const photos = album === "all" ? albums.flatMap((a) => a.photos).filter((p, i, arr) => arr.findIndex((x) => x.src === p.src) === i) : albums.find((a) => a.slug === album)!.photos;
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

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
  const current = index !== null ? photos[index] : null;

  return (
    <>
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Albums">
        {[{ slug: "all", name: "All photos" }, ...albums].map((a) => (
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

      <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-5 break-inside-avoid">
            <button type="button" onClick={() => open(i)} className="group block w-full text-left" aria-label={`Open photo: ${p.alt}`}>
              <span className="relative block overflow-hidden bg-sand" style={{ aspectRatio: `${p.width} / ${p.height}` }}>
                <Photo image={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </span>
              <span className="mt-2.5 block text-[0.8125rem] text-stone">{p.alt}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogRef} aria-label="Photo viewer" className="m-auto h-full max-h-none w-full max-w-none bg-charcoal/95 p-0 text-ivory backdrop:bg-charcoal/80">
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4">
              <p className="meta text-ivory/70">
                {index! + 1} / {photos.length}
              </p>
              <button type="button" onClick={() => dialogRef.current?.close()} className="inline-flex h-11 w-11 items-center justify-center" autoFocus>
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="relative flex-1">
              <Photo image={current} sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button type="button" onClick={() => step(-1)} className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Previous photo</span>
              </button>
              <p className="text-center text-[0.875rem] text-ivory/85">
                {current.alt}
                {current.credit && <span className="ml-2 text-ivory/50">— {current.credit}</span>}
              </p>
              <button type="button" onClick={() => step(1)} className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Next photo</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
