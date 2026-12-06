"use client";

import React from "react";

interface MotifProps {
  className?: string;
}

/**
 * Hand-crafted botanical divider featuring a small tulip and sunflower
 * paired with sage leaves, used between introductory pages.
 */
export function BotanicalDivider({ className = "" }: MotifProps) {
  return (
    <div
      className={`flex items-center justify-center gap-4 text-[#A98255] ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#A98255]/50" />
      <svg
        width="76"
        height="34"
        viewBox="0 0 76 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Left delicate tulip */}
        <path
          d="M21 29C21 23 21.5 18 22 14"
          stroke="#89917A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M21 25C17 24 14.5 21 15 17.5C17.5 18 19.5 20.5 21 23.5"
          stroke="#89917A"
          strokeWidth="1.1"
          fill="#89917A"
          fillOpacity="0.18"
        />
        <path
          d="M17.5 11.5C17.2 7.5 20 4.5 22 4C24 4.5 26.8 7.5 26.5 11.5C26.2 14.2 24.3 15.6 22 15.6C19.7 15.6 17.8 14.2 17.5 11.5Z"
          fill="#F1D477"
          fillOpacity="0.65"
          stroke="#A98255"
          strokeWidth="1.1"
        />
        <path
          d="M22 4.5C20.5 8 20.8 12.2 22 15.4C23.2 12.2 23.5 8 22 4.5Z"
          fill="#FFF9EC"
          fillOpacity="0.6"
        />

        {/* Center tiny dot */}
        <circle cx="38" cy="18" r="1.4" fill="#A98255" opacity="0.65" />

        {/* Right miniature sunflower */}
        <path
          d="M54 29C54 24 54 19 54 15"
          stroke="#89917A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M54 25C57.5 24 60 21.5 59.8 18.5C57.2 19 55.2 21 54 23.5"
          stroke="#89917A"
          strokeWidth="1.1"
          fill="#89917A"
          fillOpacity="0.18"
        />
        <g transform="translate(54 11)">
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-5.4"
              rx="1.5"
              ry="3.1"
              transform={`rotate(${i * 30})`}
              fill="#F1D477"
              stroke="#A98255"
              strokeWidth="0.55"
            />
          ))}
          <circle cx="0" cy="0" r="3.2" fill="#35261F" />
          <circle cx="-0.8" cy="-0.8" r="0.7" fill="#A98255" opacity="0.55" />
        </g>
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#A98255]/50" />
    </div>
  );
}

/**
 * Corner botanical flourish for stationery sheets.
 */
export function CornerSprig({ className = "" }: MotifProps) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 62C14 44 26 26 54 12"
        stroke="#89917A"
        strokeWidth="1.1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M19 42C12 37 11 29 15 25C19 29 21 35 19 42Z"
        fill="#89917A"
        fillOpacity="0.16"
        stroke="#89917A"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M32 28C33 20 39 15 44 16C42 22 37 26 32 28Z"
        fill="#89917A"
        fillOpacity="0.16"
        stroke="#89917A"
        strokeWidth="0.9"
        strokeOpacity="0.55"
      />
      <path
        d="M27 33C35 35 40 41 38 46C32 44 29 38 27 33Z"
        fill="#89917A"
        fillOpacity="0.14"
        stroke="#89917A"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <circle cx="55" cy="11.5" r="2.2" fill="#F1D477" fillOpacity="0.7" />
      <circle cx="48" cy="18" r="1.4" fill="#D8C19B" fillOpacity="0.8" />
    </svg>
  );
}

/**
 * Delicate tulip & sunflower duet illustration for the P.S. slip and closing wish.
 */
export function MiniTulipSunflower({ className = "" }: MotifProps) {
  return (
    <svg
      width="124"
      height="112"
      viewBox="0 0 124 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stems */}
      <path
        d="M52 100C48 76 44 58 40 38"
        stroke="#6D795E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M66 100C70 74 76 54 82 36"
        stroke="#6D795E"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Eucalyptus / tulip leaves */}
      <path
        d="M49 85C34 76 26 62 29 48C37 56 44 68 49 85Z"
        fill="#89917A"
        fillOpacity="0.32"
        stroke="#6D795E"
        strokeWidth="1.1"
      />
      <path
        d="M68 84C82 78 93 66 94 52C84 58 74 68 68 84Z"
        fill="#89917A"
        fillOpacity="0.28"
        stroke="#6D795E"
        strokeWidth="1.1"
      />

      {/* Tulip (left) */}
      <g transform="translate(39 27) rotate(-11)">
        <path
          d="M-11 2C-12 -11 -4 -19 0 -22C4 -19 12 -11 11 2C10 10 5 14 0 14C-5 14 -10 10 -11 2Z"
          fill="#FFF9EC"
          stroke="#A98255"
          strokeWidth="1.1"
        />
        <path
          d="M-5 -18C-8 -9 -7 6 0 13C7 6 8 -9 5 -18C2 -14 -2 -14 -5 -18Z"
          fill="#F1D477"
          fillOpacity="0.52"
          stroke="#A98255"
          strokeWidth="0.9"
        />
      </g>

      {/* Sunflower (right) */}
      <g transform="translate(83 31)">
        {Array.from({ length: 16 }).map((_, idx) => (
          <ellipse
            key={idx}
            cx="0"
            cy="-13"
            rx="3.2"
            ry="7.6"
            transform={`rotate(${idx * 22.5})`}
            fill={idx % 2 === 0 ? "#F1D477" : "#E5BE56"}
            stroke="#A98255"
            strokeWidth="0.65"
          />
        ))}
        <circle cx="0" cy="0" r="8.2" fill="#35261F" />
        <circle cx="0" cy="0" r="5.5" fill="#211711" />
        <circle cx="-2" cy="-2" r="1.2" fill="#A98255" opacity="0.6" />
        <circle cx="2.2" cy="-1.5" r="0.9" fill="#D8C19B" opacity="0.5" />
        <circle cx="0.5" cy="2.3" r="1" fill="#A98255" opacity="0.45" />
      </g>

      {/* Tiny ribbon tie at base */}
      <path
        d="M46 89C56 92 64 92 73 88"
        stroke="#D8C19B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M58 91C54 97 51 102 47 105M60 91C64 97 67 102 71 105"
        stroke="#A98255"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Tiny pressed-wax seal emblem with miniature tulip + sunflower linework.
 */
export function WaxSealMark({ className = "" }: MotifProps) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="28"
        cy="28"
        r="25"
        fill="#A98255"
        stroke="#825E37"
        strokeWidth="1.5"
      />
      <circle
        cx="28"
        cy="28"
        r="20.5"
        stroke="#F2E9D9"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="2 2"
      />
      <path
        d="M28 38V23"
        stroke="#FFF9EC"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M28 33C24 31.5 22 28.5 22.5 25.5C25 26 27 28.5 28 31.5"
        stroke="#FFF9EC"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M28 33C32 31.5 34 28.5 33.5 25.5C31 26 29 28.5 28 31.5"
        stroke="#FFF9EC"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M23.5 21C23.2 17 26 14 28 13.5C30 14 32.8 17 32.5 21C32.2 23.5 30.2 25 28 25C25.8 25 23.8 23.5 23.5 21Z"
        stroke="#FFF9EC"
        strokeWidth="1.25"
        fill="#FFF9EC"
        fillOpacity="0.16"
      />
    </svg>
  );
}
