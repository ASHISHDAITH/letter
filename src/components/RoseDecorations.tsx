"use client";

import React from "react";

interface RoseProps {
  className?: string;
}

/**
 * Botanical ink-and-watercolour rose corner illustration in muted burgundy,
 * dusty rose, cream, and sage green.
 */
export function RoseCornerIllustration({ className = "" }: RoseProps) {
  return (
    <svg
      width="98"
      height="98"
      viewBox="0 0 98 98"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Curved stem & subtle thorns */}
      <path
        d="M14 86C24 66 36 48 56 30"
        stroke="#6D795E"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M27 63L22 61M40 46L39 41"
        stroke="#6D795E"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Sage botanical leaves */}
      <path
        d="M29 61C18 56 13 46 16 39C24 42 29 50 29 61Z"
        fill="#89917A"
        fillOpacity="0.28"
        stroke="#6D795E"
        strokeWidth="1"
      />
      <path
        d="M39 51C50 53 58 60 58 68C48 66 42 59 39 51Z"
        fill="#89917A"
        fillOpacity="0.24"
        stroke="#6D795E"
        strokeWidth="1"
      />
      <path
        d="M46 39C44 29 48 21 55 18C57 26 53 34 46 39Z"
        fill="#89917A"
        fillOpacity="0.22"
        stroke="#6D795E"
        strokeWidth="0.95"
      />

      {/* Dusty rose & burgundy bloom */}
      <g transform="translate(61 28)">
        {/* Outer petals */}
        <path
          d="M-16 2C-18 -10 -7 -18 2 -16C12 -18 20 -8 17 4C15 14 5 18 -4 16C-12 15 -15 9 -16 2Z"
          fill="#A45D61"
          fillOpacity="0.45"
          stroke="#713E43"
          strokeWidth="1.05"
        />
        <path
          d="M-12 -3C-10 -12 2 -15 10 -9C15 -3 13 9 4 12C-5 14 -13 6 -12 -3Z"
          fill="#A45D61"
          fillOpacity="0.65"
          stroke="#713E43"
          strokeWidth="0.95"
        />
        {/* Inner spiral petals */}
        <path
          d="M-7 0C-6 -7 3 -9 7 -4C10 1 6 7 0 7C-5 7 -8 3 -7 0Z"
          fill="#713E43"
          fillOpacity="0.68"
          stroke="#38251D"
          strokeWidth="0.75"
        />
        <path
          d="M-3 -1C-1 -4 4 -3 3 1C2 4 -3 3 -3 -1Z"
          fill="#F6EBDD"
          fillOpacity="0.5"
        />
      </g>

      {/* Small unopened rosebud */}
      <path
        d="M72 48C78 44 84 37 86 30"
        stroke="#6D795E"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M84 26C87 23 91 25 90 29C89 33 84 34 82 31C81 29 82 27 84 26Z"
        fill="#A45D61"
        fillOpacity="0.7"
        stroke="#713E43"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Small dried rose sprig placed delicately beside Ash's signature.
 */
