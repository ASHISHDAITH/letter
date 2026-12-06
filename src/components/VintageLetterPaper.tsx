"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface VintageLetterPaperProps {
  children: React.ReactNode;
  className?: string;
  cornerNote?: string;
  showFoldCreases?: boolean;
}

/**
 * Aged stationery wrapper with softly browned burnt-edge perimeter,
 * faint envelope-fold creases, natural paper grain, and an optional
 * folded page-corner interaction revealing a short handwritten thought.
 */
export function VintageLetterPaper({
  children,
  className = "",
  cornerNote,
  showFoldCreases = true,
}: VintageLetterPaperProps) {
  const [cornerOpen, setCornerOpen] = useState(false);

  return (
    <div
      className={`vintage-letter-paper burnt-paper-edge relative overflow-hidden rounded-[3px] border border-[#986B43]/45 text-[#38251D] ${className}`}
    >
      {/* Cotton paper noise texture */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-90"
      />

      {/* Subtle horizontal envelope-fold creases */}
      {showFoldCreases && (
        <>
          <div
            aria-hidden="true"
            className="paper-crease-top pointer-events-none absolute inset-x-0 top-[33%] h-3 opacity-60"
          />
          <div
            aria-hidden="true"
            className="paper-crease-top pointer-events-none absolute inset-x-0 top-[67%] h-3 opacity-55"
          />
        </>
      )}

      {/* Optional folded page-corner tab interaction */}
      {cornerNote && (
        <div className="no-print absolute bottom-0 right-0 z-20">
          <button
            type="button"
            onClick={() => setCornerOpen((prev) => !prev)}
            aria-expanded={cornerOpen}
            aria-label="Folded page corner note"
            className="group relative flex h-11 w-11 items-end justify-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
          >
            <span
              aria-hidden="true"
              className="block h-8 w-8 bg-gradient-to-tl from-[#D5BC96] via-[#E9D9BC] to-[#F6EBDD] shadow-[-2px_-2px_6px_rgba(56,37,29,0.16)] transition-transform duration-300 group-hover:scale-110 [clip-path:polygon(100%_0,0_100%,100%_100%)]"
            />
          </button>

          <AnimatePresence>
            {cornerOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                role="status"
                className="absolute bottom-11 right-3 w-56 rounded-xs border border-[#986B43]/45 bg-[#FFF9EC] px-4 py-3 text-left shadow-lg sm:w-64"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#986B43]">
                  Tucked corner
                </p>
                <p className="mt-1 font-hand text-lg leading-snug text-[#38251D]">
                  {cornerNote}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
