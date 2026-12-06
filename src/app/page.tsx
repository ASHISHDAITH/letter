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
import { FLOWER_MESSAGES, FlowerKind } from "@/data/flowers";

export default function ArchiveExperiencePage() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [pageTurned, setPageTurned] = useState(false);
  const [activeSpecimen, setActiveSpecimen] = useState<FlowerKind | null>(null);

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
                  <section id="garden-interlude" aria-labelledby="botanical-study-heading" className="relative overflow-hidden bg-[#EEE2CC] px-5 py-16 sm:px-8 sm:py-20">
                    <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0 opacity-70" />
                    <div className="relative mx-auto max-w-4xl">
                      <p className="text-center text-[10px] uppercase tracking-[0.28em] text-[#89917A]">Folio III · A tiny botanical study</p>
                      <h2 id="botanical-study-heading" className="mt-3 text-center font-display text-3xl text-[#211711] sm:text-4xl">Things that bloom when I think of you</h2>
                      <p className="mx-auto mt-3 max-w-xl text-center font-serif text-base italic text-[#38251D]/80 sm:text-lg">Three little specimens, each with a thought pressed beside it.</p>
                      <div className="herbarium-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-[1.2fr_.8fr]">
                        {([
                          { kind: "tulip" as const, name: "Tulipa", common: "The tulip", observation: "A gentle beginning", number: "001", className: "specimen-tulip" },
                          { kind: "sunflower" as const, name: "Helianthus", common: "The sunflower", observation: "A little sunshine", number: "002", className: "specimen-sunflower" },
                          { kind: "rose" as const, name: "Rosa", common: "The rose", observation: "A quiet keepsake", number: "003", className: "specimen-rose" },
                        ]).map((specimen) => {
                          const isActive = activeSpecimen === specimen.kind;
                          return (
                            <article key={specimen.kind} className={`specimen-sheet specimen-sheet--${specimen.kind} ${specimen.className} relative flex flex-col items-center px-5 pb-5 pt-6 text-center ${isActive ? "is-selected" : ""}`}>
                              <span className="absolute left-4 top-3 font-serif text-[10px] tracking-[0.2em] text-[#986B43]/80">SPECIMEN {specimen.number}</span>
                              <span aria-hidden="true" className="absolute right-4 top-3 h-2 w-2 rounded-full bg-[#986B43]/50" />
                              <div className={`mt-5 flex items-center justify-center ${specimen.kind === "tulip" ? "herbarium-specimen__art--large" : "herbarium-specimen__art"}`}>
                                <PressedFlower variant={specimen.kind} className="my-0 py-2" />
                              </div>
                              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#89917A]">{specimen.name}</p>
                              <h3 className="mt-1 font-hand text-2xl text-[#713E43]">{specimen.common}</h3>
                              <p className="mt-1 font-serif text-sm italic text-[#38251D]/80">{specimen.observation}</p>
                              <button
                                type="button"
                                onClick={() => setActiveSpecimen((current) => current === specimen.kind ? null : specimen.kind)}
                                aria-expanded={isActive}
                                aria-controls="botanical-specimen-note"
                                className="mt-auto pt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#713E43] underline decoration-[#986B43]/45 underline-offset-4 transition-colors hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#986B43]"
                              >
                                {isActive ? "Close observation" : "Read observation"}
                              </button>
                            </article>
                          );
                        })}
                      </div>
                      <div id="botanical-specimen-note" aria-live="polite" className="mx-auto mt-6 min-h-[100px] max-w-2xl">
                        {activeSpecimen ? (
                          <div className={`specimen-note specimen-${activeSpecimen}-note relative px-6 py-5 sm:px-8`}>
                            <p className="text-[10px] uppercase tracking-[0.22em] text-[#986B43]">A note from Ash · {FLOWER_MESSAGES[activeSpecimen].title}</p>
                            <p className="mt-2 font-hand text-xl leading-relaxed text-[#38251D] sm:text-2xl">“{FLOWER_MESSAGES[activeSpecimen].note}”</p>
                          </div>
                        ) : (
                          <p className="pt-3 text-center font-hand text-lg text-[#38251D]/65">Choose a specimen to read the little thought kept with it.</p>
                        )}
                      </div>
                      <div className="mt-2 flex justify-center"><PressedFlower variant="trio" /></div>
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
