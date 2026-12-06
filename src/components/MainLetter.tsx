"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Printer, RotateCcw, X } from "lucide-react";
import { LETTER_ROSE_NOTE, MAIN_LETTER_COPY } from "@/data/memories";
import { BotanicalDivider } from "./BotanicalMotifs";
import { VintageLetterPaper } from "./VintageLetterPaper";
import {
  DriedRoseSprig,
  RoseCornerIllustration,
  RosePetal,
} from "./RoseDecorations";
import { HandwrittenAnnotation } from "./HandwrittenAnnotation";
import { SecretNote } from "./SecretNote";

export function MainLetter() {
  const letterTopRef = useRef<HTMLElement | null>(null);
  const [replayKey, setReplayKey] = useState(0);
  const [roseNoteOpen, setRoseNoteOpen] = useState(false);

  const handleReadAgain = () => {
    setReplayKey((prev) => prev + 1);
    letterTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="main-letter"
      ref={letterTopRef}
      aria-labelledby="letter-main-title"
      className="relative w-full bg-[#E9D9BC]/65 px-4 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <motion.article
        key={replayKey}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="letter-stack relative z-10 mx-auto max-w-[760px]"
      >
        <VintageLetterPaper
          showFoldCreases
          cornerNote="one of my favourite pages — kept gently for you."
          className="print-only-letter heirloom-letter px-6 py-12 sm:px-14 sm:py-20"
        >
          {/* Interactive botanical rose in top-left corner */}
          <div className="no-print absolute top-2 left-2 z-20 sm:top-3 sm:left-3">
            <button
              type="button"
              onClick={() => setRoseNoteOpen((prev) => !prev)}
              aria-expanded={roseNoteOpen}
              aria-label="Inspect pressed rose in the corner of the letter"
              className="group relative rounded-full p-1 transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#713E43]"
            >
              <RoseCornerIllustration className="h-20 w-20 opacity-85 transition-opacity group-hover:opacity-100 sm:h-24 sm:w-24" />
            </button>

            <AnimatePresence>
              {roseNoteOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  role="status"
                  className="absolute top-20 left-2 z-30 w-64 rounded-xs border border-[#713E43]/40 bg-[#FFF9EC] px-4 py-3 text-left shadow-lg sm:w-72"
                >
                  <button
                    type="button"
                    onClick={() => setRoseNoteOpen(false)}
                    aria-label="Close rose note"
                    className="absolute top-2 right-2 rounded-full p-1 text-[#713E43] hover:bg-[#E9D9BC]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#713E43]">
                    A rose kept in ink
                  </p>
                  <p className="mt-1 font-hand text-lg leading-snug text-[#38251D]">
                    &ldquo;{LETTER_ROSE_NOTE}&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Subtle scattered rose petals on the paper */}
          <RosePetal
            tone="rose"
            className="pointer-events-none absolute top-14 right-8 rotate-12 opacity-60"
          />
          <RosePetal
            tone="cream"
            className="pointer-events-none absolute top-[48%] right-6 -rotate-18 scale-90 opacity-55"
          />
          <RosePetal
            tone="burgundy"
            className="pointer-events-none absolute bottom-20 left-6 rotate-15 scale-75 opacity-50"
          />

          {/* Handmade margin annotation */}
          <div className="heirloom-margin-note pointer-events-none absolute right-5 top-9 hidden -rotate-6 text-lg sm:block">
            a little piece of my heart ♡
          </div>

          {/* Page Folio Marker */}
          <div className="mb-8 flex items-center justify-between border-b border-[#986B43]/35 pb-4 pl-16 text-[11px] uppercase tracking-[0.24em] text-[#986B43] sm:pl-20">
            <span>Folio VI · The Letter</span>
            <HandwrittenAnnotation
              text="one of my favourite pages"
              className="hidden text-base sm:inline-block"
            />
            <span>01</span>
          </div>

          {/* Letter Header */}
          <header className="text-center">
            <h2
              id="letter-main-title"
              className="font-serif text-2xl font-normal tracking-[0.14em] text-[#211711] uppercase sm:text-3xl"
            >
              {MAIN_LETTER_COPY.title}
            </h2>
            <p className="mt-2 font-serif text-base italic text-[#38251D]/80 sm:text-lg">
              {MAIN_LETTER_COPY.subtitle}
            </p>
          </header>

          <BotanicalDivider className="my-8" />

          {/* Handwritten Fountain-Pen Letter Body */}
          <div className="letter-ink mx-auto max-w-[60ch] space-y-6 text-[18px] sm:text-[20px]">
            <p className="font-hand text-3xl font-semibold text-[#211711] sm:text-4xl">
              {MAIN_LETTER_COPY.salutation}
            </p>

            {MAIN_LETTER_COPY.paragraphs.slice(0, 7).map((paragraph, idx) => (
              <p key={idx} className={idx === 1 ? "letter-ink__breath" : idx === 5 ? "letter-ink__underline" : undefined}>{paragraph}</p>
            ))}

            {/* Gentle mid-letter folio marker like turning a leaf */}
            <div
              aria-hidden="true"
              className="my-10 flex items-center justify-center gap-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#986B43]"
            >
              <span className="h-px w-10 bg-[#986B43]/40" />
              <span className="font-sans">Page 02</span>
              <span className="h-px w-10 bg-[#986B43]/40" />
            </div>

            {MAIN_LETTER_COPY.paragraphs.slice(7).map((paragraph, idx) => (
              <p key={idx + 7} className={idx === 2 ? "letter-ink__aside" : undefined}>{paragraph}</p>
            ))}

            <p className="rose-wash rounded-r-sm border-l-2 border-[#713E43]/55 px-5 py-3 font-semibold text-[#211711]">
              {MAIN_LETTER_COPY.highlightedLine}
            </p>

            <div className="space-y-4 pt-2">
              {MAIN_LETTER_COPY.closingLines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>

            {/* Animated Handwritten Signature + Dried Rose Sprig + Hand-drawn Heart */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex flex-wrap items-end justify-between gap-4 pt-2"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="font-hand text-4xl font-semibold text-[#211711] sm:text-5xl">
                    {MAIN_LETTER_COPY.signature}
                  </p>
                  {/* Tiny ink hand-drawn heart */}
                  <svg
                    width="22"
                    height="20"
                    viewBox="0 0 22 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="-mt-1"
                  >
                    <path
                      d="M11 17.5C11 17.5 3 12 2.5 6.8C2.1 3.7 4.7 1.8 7.3 2.3C9.2 2.7 10.4 4.1 11 5.6C11.6 4.1 12.8 2.7 14.7 2.3C17.3 1.8 19.9 3.7 19.5 6.8C19 12 11 17.5 11 17.5Z"
                      stroke="#713E43"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <svg
                  width="156"
                  height="16"
                  viewBox="0 0 156 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="mt-1"
                >
                  <motion.path
                    d="M4 10C40 4 92 3 150 9"
                    stroke="#986B43"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.1,
                      delay: 0.2,
                      ease: "easeInOut",
                    }}
                  />
                </svg>
              </div>

              <DriedRoseSprig className="opacity-90" />
            </motion.div>
          </div>

          {/* Bottom Controls */}
          <footer className="no-print mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#986B43]/35 pt-7">
            <button
              type="button"
              onClick={handleReadAgain}
              className="inline-flex items-center gap-2 rounded-full border border-[#986B43]/55 bg-[#E9D9BC]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#38251D] transition-colors hover:border-[#38251D] hover:bg-[#38251D] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{MAIN_LETTER_COPY.readAgainLabel}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#38251D]/80 transition-colors hover:border-[#986B43]/50 hover:bg-[#E9D9BC]/65 hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
            >
              <Printer
                className="h-3.5 w-3.5 text-[#986B43]"
                aria-hidden="true"
              />
              <span>Print letter</span>
            </button>
          </footer>
        </VintageLetterPaper>

        {/* Secret folded note tucked behind the main letter */}
        <SecretNote />
      </motion.article>
    </section>
  );
}
