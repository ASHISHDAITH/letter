"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { VinylMusicPlayer } from "@/components/VinylMusicPlayer";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { OpeningPage } from "@/components/OpeningPage";
import { FlowerBouquet } from "@/components/FlowerBouquet";
import { PhotoArchive } from "@/components/PhotoArchive";
import { MemoryVideo } from "@/components/MemoryVideo";
import { MainLetter } from "@/components/MainLetter";
import { HandwrittenNote } from "@/components/HandwrittenNote";
import { FinalPage } from "@/components/FinalPage";
import { PressedFlower } from "@/components/PressedFlower";
import { RoseCornerIllustration } from "@/components/RoseDecorations";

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
                <nav
                  aria-label="Archive chapters"
                  className="no-print sticky top-0 z-30 border-b border-[#986B43]/30 bg-[#F6EBDD]/90 px-4 py-3 backdrop-blur-md sm:px-6"
                >
                  <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 overflow-x-auto text-[10px] uppercase tracking-[0.12em] text-[#38251D]/85 sm:gap-8 sm:text-[11px] sm:tracking-[0.2em]">
                    <a
                      href="#bouquet-section"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                    >
                      Bouquet
                    </a>
                    <a
                      href="#photo-archive"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                    >
                      Photographs
                    </a>
                    <a
                      href="#moving-memories"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                    >
                      Videos
                    </a>
                    <a
                      href="#garden-interlude"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                    >
                      Botanicals
                    </a>
                    <a
                      href="#main-letter"
                      className="whitespace-nowrap py-1 transition-colors hover:text-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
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
                  <section id="garden-interlude" className="relative overflow-hidden bg-[#EEE2CC] px-5 py-16 sm:px-8 sm:py-20">
                    <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0 opacity-70" />
                    <div className="relative mx-auto max-w-4xl">
                      <p className="text-center text-[10px] uppercase tracking-[0.28em] text-[#89917A]">Folio III · A tiny botanical study</p>
                      <h2 className="mt-3 text-center font-display text-3xl text-[#211711] sm:text-4xl">Things that bloom when I think of you</h2>
                      <p className="mx-auto mt-3 max-w-xl text-center font-serif text-base italic text-[#38251D]/80 sm:text-lg">A small pressed-garden page, with a note tucked beside each flower.</p>
                      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <article className="rounded-sm border border-[#986B43]/35 bg-[#F6EBDD]/85 p-5 text-center shadow-[0_12px_30px_rgba(33,23,17,.08)]">
                          <RoseCornerIllustration className="mx-auto h-20 w-20" />
                          <h3 className="mt-3 font-hand text-2xl text-[#713E43]">The rose</h3>
                          <p className="mt-1 font-serif text-sm italic text-[#38251D]/80">For the little moments worth keeping.</p>
                        </article>
                        <article className="rounded-sm border border-[#986B43]/35 bg-[#F6EBDD]/85 p-5 text-center shadow-[0_12px_30px_rgba(33,23,17,.08)]">
                          <PressedFlower variant="tulip" className="my-1" />
                          <h3 className="font-hand text-2xl text-[#713E43]">The tulip</h3>
                          <p className="mt-1 font-serif text-sm italic text-[#38251D]/80">For soft beginnings and gentle days.</p>
                        </article>
                        <article className="rounded-sm border border-[#986B43]/35 bg-[#F6EBDD]/85 p-5 text-center shadow-[0_12px_30px_rgba(33,23,17,.08)]">
                          <PressedFlower variant="sunflower" className="my-1" />
                          <h3 className="font-hand text-2xl text-[#713E43]">The sunflower</h3>
                          <p className="mt-1 font-serif text-sm italic text-[#38251D]/80">For the light you bring to ordinary afternoons.</p>
                        </article>
                      </div>
                      <div className="mt-5 flex justify-center"><PressedFlower variant="trio" /></div>
                      <p className="heirloom-margin-note text-center text-xl sm:text-2xl">pressed with care, kept with love ♡</p>
                    </div>
                  </section>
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
