"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_COPY, GALLERY_PHOTOS } from "@/data/gallery";
import { PhotoLightbox } from "./PhotoLightbox";
import { RosePetal } from "./RoseDecorations";
import { HandwrittenAnnotation } from "./HandwrittenAnnotation";

export function PhotoArchive() {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(
    () =>
      showAll
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((photo) => photo.featured),
    [showAll]
  );

  return (
    <section
      id="photo-archive"
      aria-labelledby="gallery-heading"
      className="relative w-full bg-[#F2E9D9] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#986B43]">
            Folio III · Preserved Frames
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-display text-3xl font-normal text-[#211711] sm:text-5xl"
          >
            {GALLERY_COPY.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-[#38251D]/85 sm:text-xl">
            &ldquo;{GALLERY_COPY.subtitle}&rdquo;
          </p>
          <div className="mt-3 flex justify-center">
            <HandwrittenAnnotation
              text="little things, always"
              className="-rotate-1 text-base sm:text-lg"
            />
          </div>
        </motion.div>

        {/* A contact sheet of real photographs, arranged like prints in an archive box. */}
        <p className="heirloom-margin-note mx-auto mt-8 max-w-lg -rotate-1 text-center text-xl sm:text-2xl">little pieces of us, pressed between pages ♡</p>
        <div className="mt-6 flex items-center justify-between border-y border-[#986B43]/25 py-2 text-[9px] uppercase tracking-[0.22em] text-[#986B43]">
          <span>Contact prints · Personal archive</span>
          <span>{String(visiblePhotos.length).padStart(2, "0")} frames shown</span>
        </div>
        <div className="gallery-grid mt-12">
          {visiblePhotos.map((photo, index) => {
            const isPolaroid = photo.frame === "polaroid";
            const isFeature = photo.frame === "feature";

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, delay: (index % 3) * 0.06 }}
                className={`gallery-print gallery-print--${index === 0 ? "hero" : index === 1 ? "portrait" : index === 2 ? "landscape" : index === 5 ? "wide" : "standard"}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open photograph: ${photo.archiveLabel}`}
                  className={`group relative block w-full text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43] ${
                    isPolaroid
                      ? "rounded-xs border border-[#986B43]/40 bg-[#F6EBDD] p-3 pb-6 shadow-[0_14px_34px_rgba(33,23,17,0.11)]"
                      : isFeature
                      ? "rounded-sm border border-[#B28A54]/55 bg-[#FFF9EC] p-2.5 shadow-[0_18px_46px_rgba(33,23,17,0.13)]"
                      : "rounded-sm border border-[#986B43]/30 bg-[#E9D9BC]/65 p-2 shadow-[0_12px_30px_rgba(33,23,17,0.08)]"
                  }`}
                >
                  {/* Subtle tape accent on Polaroids */}
                  {isPolaroid && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 -rotate-2 border border-[#986B43]/20 bg-[#D8C19B]/55 backdrop-blur-[1px]"
                    />
                  )}

                  {/* Occasional delicate rose petal tucked at frame corner */}
                  {index === 0 && (
                    <RosePetal
                      tone="rose"
                      className="pointer-events-none absolute -bottom-2 -right-2 z-10 rotate-12 opacity-75"
                    />
                  )}
                  {index === 3 && (
                    <RosePetal
                      tone="burgundy"
                      className="pointer-events-none absolute -top-2 right-4 z-10 -rotate-12 scale-90 opacity-70"
                    />
                  )}

                  <div
                    className="gallery-print__image relative w-full overflow-hidden rounded-[2px] bg-[#E9D9BC]"
                    style={{
                      aspectRatio: photo.frame === "feature" ? "4 / 5" : photo.orientation === "portrait" ? "4 / 5" : "5 / 4",
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      loading="lazy"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      style={{ objectPosition: photo.focalPoint }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
                    <span className="font-hand text-lg text-[#38251D] sm:text-xl">
                      {photo.archiveLabel}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#986B43] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {index === 1 ? "keep this one" : "View"}
                    </span>
                  </figcaption>

                  {photo.note && (
                    <p className="mt-0.5 px-1 font-serif text-xs italic text-[#38251D]/75">
                      {photo.note}
                    </p>
                  )}
                </button>
              </motion.figure>
            );
          })}
        </div>


        <div className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-3">
          <p className="heirloom-margin-note -rotate-1 text-xl sm:text-2xl">a little drawer of the moments I keep ♡</p>
          <details className="group w-full max-w-md rounded-sm border border-[#986B43]/45 bg-[#F6EBDD]/80 p-4 shadow-[0_10px_28px_rgba(33,23,17,.08)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-hand text-xl text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]">
              <span>Open the keepsake drawer</span>
              <span aria-hidden="true" className="transition-transform group-open:rotate-45">＋</span>
            </summary>
            <p className="mt-2 font-serif text-sm italic text-[#38251D]/75">A few little things, gathered from this archive.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {GALLERY_PHOTOS.filter((photo) => photo.featured).slice(0, 4).map((photo) => (
                <button key={photo.id} type="button" onClick={() => { setShowAll(true); setLightboxIndex(GALLERY_PHOTOS.findIndex((item) => item.id === photo.id)); }} className="group/item flex items-center gap-2 rounded-sm border border-[#986B43]/25 bg-[#FFF9EC] p-2 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]">
                  <span className="relative h-12 w-10 shrink-0 overflow-hidden bg-[#E9D9BC]">
                    <Image src={photo.src} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                  <span className="min-w-0 font-hand text-sm leading-tight text-[#38251D]">{photo.archiveLabel}</span>
                </button>
              ))}
            </div>
          </details>
        </div>

        {/* Toggle Full Archive */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-[#986B43]/60 bg-[#F6EBDD] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#38251D] shadow-xs transition-all duration-300 hover:border-[#38251D] hover:bg-[#38251D] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]"
          >
            {showAll
              ? "Show curated highlights (12)"
              : `Browse all preserved photographs (${GALLERY_PHOTOS.length})`}
          </button>
        </div>
      </div>

      <PhotoLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}
