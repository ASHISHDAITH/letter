"use client";

import React from "react";

type BouquetKind = "tulips" | "sunflowers" | "roses";

function TulipHead({ x, y, fill, scale = 1 }: { x: number; y: number; fill: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 18 C-2 38 -3 62 -2 89" fill="none" stroke="#71836A" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M-2 70 C-27 57 -37 67 -30 83 C-17 86 -7 79 -2 70Z" fill="#899A7B" stroke="#6E816A" strokeWidth="1.4" />
      <path d="M0 18 C-21 7 -22 -15 -10 -31 C-5 -37 -2 -35 0 -29 C2 -36 7 -37 12 -30 C24 -12 20 9 0 18Z" fill={fill} stroke="#A66E68" strokeOpacity=".62" strokeWidth="1.5" />
      <path d="M-10 -30 C-5 -16 -7 2 0 18 C7 1 7 -16 12 -30" fill="none" stroke="#FFF8EF" strokeOpacity=".65" strokeWidth="2" />
      <path d="M-18 -9 C-12 1 -8 8 0 18" fill="none" stroke="#B97873" strokeOpacity=".36" strokeWidth="1.3" />
    </g>
  );
}

function SunflowerHead({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {Array.from({ length: 18 }).map((_, i) => (
        <ellipse key={i} cx="0" cy="-27" rx="7.2" ry="18" transform={`rotate(${i * 20})`} fill={i % 2 ? "#E8B84A" : "#F2CF70"} stroke="#B98738" strokeWidth="1" />
      ))}
      <circle r="23" fill="#68462D" />
      <circle r="18" fill="#855A36" />
      {Array.from({ length: 24 }).map((_, i) => (
        <circle key={i} cx={Math.cos(i * 2.4) * 12} cy={Math.sin(i * 2.4) * 12} r="1.6" fill="#C09155" opacity=".8" />
      ))}
      <circle r="5" fill="#4B3328" opacity=".75" />
    </g>
  );
}

function RoseHead({ x, y, scale = 1, fill = "#A44F55" }: { x: number; y: number; scale?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -28 C18 -32 30 -14 24 1 C33 17 15 31 -1 27 C-19 35 -34 16 -24 0 C-30 -17 -13 -32 0 -28Z" fill={fill} stroke="#7C4147" strokeWidth="1.5" />
      <path d="M-1 -22 C12 -24 20 -11 13 -1 C24 8 11 22 -1 17 C-11 25 -24 12 -14 1 C-20 -10 -12 -22 -1 -22Z" fill="#D18A87" stroke="#8B4B50" strokeWidth="1.2" />
      <path d="M0 -13 C10 -11 11 -1 4 3 C11 11 0 15 -5 8 C-13 6 -10 -6 -3 -7Z" fill="#F0C6B7" stroke="#A45D61" strokeWidth="1.1" />
      <path d="M-14 -17 C-5 -24 7 -25 15 -15" fill="none" stroke="#F4D7C9" strokeOpacity=".75" strokeWidth="2" />
    </g>
  );
}

