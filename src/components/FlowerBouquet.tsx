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
import { CornerSprig } from "./BotanicalMotifs";
import { RoseCornerIllustration, RosePetal } from "./RoseDecorations";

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
      className="relative w-full bg-[#E9D9BC]/55 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-75"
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
          <p className="mt-3 font-serif text-lg italic text-[#38251D]/85 sm:text-xl">
            {BOUQUET_COPY.subtitle}
          </p>
        </motion.div>

        {/* Boutique Bouquet Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-[490px]"
        >
          <div className="relative overflow-hidden rounded-sm border border-[#986B43]/40 bg-[#F6EBDD] p-4 shadow-[0_26px_70px_rgba(33,23,17,0.13)] sm:p-6">
            {/* Botanical corner framing */}
            <CornerSprig className="pointer-events-none absolute top-1 left-1 h-16 w-16 opacity-60" />
            <RoseCornerIllustration className="pointer-events-none absolute -bottom-2 -left-2 h-20 w-20 opacity-65" />
            <RosePetal
              tone="rose"
              className="pointer-events-none absolute top-4 right-5 rotate-12 opacity-65"
            />
            <RosePetal
              tone="cream"
              className="pointer-events-none absolute bottom-6 right-5 -rotate-12 opacity-75"
            />

            {/* Soft cream paper mat */}
            <div className="relative aspect-[896/1200] w-full overflow-hidden rounded-sm border border-[#B28A54]/25 bg-[#F2E9D9]">
              <Image
                src="/flowers/bouquet-illustration.jpg"
                alt="A wrapped bouquet of cream, butter-yellow, and soft peach tulips paired with golden sunflowers, sage eucalyptus leaves, and a satin ribbon"
                width={896}
                height={1200}
                priority
                className="h-full w-full object-contain mix-blend-multiply select-none"
              />

              {/* Satin ribbon eyelet + handwritten boutique gift tag */}
              <motion.div
                initial={{ opacity: 0, rotate: -6, y: 6 }}
                whileInView={{ opacity: 1, rotate: -3, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="pointer-events-none absolute bottom-[12%] right-[12%] rounded-xs border border-[#986B43]/45 bg-[#FFF9EC]/95 px-3.5 py-2 shadow-[0_6px_16px_rgba(33,23,17,0.12)] sm:px-4 sm:py-2.5"
              >
                <span
                  aria-hidden="true"
                  className="mx-auto mb-1 block h-1.5 w-1.5 rounded-full border border-[#986B43]/70 bg-[#E9D9BC]"
                />
                <p className="font-hand text-lg leading-none text-[#38251D] sm:text-xl">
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
                    aria-controls="flower-note"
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
                          ? "scale-125 border-[#38251D] bg-[#FFF9EC] shadow-md"
                          : "border-[#FFF9EC]/90 bg-[#211711]/20 backdrop-blur-[1px] group-hover:scale-125 group-hover:bg-[#FFF9EC]/85"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isSunflower
                            ? "bg-[#E5B94F]"
                            : "bg-[#FFF9EC] group-hover:bg-[#986B43]"
                        } ${isActive ? "!bg-[#986B43]" : ""}`}
                      />
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Caption & quick flower selector pills */}
          <div className="mt-7 text-center">
            <p className="mx-auto max-w-md font-serif text-base leading-relaxed text-[#38251D]/90 sm:text-lg">
              {BOUQUET_COPY.caption}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  setSelectedKind((prev) => (prev === "tulip" ? null : "tulip"));
                }}
                aria-controls="flower-note"
                aria-pressed={selectedKind === "tulip"}
                className={`rounded-full border px-4 py-1.5 text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43] ${
                  selectedKind === "tulip"
                    ? "border-[#38251D] bg-[#38251D] text-[#FFF9EC]"
                    : "border-[#986B43]/55 bg-[#FFF9EC]/85 text-[#38251D] hover:border-[#986B43]"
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
                aria-controls="flower-note"
                aria-pressed={selectedKind === "sunflower"}
                className={`rounded-full border px-4 py-1.5 text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43] ${
                  selectedKind === "sunflower"
                    ? "border-[#38251D] bg-[#38251D] text-[#FFF9EC]"
                    : "border-[#986B43]/55 bg-[#FFF9EC]/85 text-[#38251D] hover:border-[#986B43]"
                }`}
              >
                Sunflower note
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(null);
                  setSelectedKind((prev) => (prev === "rose" ? null : "rose"));
                }}
                aria-controls="flower-note"
                aria-pressed={selectedKind === "rose"}
                className={`rounded-full border px-4 py-1.5 text-xs tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#713E43] ${
                  selectedKind === "rose"
                    ? "border-[#713E43] bg-[#713E43] text-[#FFF9EC]"
                    : "border-[#A45D61]/55 bg-[#FFF9EC]/85 text-[#713E43] hover:border-[#713E43]"
                }`}
              >
                Rose detail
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
