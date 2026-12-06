"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { VinylMusicPlayer } from "@/components/VinylMusicPlayer";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { OpeningPage } from "@/components/OpeningPage";
import { FlowerBouquet } from "@/components/FlowerBouquet";
import { BouquetFolio } from "@/components/BouquetFolio";
import { PhotoArchive } from "@/components/PhotoArchive";
import { MemoryVideo } from "@/components/MemoryVideo";
import { MainLetter } from "@/components/MainLetter";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { FinalPage } from "@/components/FinalPage";
import { PressedFlower } from "@/components/PressedFlower";

export default function ArchiveExperiencePage() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [pageTurned, setPageTurned] = useState(false);

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const handleTurnPage = () => {
    setPageTurned(true);
    window.setTimeout(() => {
      const target = document.getElementById("bouquet-section");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
  };

  const handleReturnToEnvelope = () => {
    setPageTurned(false);
    setEnvelopeOpened(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F2E9D9] text-[#211711]">
        <VinylMusicPlayer />

        <AnimatePresence mode="wait">
          {!envelopeOpened ? (
            <motion.main
              key="envelope-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <EnvelopeIntro onOpen={handleOpenEnvelope} />
            </motion.main>
          ) : (
            <motion.main
              key="archive-book"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Subtle top chapter navigation once page is turned */}
              {pageTurned && (
                <nav aria-label="Archive chapter index" className="no-print sticky top-0 z-30 border-b border-[#986B43]/30 bg-[#F2E9D9]/95 px-4 py-3 backdrop-blur-md sm:px-6">
                  <div className="archive-index mx-auto max-w-4xl px-4 py-3 sm:px-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <p className="text-[9px] uppercase tracking-[0.24em] text-[#986B43]">A small index · Five little chapters</p>
                      <span className="font-hand text-sm text-[#713E43]">kept for you ♡</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center sm:grid-cols-5 sm:gap-3">
                      {[
                        ["01", "Bouquet", "#bouquet-section"],
                        ["02", "Photographs", "#photo-archive"],
                        ["03", "Film", "#moving-memories"],
                        ["04", "Botanicals", "#garden-interlude"],
                        ["05", "Letter", "#main-letter"],
                      ].map(([number, label, href]) => (
                        <a key={number} href={href} className="archive-index__link group flex min-h-12 flex-col items-center justify-center px-1 py-1 text-[#38251D] transition-colors hover:text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]">
                          <span className="text-[9px] tracking-[0.18em] text-[#986B43]/80">{number}</span>
                          <span className="font-hand text-base leading-tight sm:text-lg">{label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </nav>
              )}

              <OpeningPage
                onTurnPage={handleTurnPage}
                hasTurnedPage={pageTurned}
              />

              {pageTurned && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FlowerBouquet />
                  <BouquetFolio />
                  <div className="bg-[#F2E9D9]">
                    <PressedFlower variant="tulip" />
                  </div>
                  <PhotoArchive />
                  <MemoryVideo />
                  <div className="bg-[#E9D9BC]/65">
                    <PressedFlower variant="sunflower" />
                  </div>
                  <MainLetter />
                  <div className="bg-[#E9D9BC]/65">
                    <PressedFlower variant="rose" />
                  </div>
                  <HandwrittenNote />
                  <FinalPage onReturnToEnvelope={handleReturnToEnvelope} />
                </motion.div>
              )}
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
