export type FlowerKind = "tulip" | "sunflower" | "rose";

export interface FlowerHotspot {
  id: string;
  kind: FlowerKind;
  label: string;
  /** Percentage coordinates relative to the 3:4 bouquet artwork frame */
  xPercent: number;
  yPercent: number;
  message: string;
}

export const BOUQUET_COPY = {
  heading: "A little bouquet, just for you",
  subtitle: "I remembered your favourite flowers.",
  giftTag: "For my Bhambya ♡",
  caption:
    "Some flowers are too lovely to leave inside a photograph, so I made a little bouquet for you here.",
  hint: "Tap a tulip or a sunflower to read its small note",
} as const;

export const FLOWER_MESSAGES: Record<FlowerKind, { title: string; note: string }> = {
  tulip: {
    title: "For the tulips",
    note: "For the little joys, the gentle moments, and all the beautiful things still waiting for you.",
  },
  sunflower: {
    title: "For the sunflowers",
    note: "For your smile, your warmth, and all the light you bring into an ordinary afternoon.",
  },
  rose: {
    title: "A quiet rose",
    note: "For all the soft little moments that deserve to stay.",
  },
};

export const BOUQUET_HOTSPOTS: FlowerHotspot[] = [
  {
    id: "tulip-cream-top",
    kind: "tulip",
    label: "Cream tulip at the top",
    xPercent: 33,
    yPercent: 23,
    message: FLOWER_MESSAGES.tulip.note,
  },
  {
    id: "tulip-butter",
    kind: "tulip",
    label: "Butter-yellow tulip",
    xPercent: 45,
    yPercent: 28,
    message: FLOWER_MESSAGES.tulip.note,
  },
  {
    id: "tulip-cream-left",
    kind: "tulip",
    label: "Cream tulip on the left",
    xPercent: 29,
    yPercent: 34,
    message: FLOWER_MESSAGES.tulip.note,
  },
  {
    id: "sunflower-right",
    kind: "sunflower",
    label: "Golden sunflower on the right",
    xPercent: 66,
    yPercent: 31,
    message: FLOWER_MESSAGES.sunflower.note,
  },
  {
    id: "tulip-peach-center",
    kind: "tulip",
    label: "Soft peach tulip",
    xPercent: 52,
    yPercent: 36,
    message: FLOWER_MESSAGES.tulip.note,
  },
  {
    id: "tulip-peach-lower",
    kind: "tulip",
    label: "Peach tulip by the sunflower",
    xPercent: 61,
    yPercent: 43,
    message: FLOWER_MESSAGES.tulip.note,
  },
  {
    id: "sunflower-center",
    kind: "sunflower",
    label: "Golden sunflower in the heart of the bouquet",
    xPercent: 43,
    yPercent: 48,
    message: FLOWER_MESSAGES.sunflower.note,
  },
];
