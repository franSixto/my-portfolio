"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { revealProps } from "@/lib/motion/reveal";
import Heading from "@/components/ui/Heading";
import { ArrowRight, Close } from "@/components/ui/icons";

export type GalleryImage = { src: string; width: number; height: number; alt: string };

export type GalleryProps = {
  heading: string;
  countLabel: string;
  images: GalleryImage[];
  labels: { enlarge: string; close: string; previous: string; next: string };
};

const FRAME = "overflow-hidden rounded-[var(--radius-media)] bg-surface";
const TRIGGER =
  "block w-full cursor-zoom-in text-left focus-visible:rounded-[var(--radius-media)] " + FRAME;
const CONTROL =
  "inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink";

/**
 * Case gallery: lead image, masonry of the rest, native <dialog> lightbox.
 * Client component, but the thumbnails are still part of the server-rendered HTML.
 */
export default function GalleryLightbox({ heading, countLabel, images, labels }: GalleryProps) {
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpened = useRef(0);
  const open = current !== null;

  const close = useCallback(() => {
    setCurrent(null);
    triggerRefs.current[lastOpened.current]?.focus();
  }, []);

  const step = useCallback(
    (delta: number) =>
      setCurrent((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const openAt = (index: number) => {
    lastOpened.current = index;
    setCurrent(index);
  };

  const [lead, ...rest] = images;
  const restColumns = rest.length <= 3 ? "sm:columns-2" : "sm:columns-2 lg:columns-3";
  const active = current === null ? null : images[current];

  const thumb = (image: GalleryImage, index: number, sizes: string) => (
    <figure>
      <button
        type="button"
        ref={(el) => {
          triggerRefs.current[index] = el;
        }}
        aria-label={`${labels.enlarge}: ${image.alt}`}
        onClick={() => openAt(index)}
        className={TRIGGER}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={index === 0 ? undefined : "lazy"}
          className="h-auto w-full"
        />
      </button>
      <figcaption className="mt-3 line-clamp-2 text-left font-sans text-meta text-muted">
        {image.alt}
      </figcaption>
    </figure>
  );

  return (
    <section aria-labelledby="case-gallery" className="pb-20 md:pb-28" {...revealProps("up")}>
      <div className="flex items-baseline justify-between gap-6">
        <Heading as="h2" size="h3" id="case-gallery">
          {heading}
        </Heading>
        <p className="shrink-0 text-meta text-muted">{countLabel}</p>
      </div>

      {lead && (
        <div className="mt-8">
          {thumb(lead, 0, "(min-width: 1360px) 1264px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2.5rem)")}
        </div>
      )}

      {rest.length > 0 && (
        <ul className={`mt-6 columns-1 gap-x-6 ${restColumns}`}>
          {rest.map((image, i) => (
            <li key={image.src} className="mb-6 break-inside-avoid">
              {thumb(image, i + 1, "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw")}
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={active?.alt ?? heading}
        onClose={() => open && close()}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("[data-lightbox-keep]")) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          } else if (e.key === "Escape") {
            e.preventDefault();
            close();
          }
        }}
        className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-paper/95 p-0 text-ink backdrop:bg-transparent"
      >
        {active && (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-4 py-6 md:px-8">
            <div className="flex w-full max-w-[90vw] justify-end" data-lightbox-keep>
              <button type="button" aria-label={labels.close} onClick={close} className={CONTROL}>
                <Close />
              </button>
            </div>
            <div className="flex min-h-0 w-full flex-1 items-center justify-center gap-3 md:gap-6">
              <button
                type="button"
                aria-label={labels.previous}
                onClick={() => step(-1)}
                data-lightbox-keep
                className={CONTROL}
              >
                <ArrowRight className="size-5 rotate-180" />
              </button>
              <figure data-lightbox-keep className="flex min-h-0 min-w-0 flex-col items-center">
                <Image
                  key={active.src}
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  sizes="90vw"
                  className="h-auto max-h-[90vh] w-auto max-w-[90vw] object-contain"
                  style={{ maxHeight: "calc(90vh - 8rem)", maxWidth: "calc(90vw - 8rem)" }}
                />
                <figcaption className="mt-3 max-w-[68ch] text-center font-sans text-meta text-muted">
                  {active.alt}
                </figcaption>
              </figure>
              <button
                type="button"
                aria-label={labels.next}
                onClick={() => step(1)}
                data-lightbox-keep
                className={CONTROL}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
