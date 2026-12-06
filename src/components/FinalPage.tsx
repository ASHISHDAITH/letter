"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FINAL_PAGE_COPY } from "@/data/memories";
import { BotanicalDivider } from "./BotanicalMotifs";

interface FinalPageProps {
  onReturnToEnvelope: () => void;
}

export function FinalPage({ onReturnToEnvelope }: FinalPageProps) {
  return (
    <footer
      id="final-page"
      className="relative w-full bg-[#E8DDC9] px-5 py-24 text-center text-[#211711] sm:px-8 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto flex max-w-xl flex-col items-center"
      >
        {/* Small closing bouquet visual */}
        <div className="mb-8 w-36 overflow-hidden rounded-sm border border-[#D8C19B]/80 bg-[#F2E9D9] p-2 shadow-sm sm:w-44">
          <div className="relative aspect-[896/1200] w-full">
            <Image
              src="/flowers/bouquet-illustration.jpg"
              alt="Miniature bouquet of tulips and sunflowers"
              width={896}
              height={1200}
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        <h2 className="font-display text-3xl font-normal text-[#211711] sm:text-4xl">
          {FINAL_PAGE_COPY.heading}
        </h2>

        <p className="mt-4 max-w-md font-serif text-lg leading-relaxed text-[#35261F]/90 sm:text-xl">
          &ldquo;{FINAL_PAGE_COPY.message}&rdquo;
        </p>

        <BotanicalDivider className="my-8" />

        <div className="space-y-1">
          <p className="font-serif text-base italic text-[#35261F]">
            {FINAL_PAGE_COPY.signOffPrefix}
          </p>
          <p className="font-hand text-4xl font-semibold text-[#211711]">
            {FINAL_PAGE_COPY.signature}
          </p>
        </div>

        <p className="mt-10 font-hand text-xl text-[#35261F]/80 sm:text-2xl">
          {FINAL_PAGE_COPY.closingNote}
        </p>

        <button
          type="button"
          onClick={onReturnToEnvelope}
          className="no-print mt-10 rounded-full border border-[#A98255]/55 bg-[#FFF9EC]/85 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#35261F] transition-colors hover:border-[#211711] hover:bg-[#211711] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98255]"
        >
          Close the envelope
        </button>
      </motion.div>
    </footer>
  );
}
