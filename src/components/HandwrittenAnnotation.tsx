"use client";

import React from "react";

interface HandwrittenAnnotationProps {
  text: string;
  className?: string;
}

/**
 * Subtle fountain-pen marginal note placed delicately in paper margins.
 */
export function HandwrittenAnnotation({
  text,
  className = "",
}: HandwrittenAnnotationProps) {
  return (
    <span
      className={`inline-block font-hand text-lg tracking-wide text-[#713E43]/75 select-none sm:text-xl ${className}`}
    >
      {text}
    </span>
  );
}
