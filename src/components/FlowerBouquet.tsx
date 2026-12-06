"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BOUQUET_COPY,
  BOUQUET_HOTSPOTS,
  FlowerKind,
} from "@/data/flowers";
import { FlowerMessage } from "./FlowerMessage";

export function FlowerBouquet() {
  const [selectedKind, setSelectedKind] = useState<FlowerKind | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelectHotspot = (id: string, kind: FlowerKind) => {
    if (selectedId === id) {
      setSelectedId(null);
      setSelectedKind(null);
    } else {
      setSelectedId(id);
      setSelectedKind(kind);
    }
  };

  return (
    <section
      id="bouquet-section"
      aria-labelledby="bouquet-heading"
      className="relative w-full bg-[#E8DDC9]/45 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#89917A]">
            Folio II · Botanical Keepsake
          </p>
          <h2
            id="bouquet-heading"
            className="mt-3 font-display text-3xl font-normal text-[#211711] sm:text-5xl"
          >
            {BOUQUET_COPY.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-[#35261F]/80 sm:text-xl">
            {BOUQUET_COPY.subtitle}
          </p>
        </motion.div>

        {/* Bouquet Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-[480px]"
        >
          {/* Soft ivory paper mat beneath the bouquet */}
          <div className="relative overflow-hidden rounded-sm border border-[#D8C19B]/75 bg-[#F2E9D9] p-4 shadow-[0_24px_64px_rgba(33,23,17,0.1)] sm:p-6">
            <div className="relative aspect-[896/1200] w-full overflow-hidden rounded-sm bg-[#F2E9D9]">
              <Image
                src="/flowers/bouquet-illustration.jpg"
                alt="A wrapped bouquet of cream, butter-yellow, and soft peach tulips paired with golden sunflowers, sage eucalyptus leaves, and a satin ribbon"
                width={896}
                height={1200}
                priority
                className="h-full w-full object-contain mix-blend-multiply select-none"
              />

              {/* Subtle handwritten gift tag overlay aligned with the ribbon tag */}
              <motion.div
                initial={{ opacity: 0, rotate: -6, y: 6 }}
                whileInView={{ opacity: 1, rotate: -3, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="pointer-events-none absolute bottom-[12%] right-[14%] rounded-xs border border-[#D8C19B] bg-[#FFF9EC]/95 px-3.5 py-2 shadow-sm sm:px-4 sm:py-2.5"
              >
                <p className="font-hand text-lg leading-none text-[#211711] sm:text-xl">
                  {BOUQUET_COPY.giftTag}
                </p>
              </motion.div>

              {/* Interactive Tulip & Sunflower Touch Targets */}
              {BOUQUET_HOTSPOTS.map((spot, index) => {
                const isActive = selectedId === spot.id;
                const isSunflower = spot.kind === "sunflower";
                return (
                  <motion.button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectHotspot(spot.id, spot.kind)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.25 + index * 0.06 }}
                    aria-label={spot.label}
                    aria-pressed={isActive}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#211711]"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "scale-125 border-[#211711] bg-[#FFF9EC] shadow-md"
                          : "border-[#FFF9EC]/90 bg-[#211711]/20 backdrop-blur-[1px] group-hover:scale-125 group-hover:bg-[#FFF9EC]/85"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSunflower
                            ? "bg-[#F1D477]"
                            : "bg-[#FFF9EC] group-hover:bg-[#A98255]"
                        } ${isActive ? "!bg-[#A98255]" : ""}`}
                      />
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Caption & quick flower selector pills */}
          <div className="mt-7 text-center">
            <p className="mx-auto max-w-md font-serif text-base leading-relaxed text-[#35261F]/90 sm:text-lg">
              {BOUQUET_COPY.caption}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  setSelectedKind((prev) => (prev === "tulip" ? null : "tulip"));
                }}
                aria-pressed={selectedKind === "tulip"}
                className={`rounded-full border px-4 py-1.5 text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255] ${
                  selectedKind === "tulip"
                    ? "border-[#211711] bg-[#211711] text-[#FFF9EC]"
                    : "border-[#A98255]/50 bg-[#FFF9EC]/80 text-[#35261F] hover:border-[#A98255]"
                }`}
              >
                Tulips note
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  setSelectedKind((prev) =>
                    prev === "sunflower" ? null : "sunflower"
                  );
                }}
                aria-pressed={selectedKind === "sunflower"}
                className={`rounded-full border px-4 py-1.5 text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255] ${
                  selectedKind === "sunflower"
                    ? "border-[#211711] bg-[#211711] text-[#FFF9EC]"
                    : "border-[#A98255]/50 bg-[#FFF9EC]/80 text-[#35261F] hover:border-[#A98255]"
                }`}
              >
                Sunflower note
              </button>
            </div>
          </div>

          <div className="mt-5">
            <FlowerMessage
              activeFlower={selectedKind}
              onClose={() => {
                setSelectedKind(null);
                setSelectedId(null);
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
