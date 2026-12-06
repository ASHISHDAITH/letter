"use client";

import React from "react";
import { motion } from "framer-motion";
import { RosePetal } from "./RoseDecorations";

interface PressedFlowerProps {
  variant?: "trio" | "tulip" | "sunflower" | "rose";
  className?: string;
}

/**
 * Pressed-flower book dividers and keepsake botanical ornaments placed gently
 * between archive sections as though pressed between book pages.
 */
export function PressedFlower({
  variant = "trio",
  className = "",
}: PressedFlowerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.75 }}
      aria-hidden="true"
      className={`relative flex items-center justify-center gap-4 py-6 ${className}`}
    >
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#986B43]/40" />

      {variant === "trio" && (
        <svg
          width="112"
          height="40"
          viewBox="0 0 112 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left pressed tulip */}
          <path
            d="M26 34C26 27 26.5 21 27 16"
            stroke="#89917A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M26 29C21 27 18.5 23.5 19.5 20C22.5 21 24.5 24 26 29Z"
            fill="#89917A"
            fillOpacity="0.22"
            stroke="#89917A"
            strokeWidth="0.9"
          />
          <path
            d="M22.5 13C22.2 8.5 25 5.5 27 4.5C29 5.5 31.8 8.5 31.5 13C31.2 16 29.3 17.5 27 17.5C24.7 17.5 22.8 16 22.5 13Z"
            fill="#E5B94F"
            fillOpacity="0.6"
            stroke="#986B43"
            strokeWidth="1"
          />

          {/* Center pressed rose */}
          <path
            d="M56 34V22"
            stroke="#89917A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M56 29C52 28 49.5 25.5 50 23C52.5 23.5 54.5 25.5 56 29Z"
            fill="#89917A"
            fillOpacity="0.25"
          />
          <circle
            cx="56"
            cy="17"
            r="6.2"
            fill="#A45D61"
            fillOpacity="0.62"
            stroke="#713E43"
            strokeWidth="1"
          />
          <path
            d="M53.5 16.5C54 14.5 57.5 14 58.2 16.5C58.8 18.5 56 19.8 54.2 18.8"
            stroke="#F6EBDD"
            strokeOpacity="0.65"
            strokeWidth="0.85"
            strokeLinecap="round"
          />

          {/* Right pressed sunflower */}
          <path
            d="M86 34C86 27 86 22 86 17"
            stroke="#89917A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <g transform="translate(86 13)">
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-5.8"
                rx="1.6"
                ry="3.3"
                transform={`rotate(${i * 30})`}
                fill="#E5B94F"
                stroke="#986B43"
                strokeWidth="0.5"
              />
            ))}
            <circle cx="0" cy="0" r="3.4" fill="#38251D" />
          </g>
        </svg>
      )}

      {variant === "tulip" && (
        <div className="flex items-center gap-3">
          <RosePetal tone="cream" className="-rotate-12 opacity-75" />
          <svg
            width="32"
            height="36"
            viewBox="0 0 32 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 33V16"
              stroke="#89917A"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M16 27C11 25 8.5 21 9.5 17C12.5 18 14.5 21.5 16 27Z"
              fill="#89917A"
              fillOpacity="0.26"
            />
            <path
              d="M10.5 12C10.2 7 13.5 3.5 16 2.5C18.5 3.5 21.8 7 21.5 12C21.2 15.8 18.8 17.5 16 17.5C13.2 17.5 10.8 15.8 10.5 12Z"
              fill="#F6EBDD"
              stroke="#986B43"
              strokeWidth="1"
            />
            <path
              d="M14 4C12.5 8 13 13 16 17C19 13 19.5 8 18 4"
              fill="#E5B94F"
              fillOpacity="0.45"
            />
          </svg>
        </div>
      )}

      {variant === "sunflower" && (
        <div className="flex items-center gap-3">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 33V20"
              stroke="#89917A"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <g transform="translate(18 14)">
              {Array.from({ length: 14 }).map((_, i) => (
                <ellipse
                  key={i}
                  cx="0"
                  cy="-7.5"
                  rx="1.8"
                  ry="4"
                  transform={`rotate(${i * (360 / 14)})`}
                  fill="#E5B94F"
                  stroke="#986B43"
                  strokeWidth="0.55"
                />
              ))}
              <circle cx="0" cy="0" r="4.3" fill="#38251D" />
            </g>
          </svg>
          <RosePetal tone="rose" className="rotate-18 opacity-75" />
        </div>
      )}

      {variant === "rose" && (
        <div className="flex items-center gap-2.5">
          <RosePetal tone="rose" className="-rotate-15 opacity-80" />
          <RosePetal tone="burgundy" className="rotate-12 scale-90 opacity-70" />
        </div>
      )}

      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#986B43]/40" />
    </motion.div>
  );
}
