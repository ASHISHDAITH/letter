"use client";

import React from "react";
import { motion } from "framer-motion";
import { OPENING_PAGE_COPY } from "@/data/memories";
import { VintageLetterPaper } from "./VintageLetterPaper";
import { RoseCornerIllustration, RosePetal } from "./RoseDecorations";
import { PressedFlower } from "./PressedFlower";
import { HandwrittenAnnotation } from "./HandwrittenAnnotation";

interface OpeningPageProps {
  onTurnPage: () => void;
  hasTurnedPage: boolean;
}

export function OpeningPage({ onTurnPage, hasTurnedPage }: OpeningPageProps) {
  return (
    <section
      id="opening-page"
      aria-labelledby="opening-salutation"
      className="relative flex min-h-[88dvh] w-full items-center justify-center bg-[#E9D9BC]/70 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl"
      >
        <VintageLetterPaper
          showFoldCreases={false}
          cornerNote="little things, always — thank you for opening this."
          className="px-7 py-14 sm:px-14 sm:py-20"
        >
          {/* Delicate inner journal border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[2px] border border-[#986B43]/22 sm:inset-4"
          />

          <RoseCornerIllustration className="pointer-events-none absolute -top-1 -left-1 h-20 w-20 opacity-70 sm:h-24 sm:w-24" />
          <RosePetal
            tone="rose"
            className="pointer-events-none absolute top-6 right-8 rotate-12 opacity-65"
          />

          <div className="relative z-10 mx-auto max-w-lg text-center">
            <div className="flex items-center justify-center gap-3">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#986B43]">
                Folio I · Preface
              </p>
            </div>

            <div className="mt-3 flex justify-end sm:pr-4">
              <HandwrittenAnnotation
                text="for you, Bhambya"
                className="-rotate-2"
              />
            </div>

            <h1
              id="opening-salutation"
              className="mt-2 font-hand text-4xl font-normal text-[#38251D] sm:text-5xl"
            >
              {OPENING_PAGE_COPY.salutation}
            </h2>

            <blockquote className="mt-6 font-serif text-xl leading-relaxed italic text-[#38251D] sm:text-2xl">
              &ldquo;{OPENING_PAGE_COPY.epigraph}&rdquo;
            </blockquote>

            <PressedFlower variant="trio" className="my-4" />

            <p className="font-letter text-[17px] leading-[1.9] text-[#38251D]/90 sm:text-[19px]">
              {OPENING_PAGE_COPY.intro}
            </p>

            <div className="mt-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={onTurnPage}
                className="group inline-flex items-center gap-3 rounded-full border border-[#986B43]/65 bg-[#E9D9BC]/70 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#38251D] transition-all duration-300 hover:border-[#38251D] hover:bg-[#38251D] hover:text-[#F6EBDD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]"
              >
                <span>{OPENING_PAGE_COPY.cta}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </button>

              {hasTurnedPage && (
                <span className="font-hand text-base text-[#89917A]">
                  turn down gently to explore
                </span>
              )}
            </div>
          </div>
        </VintageLetterPaper>
      </motion.article>
    </section>
  );
}
