"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryPhoto } from "@/data/gallery";

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph viewer: ${activePhoto.archiveLabel}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#211711]/92 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C19B]/35 bg-[#35261F]/80 text-[#FFF9EC] transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Previous button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photograph"
            className="fixed left-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C19B]/35 bg-[#35261F]/80 text-[#FFF9EC] transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % photos.length);
            }}
            aria-label="Next photograph"
            className="fixed right-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C19B]/35 bg-[#35261F]/80 text-[#FFF9EC] transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Image container */}
          <motion.div
            key={activePhoto.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88dvh] max-w-4xl flex-col items-center"
          >
            <div className="overflow-hidden rounded-sm border border-[#D8C19B]/35 bg-[#FFF9EC] p-2 shadow-2xl sm:p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72dvh] w-auto max-w-[85vw] rounded-[1px] object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col items-center gap-1 text-center">
              <p className="font-hand text-xl text-[#F2E9D9] sm:text-2xl">
                {activePhoto.archiveLabel}
              </p>
              {activePhoto.note && (
                <p className="font-serif text-sm italic text-[#D8C19B]">
                  {activePhoto.note}
                </p>
              )}
              <p className="mt-1 text-[11px] tracking-[0.22em] text-[#D8C19B]/70 uppercase">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
