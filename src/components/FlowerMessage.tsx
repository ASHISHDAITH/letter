"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FLOWER_MESSAGES, FlowerKind } from "@/data/flowers";

interface FlowerMessageProps {
  activeFlower: FlowerKind | null;
  onClose: () => void;
}

export function FlowerMessage({ activeFlower, onClose }: FlowerMessageProps) {
  return (
    <div className="min-h-[112px] w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {activeFlower ? (
          <motion.div
            key={activeFlower}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="relative rounded-sm border border-[#986B43]/45 bg-[#FFF9EC] px-6 py-5 text-left shadow-[0_14px_34px_rgba(33,23,17,0.1)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close flower note"
              className="absolute top-3 right-3 rounded-full p-1.5 text-[#986B43] transition-colors hover:bg-[#E9D9BC] hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 rounded-full ${
                  activeFlower === "sunflower"
                    ? "bg-[#E5B94F] ring-2 ring-[#38251D]/40"
                    : activeFlower === "rose"
                    ? "bg-[#A45D61] ring-2 ring-[#713E43]/40"
                    : "bg-[#E8C5A5] ring-2 ring-[#986B43]/40"
                }`}
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#986B43]">
                {FLOWER_MESSAGES[activeFlower].title}
              </p>
            </div>

            <p className="mt-2.5 font-letter text-lg leading-relaxed text-[#38251D]">
              &ldquo;{FLOWER_MESSAGES[activeFlower].note}&rdquo;
            </p>
          </motion.div>
        ) : (
          <motion.p
            key="empty-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-4 text-center font-hand text-lg text-[#38251D]/70"
          >
            Tap a tulip, sunflower, or the rose note to read what&apos;s tucked inside.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
