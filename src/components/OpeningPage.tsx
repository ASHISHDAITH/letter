"use client";

import React from "react";
import { motion } from "framer-motion";
import { OPENING_PAGE_COPY } from "@/data/memories";
import { BotanicalDivider, CornerSprig } from "./BotanicalMotifs";

interface OpeningPageProps {
  onTurnPage: () => void;
  hasTurnedPage: boolean;
}

export function OpeningPage({ onTurnPage, hasTurnedPage }: OpeningPageProps) {
  return (
    <section
      id="opening-page"
      aria-labelledby="opening-salutation"
      className="relative flex min-h-[88dvh] w-full items-center justify-center bg-[#F2E9D9] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl rounded-sm border border-[#D8C19B]/70 bg-[#FFF9EC] px-7 py-14 shadow-[0_22px_60px_rgba(33,23,17,0.08)] sm:px-14 sm:py-20"
      >
        <CornerSprig className="pointer-events-none absolute top-2 left-2 h-16 w-16 opacity-60" />
        <CornerSprig className="pointer-events-none absolute bottom-2 right-2 h-16 w-16 rotate-180 opacity-60" />

        <div className="relative z-10 mx-auto max-w-lg text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#A98255]">
            Folio I · Preface
          </p>

          <h2
            id="opening-salutation"
            className="mt-6 font-display text-3xl font-normal italic text-[#211711] sm:text-4xl"
          >
            {OPENING_PAGE_COPY.salutation}
          </h2>

          <blockquote className="mt-7 font-serif text-xl leading-relaxed italic text-[#35261F] sm:text-2xl">
            &ldquo;{OPENING_PAGE_COPY.epigraph}&rdquo;
          </blockquote>

          <BotanicalDivider className="my-8" />

          <p className="font-sans text-[15px] leading-[1.9] text-[#35261F]/90 sm:text-base">
            {OPENING_PAGE_COPY.intro}
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={onTurnPage}
              className="group inline-flex items-center gap-3 rounded-full border border-[#A98255]/55 bg-[#F2E9D9] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#211711] transition-all duration-300 hover:border-[#211711] hover:bg-[#211711] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98255]"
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
              <span className="text-[11px] tracking-widest text-[#89917A] uppercase">
                Scroll gently to explore
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </section>
  );
}
