"use client";

import React from "react";
import { motion } from "framer-motion";
import { FINAL_FLOWER_WISH, PS_NOTE_COPY } from "@/data/memories";
import { MiniTulipSunflower } from "./BotanicalMotifs";
import { RoseBotanicalBorder, RosePetal } from "./RoseDecorations";

export function HandwrittenNote() {
  return (
    <div className="relative w-full bg-[#E9D9BC]/65 px-5 pb-20 pt-2 sm:px-8 sm:pb-28">
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-3xl space-y-20 sm:space-y-24">
        {/* SECTION 07: THE LITTLE P.S. */}
        <motion.section
          aria-label="Postscript note"
          initial={{ opacity: 0, y: 18, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="vintage-letter-paper heirloom-letter burnt-paper-edge relative mx-auto max-w-xl rounded-xs border border-[#986B43]/50 px-7 py-9 sm:px-11 sm:py-11"
        >
          {/* Delicate paper-slip tape corner */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 left-10 h-6 w-16 -rotate-3 border border-[#986B43]/35 bg-[#D8C19B]/75"
          />
          <RosePetal
            tone="rose"
            className="pointer-events-none absolute -bottom-2 right-8 rotate-12 opacity-70"
          />

          <div className="relative z-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#986B43]">
                {PS_NOTE_COPY.label}
              </p>
              <RoseBotanicalBorder className="my-3 justify-start" />
              <p className="letter-ink text-2xl leading-[1.55] sm:text-[28px]">
                {PS_NOTE_COPY.text}
              </p>
            </div>

            {/* Tiny tulip mark beside the note */}
            <svg
              width="54"
              height="68"
              viewBox="0 0 54 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0 self-end opacity-90 sm:self-center"
            >
              <path
                d="M27 62C27 48 27 36 27 25"
                stroke="#6D795E"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M27 52C19 47 15 39 17 31C22 35 25 42 27 52Z"
                fill="#89917A"
                fillOpacity="0.28"
                stroke="#6D795E"
                strokeWidth="1.1"
              />
              <path
                d="M19 18C19 10 24 5 27 3C30 5 35 10 35 18C35 24 31.5 27 27 27C22.5 27 19 24 19 18Z"
                fill="#E5B94F"
                fillOpacity="0.62"
                stroke="#986B43"
                strokeWidth="1.1"
              />
              <path
                d="M23.5 5.5C22 12 22.5 21 27 26.5C31.5 21 32 12 30.5 5.5C28.5 8 25.5 8 23.5 5.5Z"
                fill="#FFF9EC"
                fillOpacity="0.55"
              />
            </svg>
          </div>
        </motion.section>

        {/* SECTION 08: A FINAL LITTLE FLOWER */}
        <motion.section
          aria-label="A gentle wish"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="relative mx-auto flex max-w-xl flex-col items-center gap-6 rounded-sm border border-[#986B43]/40 bg-[#F6EBDD]/85 px-7 py-10 text-center shadow-[0_14px_38px_rgba(33,23,17,0.08)] sm:flex-row sm:px-10 sm:text-left"
        >
          <MiniTulipSunflower className="shrink-0" />
          <p className="font-hand text-2xl leading-[1.4] text-[#38251D] sm:text-[27px]">
            &ldquo;{FINAL_FLOWER_WISH.text}&rdquo;
          </p>
        </motion.section>
      </div>
    </div>
  );
}
