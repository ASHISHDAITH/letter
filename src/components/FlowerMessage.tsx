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
            className="relative rounded-sm border border-[#D8C19B] bg-[#FFF9EC] px-6 py-5 text-left shadow-[0_14px_34px_rgba(33,23,17,0.08)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close flower note"
              className="absolute top-3 right-3 rounded-full p-1.5 text-[#A98255] transition-colors hover:bg-[#F2E9D9] hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 rounded-full ${
                  activeFlower === "sunflower"
                    ? "bg-[#F1D477] ring-2 ring-[#35261F]/40"
                    : "bg-[#E8C5A5] ring-2 ring-[#A98255]/40"
                }`}
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A98255]">
                {FLOWER_MESSAGES[activeFlower].title}
              </p>
            </div>

            <p className="mt-2.5 font-serif text-lg leading-relaxed italic text-[#211711]">
              &ldquo;{FLOWER_MESSAGES[activeFlower].note}&rdquo;
            </p>
          </motion.div>
        ) : (
          <motion.p
            key="empty-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-4 text-center font-serif text-sm italic text-[#35261F]/65"
          >
            Click a tulip or a sunflower above to read the small note tucked inside it.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