function BouquetIllustration({ kind }: { kind: BouquetKind }) {
  const label = kind === "tulips"
    ? "A wrapped bouquet of blush, cream, and peach tulips"
    : kind === "sunflowers"
      ? "A wrapped bouquet of golden sunflowers, white filler flowers, and sage leaves"
      : "A wrapped bouquet of dusty burgundy and blush roses";
  return (
    <svg className="bouquet-folio__art" viewBox="0 0 420 360" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`wrap-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={kind === "roses" ? "#E6CFC0" : "#FFF4E3"} />
          <stop offset=".55" stopColor={kind === "sunflowers" ? "#E9D5AE" : "#E9D7BF"} />
          <stop offset="1" stopColor="#C9AD8A" />
        </linearGradient>
        <linearGradient id={`ribbon-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={kind === "roses" ? "#A34E57" : "#E6C99D"} />
          <stop offset="1" stopColor={kind === "roses" ? "#66333D" : "#B18C5E"} />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#77876C" strokeLinecap="round" strokeWidth="3">
        <path d="M205 315 C194 250 166 180 112 105" />
        <path d="M205 315 C204 245 203 170 204 91" />
        <path d="M207 315 C218 245 255 174 300 108" />
        <path d="M206 315 C188 244 132 199 75 167" />
        <path d="M208 315 C229 244 288 218 343 177" />
        <path d="M205 315 C206 245 235 196 247 142" />
      </g>
      <g fill="#899A7B" stroke="#6E816A" strokeWidth="1.1">
        <path d="M158 228 C111 177 91 188 95 208 C109 230 137 238 158 228Z" />
        <path d="M229 235 C257 186 286 183 290 202 C281 226 253 239 229 235Z" />
        <path d="M178 195 C139 145 111 148 117 168 C132 190 154 199 178 195Z" />
        <path d="M226 184 C244 138 268 124 279 141 C271 166 250 182 226 184Z" />
        <path d="M190 260 C148 226 119 235 129 253 C150 271 172 270 190 260Z" />
        <path d="M226 266 C264 228 291 235 283 254 C264 273 244 276 226 266Z" />
        <path d="M186 158 C155 119 137 123 143 140 C155 158 170 164 186 158Z" />
        <path d="M222 154 C242 116 261 108 267 125 C258 146 242 154 222 154Z" />
      </g>
      {kind === "tulips" && (
        <g>
          <TulipHead x={112} y={112} fill="#D98E92" scale={1.05} />
          <TulipHead x={171} y={78} fill="#F2DCCB" scale={1.18} />
          <TulipHead x={229} y={103} fill="#E9AE92" scale={1.13} />
          <TulipHead x={286} y={124} fill="#D78488" scale={.95} />
          <TulipHead x={184} y={149} fill="#EFC8B6" scale={.9} />
          <TulipHead x={65} y={157} fill="#F3E4D0" scale={.85} />
        </g>
      )}
      {kind === "sunflowers" && (
        <g>
          <path d="M85 122 C70 91 77 71 91 82 C98 99 94 113 85 122Z" fill="#899A7B" />
          <path d="M293 151 C309 111 332 108 332 128 C325 146 308 155 293 151Z" fill="#899A7B" />
          <SunflowerHead x={126} y={108} scale={.93} />
          <SunflowerHead x={214} y={79} scale={1.12} />
          <SunflowerHead x={292} y={125} scale={.88} />
          <g fill="#FFF8E9" stroke="#CBB58E" strokeWidth="1">
            {[ [170,134],[253,165],[91,174],[326,183],[174,72] ].map(([x,y],i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                {Array.from({length:8}).map((_,j)=><ellipse key={j} cx="0" cy="-7" rx="3.3" ry="7" transform={`rotate(${j*45})`} />)}
                <circle r="3.5" fill="#C99E55" stroke="none" />
              </g>
            ))}
          </g>
        </g>
      )}
      {kind === "roses" && (
        <g>
          <RoseHead x={125} y={115} scale={.98} fill="#6F3540" />
          <RoseHead x={206} y={80} scale={1.15} fill="#A34D55" />
          <RoseHead x={286} y={125} scale={.94} fill="#D49A95" />
          <RoseHead x={190} y={151} scale={.77} fill="#C77D7C" />
          <g fill="#F6EBDD" stroke="#CDAE99" strokeWidth="1">
            {[ [91,165],[246,162],[322,174],[155,67] ].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}><circle r="4" /><circle cx="8" cy="-4" r="3" /><circle cx="-7" cy="-5" r="3" /></g>)}
          </g>
        </g>
      )}
      <g>
        <path d="M82 190 L337 190 L272 331 L147 331Z" fill={`url(#wrap-${kind})`} stroke="#B89B79" strokeWidth="1.6" />
        <path d="M82 190 L210 235 L147 331Z" fill="#FFF7EA" fillOpacity=".58" />
        <path d="M337 190 L210 235 L272 331Z" fill="#C3A47E" fillOpacity=".34" />
        <path d="M82 190 L147 331 M337 190 L272 331" stroke="#A98965" strokeOpacity=".6" strokeWidth="1.2" fill="none" />
        <path d="M210 246 C175 218 153 239 175 257 C187 265 201 254 210 246 C225 218 251 229 243 249 C236 266 218 256 210 246Z" fill={`url(#ribbon-${kind})`} stroke="#9B7955" strokeWidth="1.4" />
        <path d="M205 250 C178 275 164 288 161 312 C184 305 202 282 210 254Z" fill={`url(#ribbon-${kind})`} stroke="#9B7955" strokeWidth="1.2" />
        <path d="M215 250 C240 268 257 286 259 310 C237 303 219 281 210 254Z" fill={`url(#ribbon-${kind})`} stroke="#9B7955" strokeWidth="1.2" />
        <path d="M205 244 C208 238 216 238 219 245 C224 253 212 260 207 254 C202 251 201 248 205 244Z" fill="#F0D7AD" stroke="#9B7955" strokeWidth="1.2" />
      </g>
      <path d="M205 313 L205 346 M198 313 L192 341 M213 313 L220 341" stroke="#71836A" strokeWidth="3.1" strokeLinecap="round" />
      <path d="M294 250 L341 257 L337 291 L289 284Z" fill="#FFF4E2" stroke="#B89B79" strokeWidth="1.2" />
      <path d="M298 259 L333 264" stroke="#CDB38E" strokeWidth="1" />
      <text x="315" y="279" fontSize="11" fill="#8A5B4F" textAnchor="middle" fontFamily="Georgia,serif">♡</text>
    </svg>
  );
}