export function DriedRoseSprig({ className = "" }: RoseProps) {
  return (
    <svg
      width="84"
      height="48"
      viewBox="0 0 84 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 38C28 32 48 25 66 16"
        stroke="#7A6B57"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M27 32C24 25 26 19 31 17C32 23 30 28 27 32Z"
        fill="#89917A"
        fillOpacity="0.32"
        stroke="#6D795E"
        strokeWidth="0.9"
      />
      <path
        d="M42 27C47 31 53 32 57 29C53 25 47 24 42 27Z"
        fill="#89917A"
        fillOpacity="0.28"
        stroke="#6D795E"
        strokeWidth="0.9"
      />
      <g transform="translate(68 15) rotate(22)">
        <ellipse
          cx="0"
          cy="0"
          rx="8"
          ry="6.5"
          fill="#713E43"
          fillOpacity="0.65"
          stroke="#38251D"
          strokeWidth="0.85"
        />
        <path
          d="M-5 -1C-3 -5 3 -5 5 -1C4 3 -2 4 -5 -1Z"
          fill="#A45D61"
          fillOpacity="0.78"
        />
        <circle cx="0" cy="-0.5" r="1.5" fill="#F6EBDD" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/**
 * Single soft pressed rose petal accent.
 */
export function RosePetal({
  className = "",
  tone = "rose",
}: RoseProps & { tone?: "rose" | "burgundy" | "cream" }) {
  const fillMap = {
    rose: "#A45D61",
    burgundy: "#713E43",
    cream: "#E8C6BA",
  };
  return (
    <svg
      width="24"
      height="20"
      viewBox="0 0 24 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 13C2 7 9 2 16 3C21 4 23 9 19 14C15 19 5 18 3 13Z"
        fill={fillMap[tone]}
        fillOpacity="0.48"
        stroke="#713E43"
        strokeOpacity="0.4"
        strokeWidth="0.8"
      />
      <path
        d="M6 12C10 10 14 8 17 6"
        stroke="#F6EBDD"
        strokeOpacity="0.35"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Delicate botanical rose border used near the tucked P.S. note.
 */
export function RoseBotanicalBorder({ className = "" }: RoseProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#713E43]/40" />
      <svg
        width="56"
        height="22"
        viewBox="0 0 56 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 12C15 10 21 10 28 11C35 10 41 10 50 12"
          stroke="#89917A"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M17 11C14 7 10 7 9 10C12 12 15 12 17 11Z"
          fill="#89917A"
          fillOpacity="0.28"
        />
        <path
          d="M39 11C42 7 46 7 47 10C44 12 41 12 39 11Z"
          fill="#89917A"
          fillOpacity="0.28"
        />
        <circle
          cx="28"
          cy="11"
          r="5"
          fill="#A45D61"
          fillOpacity="0.65"
          stroke="#713E43"
          strokeWidth="0.9"
        />
        <circle cx="28" cy="11" r="2.2" fill="#713E43" fillOpacity="0.85" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#713E43]/40" />
    </div>
  );
}

/**
 * Rose-inspired antique wax seal for the envelope opening.
 */
export function RoseWaxSeal({ className = "" }: RoseProps) {
  return (
    <svg
      width="68"
      height="68"
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Organic uneven wax outer perimeter */}
      <path
        d="M34 5C42 4.5 50 7.5 56 14C61.5 20 63.5 28 62.5 36C61.5 44 57 53 49.5 58C42 63 32 63.5 23.5 60C15 56.5 8 49 6.5 39.5C5 30 7.5 19.5 14.5 12.5C20.5 6.5 27 5.4 34 5Z"
        fill="#713E43"
        stroke="#4D2529"
        strokeWidth="1.4"
      />
      {/* Pressed inner wax rim */}
      <circle
        cx="34"
        cy="34"
        r="21.5"
        fill="#83464C"
        stroke="#B28A54"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <circle
        cx="34"
        cy="34"
        r="18"
        stroke="#F6EBDD"
        strokeOpacity="0.32"
        strokeWidth="0.8"
        strokeDasharray="2 2.2"
      />
      {/* Embossed botanical rose stem & bloom */}
      <path
        d="M34 46V31"
        stroke="#F6EBDD"
        strokeOpacity="0.85"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M34 41C29.5 39.5 27.5 36.5 28.2 33.5C31 34 33 36.5 34 39.5"
        stroke="#F6EBDD"
        strokeOpacity="0.82"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M34 41C38.5 39.5 40.5 36.5 39.8 33.5C37 34 35 36.5 34 39.5"
        stroke="#F6EBDD"
        strokeOpacity="0.82"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Embossed rose petals */}
      <circle
        cx="34"
        cy="25.5"
        r="6.2"
        fill="#A45D61"
        fillOpacity="0.5"
        stroke="#F6EBDD"
        strokeOpacity="0.88"
        strokeWidth="1.1"
      />
      <path
        d="M30.5 25.5C31 22.8 35.5 22 36.8 24.8C37.8 27.2 34.5 29.2 32.2 28C30.8 27.2 30.3 26.2 30.5 25.5Z"
        stroke="#F6EBDD"
        strokeOpacity="0.9"
        strokeWidth="1"
      />
    </svg>
  );
}
