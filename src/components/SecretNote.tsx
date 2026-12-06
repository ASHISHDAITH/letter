"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RosePetal, RoseCornerIllustration } from "./RoseDecorations";

export function SecretNote() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative z-0 mx-auto -mt-3 mb-8 max-w-[680px] px-4 sm:px-8">
      <div className="relative flex flex-col items-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="secret-letter-content"
          aria-label={isOpen ? "Refold the hidden letter" : "Unfold the hidden letter"}
          className="group relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-b-sm border border-t-0 border-[#986B43]/45 bg-[#E9D9BC] px-4 py-3 text-left shadow-[0_10px_24px_rgba(33,23,17,0.1)] transition-colors hover:bg-[#F6EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43] sm:px-5"
        >
          <RosePetal
            tone="burgundy"
            className="h-4 w-4 shrink-0 -rotate-12 opacity-75 transition-transform group-hover:rotate-0"
          />
          <span className="min-w-0 font-hand text-lg text-[#38251D] sm:text-2xl">
            Something I almost forgot to write...
          </span>
          <span className="shrink-0 text-[9px] uppercase tracking-[0.16em] text-[#713E43] sm:text-[10px]">
            {isOpen ? "Refold" : "Unfold"}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id="secret-letter-content"
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -5 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full overflow-hidden"
            >
              <div className="relative mt-2 overflow-hidden rounded-xs border border-[#986B43]/45 bg-[#F7EDDB] px-6 py-6 shadow-[0_12px_28px_rgba(33,23,17,.1)] sm:px-8 sm:py-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_8%_8%,rgba(152,107,67,.16),transparent_38%),radial-gradient(ellipse_at_95%_92%,rgba(164,93,97,.1),transparent_36%)]"
                />
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: -72, opacity: 0.4 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-7 origin-top border-b border-[#986B43]/20 bg-[#E9D9BC]/55"
                  style={{ transformPerspective: 700 }}
                />
                <div className="relative z-[1]">
                  <p className="font-hand text-[22px] leading-[1.5] text-[#38251D] sm:text-2xl">
                    “Among all the things I could have given you, I wanted to give you something that lets you see how carefully I remember the little things.”
                  </p>
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <p className="font-hand text-lg text-[#713E43]">just one more little thought, Ash ♡</p>
                    <RoseCornerIllustration className="h-14 w-14 shrink-0 opacity-75" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
