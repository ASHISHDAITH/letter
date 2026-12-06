"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AudioToggle } from "@/components/AudioToggle";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { OpeningPage } from "@/components/OpeningPage";
import { FlowerBouquet } from "@/components/FlowerBouquet";
import { PhotoArchive } from "@/components/PhotoArchive";
import { MemoryVideo } from "@/components/MemoryVideo";
import { MainLetter } from "@/components/MainLetter";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { FinalPage } from "@/components/FinalPage";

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
        <AudioToggle />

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
                <nav
                  aria-label="Archive chapters"
                  className="no-print sticky top-0 z-30 border-b border-[#D8C19B]/55 bg-[#F2E9D9]/90 px-3 py-3 pr-14 backdrop-blur-md sm:px-6"
                >
                  <div className="mx-auto flex max-w-4xl items-center justify-start gap-2.5 overflow-x-auto text-[10px] uppercase tracking-[0.09em] text-[#35261F]/80 sm:justify-center sm:gap-8 sm:text-[11px] sm:tracking-[0.2em]">
                    <a
                      href="#bouquet-section"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
                    >
                      Bouquet
                    </a>
                    <a
                      href="#photo-archive"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
                    >
                      Photographs
                    </a>
                    <a
                      href="#moving-memories"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
                    >
                      Videos
                    </a>
                    <a
                      href="#main-letter"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
                    >
                      The Letter
                    </a>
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
                  <PhotoArchive />
                  <MemoryVideo />
                  <MainLetter />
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
