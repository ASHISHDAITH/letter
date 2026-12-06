"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FLOWER_MESSAGES, FlowerKind } from "@/data/flowers";
import { PressedFlower } from "./PressedFlower";
import { RoseCornerIllustration } from "./RoseDecorations";

interface FlowerMessageProps {
  activeFlower: FlowerKind | null;
  onClose: () => void;
}

const flowerVariant: Record<Exclude<FlowerKind, "rose">, "tulip" | "sunflower"> = {
  tulip: "tulip",
  sunflower: "sunflower",
};

export function FlowerMessage({ activeFlower, onClose }: FlowerMessageProps) {
  const cardStyle = activeFlower === "tulip"
    ? "flower-note-tulip rotate-[-0.25deg]"
    : activeFlower === "sunflower"
      ? "flower-note-sunflower rotate-[0.2deg]"
      : "flower-note-rose rotate-[-0.15deg]";

  return (
    <div className="mx-auto min-h-[132px] w-full max-w-md" aria-live="polite">
      <AnimatePresence mode="wait">
        {activeFlower ? (
          <motion.article
            key={activeFlower}
            id="flower-note"
            initial={{ opacity: 0, y: 12, rotate: -0.5, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, y: -7, rotate: 0.35, scale: 0.985 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            aria-label={FLOWER_MESSAGES[activeFlower].title}
            className={`relative overflow-hidden px-5 py-5 text-left shadow-[0_14px_34px_rgba(33,23,17,0.1)] sm:px-6 ${cardStyle}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 border border-[#986B43]/15"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close flower note"
              className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-[#986B43] transition-colors hover:bg-[#E9D9BC] hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="relative z-[1] flex items-center justify-between gap-3 pr-7">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${
                    activeFlower === "sunflower"
                      ? "bg-[#E5B94F] ring-2 ring-[#38251D]/40"
                      : activeFlower === "rose"
                      ? "bg-[#A45D61] ring-2 ring-[#713E43]/40"
                      : "bg-[#E8C5A5] ring-2 ring-[#986B43]/40"
                  }`}
                />
                <p className="truncate text-[10px] font-medium uppercase tracking-[0.2em] text-[#986B43]">
                  {FLOWER_MESSAGES[activeFlower].title}
                </p>
              </div>
              {activeFlower === "rose" ? (
                <PressedFlower variant="rose" className="shrink-0 py-0" />
              ) : (
                <PressedFlower
                  variant={flowerVariant[activeFlower]}
                  className="shrink-0 py-0 [&>span]:hidden"
                />
              )}
            </div>

            <p className="relative z-[1] mt-2 font-hand text-[22px] leading-[1.45] text-[#38251D] sm:text-2xl">
              “{FLOWER_MESSAGES[activeFlower].note}”
            </p>
            <p className="relative z-[1] mt-3 text-right font-hand text-lg text-[#713E43]">
              with a little love, Ash ♡
            </p>
          </motion.article>
        ) : (
          <motion.p
            key="empty-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-4 text-center font-hand text-lg text-[#38251D]/70"
          >
            Tap a tulip, sunflower, or rose to read what I tucked inside.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
