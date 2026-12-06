"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_COPY, GALLERY_PHOTOS } from "@/data/gallery";
import { PhotoLightbox } from "./PhotoLightbox";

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
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#A98255]">
            Folio III · Preserved Frames
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-display text-3xl font-normal text-[#211711] sm:text-5xl"
          >
            {GALLERY_COPY.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-[#35261F]/80 sm:text-xl">
            &ldquo;{GALLERY_COPY.subtitle}&rdquo;
          </p>
        </motion.div>

        {/* Pinterest-inspired Editorial Masonry */}
        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 sm:gap-7">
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
                className="mb-6 break-inside-avoid sm:mb-7"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open photograph: ${photo.archiveLabel}`}
                  className={`group relative block w-full text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98255] ${
                    isPolaroid
                      ? "rounded-xs border border-[#D8C19B]/75 bg-[#FFF9EC] p-3 pb-6 shadow-[0_14px_34px_rgba(33,23,17,0.09)]"
                      : isFeature
                      ? "rounded-sm border border-[#A98255]/45 bg-[#FFF9EC] p-2.5 shadow-[0_18px_46px_rgba(33,23,17,0.11)]"
                      : "rounded-sm border border-[#D8C19B]/65 bg-[#E8DDC9]/55 p-2 shadow-[0_12px_30px_rgba(33,23,17,0.07)]"
                  }`}
                >
                  {/* Subtle tape accent on Polaroids */}
                  {isPolaroid && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-14 -translate-x-1/2 -rotate-2 bg-[#D8C19B]/45 backdrop-blur-[1px]"
                    />
                  )}

                  <div
                    className="relative w-full overflow-hidden rounded-[2px] bg-[#E8DDC9]"
                    style={{
                      aspectRatio: `${photo.width} / ${photo.height}`,
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      loading={index < 6 ? "eager" : "lazy"}
                      style={{ objectPosition: photo.focalPoint }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
                    <span className="font-hand text-lg text-[#35261F] sm:text-xl">
                      {photo.archiveLabel}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#A98255] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      View
                    </span>
                  </figcaption>

                  {photo.note && (
                    <p className="mt-0.5 px-1 font-serif text-xs italic text-[#35261F]/70">
                      {photo.note}
                    </p>
                  )}
                </button>
              </motion.figure>
            );
          })}
        </div>

        {/* Toggle Full Archive */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-[#A98255]/55 bg-[#FFF9EC] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#211711] shadow-xs transition-all duration-300 hover:border-[#211711] hover:bg-[#211711] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98255]"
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
