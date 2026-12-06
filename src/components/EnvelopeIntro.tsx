"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ENVELOPE_COPY } from "@/data/memories";
import {
  RoseCornerIllustration,
  RosePetal,
  RoseWaxSeal,
} from "./RoseDecorations";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <section
      aria-label="Sealed letter envelope"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#211711] px-4 py-12 text-[#F6EBDD]"
    >
      {/* Subtle warm radial book-lamp glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(178,138,84,0.2)_0%,rgba(56,37,29,0.5)_48%,rgba(33,23,17,0.97)_100%)]"
      />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-65"
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Small archival header */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-3 text-[11px] uppercase tracking-[0.32em] text-[#D8C19B]/90"
        >
          Letter Writing Day
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: "easeOut" }}
          className="font-serif text-3xl font-normal tracking-[0.08em] text-[#FFF9EC] sm:text-5xl"
        >
          {ENVELOPE_COPY.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.28 }}
          className="mt-3 max-w-md font-serif text-base italic text-[#E9D9BC] sm:text-lg"
        >
          {ENVELOPE_COPY.subtitle}
        </motion.p>

        {/* Physical Parchment Envelope */}
        <div className="heirloom-margin-note mb-1 -rotate-2 text-base sm:text-lg">sealed with a little love · est. always</div>
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 w-full max-w-[470px]"
          data-envelope="heirloom"
        >
          {/* Emerging antique letter preview sheet inside envelope */}
          <motion.div
            animate={opening ? { y: -78, opacity: 1 } : { y: 0, opacity: 0.96 }}
            transition={{
              duration: 0.75,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-[88%] rounded-t-sm border border-[#B28A54]/55 bg-[#F6EBDD] px-6 py-5 text-left shadow-md"
          >
            <p className="font-hand text-lg text-[#38251D]/85">My Bhambya,</p>
            <div className="mt-2 space-y-1.5" aria-hidden="true">
              <div className="h-1.5 w-3/4 rounded bg-[#986B43]/30" />
              <div className="h-1.5 w-1/2 rounded bg-[#986B43]/22" />
            </div>
          </motion.div>

          {/* Envelope Body */}
          <div className="vintage-letter-paper burnt-paper-edge relative -mt-12 overflow-hidden rounded-[3px] border border-[#B28A54]/70 px-6 pt-16 pb-10 text-[#38251D] shadow-[0_28px_80px_rgba(0,0,0,0.62)] sm:px-10 sm:pt-20 sm:pb-12">
            {/* Fine inner antique gold frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[2px] border border-[#B28A54]/30"
            />

            {/* Delicate botanical rose corner & petal detail */}
            <RoseCornerIllustration className="pointer-events-none absolute -bottom-2 -left-2 h-20 w-20 opacity-75 sm:h-24 sm:w-24" />
            <RosePetal
              tone="rose"
              className="pointer-events-none absolute bottom-5 right-7 rotate-12 opacity-65"
            />
            <RosePetal
              tone="burgundy"
              className="pointer-events-none absolute top-14 left-7 -rotate-18 scale-75 opacity-55"
            />

            {/* Top Folded Flap */}
            <motion.div
              aria-hidden="true"
              animate={
                opening
                  ? { rotateX: 165, opacity: 0.25 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center", perspective: 900 }}
              className="pointer-events-none absolute inset-x-0 top-0 h-24 border-b border-[#986B43]/40 bg-gradient-to-b from-[#E9D9BC] to-[#F6EBDD] shadow-sm [clip-path:polygon(0_0,100%_0,50%_96%)] sm:h-28"
            />

            {/* Rose Wax Seal */}
            <motion.div
              animate={
                opening
                  ? { scale: 0.86, y: -12, opacity: 0 }
                  : { scale: 1, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.45 }}
              className="relative z-10 mx-auto -mt-5 mb-4 flex justify-center"
            >
              <RoseWaxSeal className="drop-shadow-[0_8px_16px_rgba(33,23,17,0.34)]" />
            </motion.div>

            {/* Handwritten Note on Envelope */}
            <p className="relative z-10 font-hand text-2xl text-[#38251D] sm:text-3xl">
              {ENVELOPE_COPY.handwritten}
            </p>

            {/* Small archival stamp detail */}
            <p className="relative z-10 mt-2 text-[11px] uppercase tracking-[0.22em] text-[#986B43]">
              Kept gently · Private archive
            </p>
          </div>
        </motion.div>

        {/* Open Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-9"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            className="group relative inline-flex items-center gap-3 rounded-full border border-[#B28A54]/80 bg-[#F6EBDD] px-8 py-3.5 text-sm font-medium tracking-[0.12em] text-[#211711] uppercase shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-[#E5B94F] hover:bg-[#E5B94F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5B94F] disabled:opacity-70"
          >
            <span>{opening ? "Opening..." : ENVELOPE_COPY.cta}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
