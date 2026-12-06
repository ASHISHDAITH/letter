"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Printer, RotateCcw } from "lucide-react";
import { MAIN_LETTER_COPY } from "@/data/memories";
import { BotanicalDivider, CornerSprig } from "./BotanicalMotifs";

export function MainLetter() {
  const letterTopRef = useRef<HTMLElement | null>(null);
  const [replayKey, setReplayKey] = useState(0);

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
      className="relative w-full bg-[#F2E9D9] px-4 py-20 sm:px-8 sm:py-28"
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
        className="letter-sheet print-only-letter relative z-10 mx-auto max-w-[740px] rounded-sm border border-[#D8C19B]/80 px-6 py-12 shadow-[0_26px_72px_rgba(33,23,17,0.11)] sm:px-14 sm:py-20"
      >
        <CornerSprig className="pointer-events-none absolute top-2 left-2 h-16 w-16 opacity-55 sm:h-20 sm:w-20" />
        <CornerSprig className="pointer-events-none absolute top-2 right-2 h-16 w-16 -scale-x-100 opacity-55 sm:h-20 sm:w-20" />
        <CornerSprig className="pointer-events-none absolute bottom-2 left-2 h-16 w-16 -scale-y-100 opacity-45 sm:h-20 sm:w-20" />
        <CornerSprig className="pointer-events-none absolute bottom-2 right-2 h-16 w-16 rotate-180 opacity-45 sm:h-20 sm:w-20" />

        {/* Page Folio Marker */}
        <div className="mb-8 flex items-center justify-between border-b border-[#D8C19B]/55 pb-4 text-[11px] uppercase tracking-[0.26em] text-[#A98255]">
          <span>Folio V · The Letter</span>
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
          <p className="mt-2 font-serif text-base italic text-[#35261F]/80 sm:text-lg">
            {MAIN_LETTER_COPY.subtitle}
          </p>
        </header>

        <BotanicalDivider className="my-8" />

        {/* Letter Body */}
        <div className="mx-auto max-w-[60ch] space-y-6 font-serif text-[19px] leading-[1.85] text-[#211711] sm:text-[21px] sm:leading-[1.9]">
          <p className="font-display text-2xl font-semibold italic text-[#211711] sm:text-[26px]">
            {MAIN_LETTER_COPY.salutation}
          </p>

          {MAIN_LETTER_COPY.paragraphs.slice(0, 7).map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}

          {/* Gentle mid-letter folio marker like turning a leaf */}
          <div
            aria-hidden="true"
            className="my-10 flex items-center justify-center gap-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#A98255]"
          >
            <span className="h-px w-10 bg-[#D8C19B]" />
            <span>Page 02</span>
            <span className="h-px w-10 bg-[#D8C19B]" />
          </div>

          {MAIN_LETTER_COPY.paragraphs.slice(7).map((paragraph, idx) => (
            <p key={idx + 7}>{paragraph}</p>
          ))}

          <p className="border-l-2 border-[#A98255]/60 pl-5 font-semibold text-[#211711]">
            {MAIN_LETTER_COPY.highlightedLine}
          </p>

          <div className="space-y-4 pt-2">
            {MAIN_LETTER_COPY.closingLines.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>

          {/* Animated Handwritten Signature */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="pt-2"
          >
            <p className="font-hand text-4xl font-semibold text-[#211711] sm:text-5xl">
              {MAIN_LETTER_COPY.signature}
            </p>
            <svg
              width="148"
              height="16"
              viewBox="0 0 148 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mt-1"
            >
              <motion.path
                d="M4 10C38 4 86 3 142 9"
                stroke="#A98255"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.2, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Bottom Controls */}
        <footer className="no-print mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8C19B]/65 pt-7">
          <button
            type="button"
            onClick={handleReadAgain}
            className="inline-flex items-center gap-2 rounded-full border border-[#A98255]/50 bg-[#F2E9D9]/80 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#211711] transition-colors hover:border-[#211711] hover:bg-[#211711] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{MAIN_LETTER_COPY.readAgainLabel}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#35261F]/80 transition-colors hover:border-[#D8C19B] hover:bg-[#F2E9D9]/70 hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
          >
            <Printer className="h-3.5 w-3.5 text-[#A98255]" aria-hidden="true" />
            <span>Print letter</span>
          </button>
        </footer>
      </motion.article>
    </section>
  );
}
