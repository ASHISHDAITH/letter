"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FINAL_PAGE_COPY } from "@/data/memories";
import { PressedFlower } from "./PressedFlower";
import { RoseCornerIllustration, RosePetal, RoseWaxSeal } from "./RoseDecorations";

interface FinalPageProps {
  onReturnToEnvelope: () => void;
}

export function FinalPage({ onReturnToEnvelope }: FinalPageProps) {
  const [postscriptOpen, setPostscriptOpen] = useState(false);

  return (
    <footer id="final-page" className="relative w-full overflow-hidden bg-[#E9D9BC] px-5 py-24 text-center text-[#38251D] sm:px-8 sm:py-32">
      <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0" />
      <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9 }} className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <div className="relative mb-8 w-36 rounded-sm border border-[#986B43]/45 bg-[#F6EBDD] p-2 shadow-sm sm:w-44">
          <RosePetal tone="rose" className="pointer-events-none absolute -top-2 -right-2 rotate-12 opacity-75" />
          <div className="relative aspect-[896/1200] w-full overflow-hidden rounded-xs bg-[#F2E9D9]">
            <Image src="/flowers/bouquet-illustration.jpg" alt="Miniature bouquet of tulips and sunflowers" width={896} height={1200} className="h-full w-full object-contain mix-blend-multiply" />
          </div>
        </div>

        <RoseCornerIllustration className="mb-3 h-24 w-24 opacity-85" />
        <p className="mb-3 font-hand text-xl text-[#713E43] sm:text-2xl">one last little note, just for you</p>
        <h2 className="font-display text-3xl font-normal text-[#211711] sm:text-4xl">{FINAL_PAGE_COPY.heading}</h2>
        <p className="mt-4 max-w-md font-serif text-lg leading-relaxed text-[#38251D]/90 sm:text-xl">“{FINAL_PAGE_COPY.message}”</p>
        <PressedFlower variant="trio" className="my-4" />

        <div className="relative flex flex-col items-center gap-2 rounded-sm border border-[#986B43]/40 bg-[#F6EBDD]/75 px-7 py-6 shadow-[0_12px_32px_rgba(33,23,17,.09)]">
          <p className="font-serif text-base italic text-[#38251D]">{FINAL_PAGE_COPY.signOffPrefix}</p>
          <p className="font-hand text-4xl font-semibold text-[#211711]">{FINAL_PAGE_COPY.signature}</p>
          <RoseWaxSeal className="mt-1 h-14 w-14 opacity-90" />
        </div>

        <p className="mt-8 font-hand text-xl text-[#38251D]/80 sm:text-2xl">{FINAL_PAGE_COPY.closingNote}</p>

        <button type="button" onClick={() => setPostscriptOpen((open) => !open)} aria-expanded={postscriptOpen} className="mt-8 rounded-full border border-[#986B43]/55 bg-[#F6EBDD] px-6 py-2.5 font-hand text-lg text-[#713E43] transition-colors hover:bg-[#E9D9BC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]">
          {postscriptOpen ? "Fold the tiny note" : "A tiny note before you go ♡"}
        </button>
        <AnimatePresence>
          {postscriptOpen && (
            <motion.p role="status" initial={{ opacity: 0, y: 8, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: 5, height: 0 }} className="mt-4 max-w-sm overflow-hidden font-hand text-2xl leading-relaxed text-[#713E43]">
              Keep smiling, my Bhambya. Some memories deserve their own little home.
            </motion.p>
          )}
        </AnimatePresence>

        <button type="button" onClick={onReturnToEnvelope} className="no-print mt-10 rounded-full border border-[#986B43]/60 bg-[#F6EBDD] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#38251D] transition-colors hover:border-[#38251D] hover:bg-[#38251D] hover:text-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]">
          Close the envelope
        </button>
      </motion.div>
    </footer>
  );
}
