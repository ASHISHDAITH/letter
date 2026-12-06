"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_COPY, GALLERY_PHOTOS } from "@/data/gallery";
import { PhotoLightbox } from "./PhotoLightbox";
import { HandwrittenAnnotation } from "./HandwrittenAnnotation";

export function PhotoArchive() {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const archiveContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const content = archiveContentRef.current;
    if (!content) return;

    if (lightboxIndex !== null) {
      content.setAttribute("inert", "");
      content.setAttribute("aria-hidden", "true");
    }

    return () => {
      content.removeAttribute("inert");
      content.removeAttribute("aria-hidden");
    };
  }, [lightboxIndex]);

  const visiblePhotos = useMemo(
    () => (showAll ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((photo) => photo.featured)),
    [showAll]
  );

  const openVisiblePhoto = (photoId: string) => {
    const index = visiblePhotos.findIndex((photo) => photo.id === photoId);
    if (index >= 0) setLightboxIndex(index);
  };

  const openDrawerPhoto = (photoId: string) => {
    const index = GALLERY_PHOTOS.findIndex((photo) => photo.id === photoId);
    if (index < 0) return;
    setShowAll(true);
    setLightboxIndex(index);
  };

  return (
    <section
      id="photo-archive"
      aria-labelledby="gallery-heading"
      className="relative w-full overflow-hidden bg-[#F2E9D9] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0 opacity-80" />
      <div ref={archiveContentRef} className="relative z-10 mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#986B43]">Folio IV · Contact prints</p>
          <h2 id="gallery-heading" className="mt-3 font-display text-3xl font-normal text-[#211711] sm:text-5xl">
            {GALLERY_COPY.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-[#38251D]/85 sm:text-xl">
            &ldquo;{GALLERY_COPY.subtitle}&rdquo;
          </p>
          <div className="mt-3 flex justify-center">
            <HandwrittenAnnotation text="little pieces I keep coming back to" className="text-base sm:text-lg" />
          </div>
        </motion.header>

        <div className="mt-9 flex items-center justify-between gap-3 border-y border-[#986B43]/30 py-2.5 text-[9px] uppercase tracking-[0.2em] text-[#986B43]">
          <span>Contact prints · Personal archive</span>
          <span className="shrink-0 tabular-nums">{String(visiblePhotos.length).padStart(2, "0")} frames shown</span>
        </div>

        <div className="gallery-grid mt-8 sm:mt-10">
          {visiblePhotos.map((photo, index) => {
            const layout = index === 0 ? "hero" : index === 1 || index === 2 ? "side" : "standard";
            const ratio = photo.frame === "feature" ? "4 / 5" : photo.orientation === "portrait" ? "3 / 4" : "4 / 3";
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: Math.min(index % 4, 3) * 0.04 }}
                className={`gallery-print gallery-print--${layout}`}
              >
                <button
                  type="button"
                  onClick={() => openVisiblePhoto(photo.id)}
                  className="gallery-print__button group relative flex h-full w-full flex-col rounded-sm border border-[#986B43]/35 bg-[#F8F0E3] p-2.5 text-left shadow-[0_10px_28px_rgba(33,23,17,.09)] transition-shadow duration-300 hover:shadow-[0_16px_34px_rgba(33,23,17,.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43] sm:p-3"
                >
                  {photo.frame === "polaroid" && (
                    <span aria-hidden="true" className="gallery-print__tape pointer-events-none absolute -top-2 left-1/2 z-10 h-5 w-14 -translate-x-1/2 border border-[#986B43]/20 bg-[#D8C19B]/60" />
                  )}
                  <div
                    className="gallery-print__image relative w-full overflow-hidden rounded-[2px] bg-[#E6D7C0]"
                    style={{ aspectRatio: ratio }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, (max-width: 1399px) 32vw, 28vw"
                      priority={index === 0}
                      style={{ objectPosition: photo.focalPoint, objectFit: "contain" }}
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
                    <span className="font-hand text-lg leading-tight text-[#38251D] sm:text-xl">{photo.archiveLabel}</span>
                    <span className="shrink-0 text-[9px] uppercase tracking-[0.18em] text-[#986B43] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">View</span>
                  </figcaption>
                  {photo.note && (
                    <p className="mt-1 px-1 font-serif text-xs italic leading-relaxed text-[#38251D]/70">{photo.note}</p>
                  )}
                </button>
              </motion.figure>
            );
          })}
        </div>

        <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3">
          <p className="heirloom-margin-note text-center text-xl sm:text-2xl">a little drawer of the moments I keep ♡</p>
          <details className="group w-full max-w-md rounded-sm border border-[#986B43]/40 bg-[#F6EBDD]/85 p-4 shadow-[0_10px_28px_rgba(33,23,17,.07)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-hand text-xl text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]">
              <span>Open the keepsake drawer</span>
              <span aria-hidden="true" className="transition-transform group-open:rotate-45">＋</span>
            </summary>
            <p className="mt-2 font-serif text-sm italic text-[#38251D]/75">A few little things, gathered from this archive.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {GALLERY_PHOTOS.filter((photo) => photo.featured).slice(0, 4).map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openDrawerPhoto(photo.id)}
                  className="flex items-center gap-2 rounded-sm border border-[#986B43]/25 bg-[#FFF9EC] p-2 text-left transition-colors hover:bg-[#F1E2CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                >
                  <span className="relative h-12 w-10 shrink-0 overflow-hidden bg-[#E9D9BC]">
                    <Image src={photo.src} alt="" fill sizes="40px" className="object-contain" />
                  </span>
                  <span className="min-w-0 font-hand text-sm leading-tight text-[#38251D]">{photo.archiveLabel}</span>
                </button>
              ))}
            </div>
          </details>
        </div>

        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((previous) => !previous)}
            aria-expanded={showAll}
            className="rounded-full border border-[#986B43]/60 bg-[#F6EBDD] px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#38251D] shadow-sm transition-colors duration-300 hover:border-[#38251D] hover:bg-[#38251D] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]"
          >
            {showAll ? "Show curated highlights (12)" : `Browse all preserved photographs (${GALLERY_PHOTOS.length})`}
          </button>
        </div>
      </div>

      <PhotoLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
