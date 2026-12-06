"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RosePetal } from "./RoseDecorations";

/**
 * A tiny folded paper slip tucked partly behind the main letter.
 * Opens gently when clicked to reveal a quiet extra thought.
 */
export function SecretNote() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative z-0 mx-auto -mt-3 mb-8 max-w-[680px] px-4 sm:px-8">
      <div className="relative flex flex-col items-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="group relative inline-flex items-center gap-2.5 rounded-b-sm border border-t-0 border-[#986B43]/45 bg-[#E9D9BC] px-5 py-3 text-left shadow-[0_10px_24px_rgba(33,23,17,0.1)] transition-all hover:bg-[#F6EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
        >
          <RosePetal
            tone="burgundy"
            className="h-4 w-4 -rotate-12 opacity-75 transition-transform group-hover:rotate-0"
          />
          <span className="font-hand text-xl text-[#38251D] sm:text-2xl">
            Something I almost forgot to write...
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#713E43]">
            {isOpen ? "Fold" : "Unfold"}
          </span>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full overflow-hidden"
            >
              <div className="vintage-letter-paper burnt-paper-edge relative mt-2 rounded-xs border border-[#986B43]/45 px-6 py-5 sm:px-8 sm:py-6">
                <p className="font-letter text-lg leading-[1.85] text-[#38251D] sm:text-xl">
                  &ldquo;Among all the things I could have given you, I wanted to give you something that lets you see how carefully I remember the little things.&rdquo;
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
