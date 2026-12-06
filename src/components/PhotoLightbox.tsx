"use client";

import React, { useEffect, useRef } from "react";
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
  const activePhoto = isOpen && activeIndex !== null ? photos[activeIndex] : null;
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === "Tab") {
        const dialog = document.getElementById("photo-lightbox-dialog");
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          id="photo-lightbox-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-lightbox-title"
          aria-describedby={activePhoto.note ? "photo-lightbox-note" : undefined}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#211711]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C19B]/35 bg-[#35261F]/80 text-[#FFF9EC] transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477] sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photograph"
            className="fixed left-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C19B]/35 bg-[#35261F]/80 text-[#FFF9EC] transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477] sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate((activeIndex + 1) % photos.length);
            }}
            aria-label="Next photograph"
            className="fixed right-3 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C19B]/35 bg-[#35261F]/80 text-[#FFF9EC] transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477] sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <motion.div
            key={activePhoto.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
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
              <p id="photo-lightbox-title" className="font-hand text-xl text-[#F2E9D9] sm:text-2xl">
                {activePhoto.archiveLabel}
              </p>
              {activePhoto.note && (
                <p id="photo-lightbox-note" className="font-serif text-sm italic text-[#D8C19B]">
                  {activePhoto.note}
                </p>
              )}
              <p aria-live="polite" className="mt-1 text-[11px] tracking-[0.22em] text-[#D8C19B]/70 uppercase">
                {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