const bouquets = [
  {
    kind: "tulips" as const,
    number: "001",
    title: "Tulips",
    observation: "For gentle beginnings and all the little things that deserve to bloom.",
    tag: "for my Bhambya",
  },
  {
    kind: "sunflowers" as const,
    number: "002",
    title: "Sunflowers",
    observation: "For warm afternoons, unexpected smiles, and a little sunshine.",
    tag: "a little sunshine",
  },
  {
    kind: "roses" as const,
    number: "003",
    title: "Roses",
    observation: "For the soft moments I hope we always remember.",
    tag: "always, softly",
  },
];

export function BouquetFolio() {
  return (
    <section
      id="garden-interlude"
      aria-labelledby="bouquet-folio-heading"
      className="bouquet-folio relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20"
    >
      <div aria-hidden="true" className="paper-grain pointer-events-none absolute inset-0 opacity-65" />
      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#89917A]">Folio III · Three little bouquets</p>
          <h2 id="bouquet-folio-heading" className="mt-3 font-display text-3xl text-[#211711] sm:text-4xl">Three Little Bouquets</h2>
          <p className="mx-auto mt-3 max-w-xl font-serif text-base italic text-[#38251D]/80 sm:text-lg">Three small arrangements, each carrying a thought for you.</p>
        </header>

        <div className="bouquet-folio__grid mt-11">
          {bouquets.map((bouquet) => (
            <article key={bouquet.kind} className={`bouquet-folio__card bouquet-folio__card--${bouquet.kind}`}>
              <div className="bouquet-folio__card-top">
                <span className="bouquet-folio__number">{bouquet.number}</span>
                <span className="bouquet-folio__label">A little keepsake</span>
              </div>
              <BouquetIllustration kind={bouquet.kind} />
              <div className="bouquet-folio__copy">
                <h3 className="font-hand text-2xl text-[#713E43] sm:text-3xl">{bouquet.title}</h3>
                <p className="mt-2 font-serif text-sm italic leading-relaxed text-[#4E3A30]/85 sm:text-base">{bouquet.observation}</p>
              </div>
              <p className="bouquet-folio__tag font-hand">{bouquet.tag} ♡</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <p className="heirloom-margin-note text-center text-xl sm:text-2xl">wrapped with care, kept with love ♡</p>
        </div>
      </div>
    </section>
  );
}
