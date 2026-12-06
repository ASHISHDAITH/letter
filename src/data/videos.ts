export interface MemoryVideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  durationLabel: string;
  width: number;
  height: number;
  orientation: "landscape" | "portrait";
  hasAudio: boolean;
}

export const VIDEOS_COPY = {
  heading: "A few seconds I wish I could keep forever",
  subtitle:
    "Photographs remember how a moment looked. Videos let us visit it again.",
} as const;

export const MEMORY_VIDEOS: MemoryVideoItem[] = [
  {
    id: "evening-montage",
    src: "/videos/memories/evening-montage.mp4",
    poster: "/videos/memories/posters/evening-montage.jpg",
    title: "Reel I · Eighteen seconds in motion",
    durationLabel: "0:18",
    width: 1920,
    height: 1080,
    orientation: "landscape",
    hasAudio: true,
  },
  {
    id: "quiet-moment",
    src: "/videos/memories/quiet-moment.mp4",
    poster: "/videos/memories/posters/quiet-moment.jpg",
    title: "Reel II · Quiet frame",
    durationLabel: "0:06",
    width: 478,
    height: 850,
    orientation: "portrait",
    hasAudio: true,
  },
  {
    id: "walk-with-jhumkas",
    src: "/videos/memories/walk-with-jhumkas.mp4",
    poster: "/videos/memories/posters/walk-with-jhumkas.jpg",
    title: "Reel III · In passing",
    durationLabel: "0:08",
    width: 480,
    height: 854,
    orientation: "portrait",
    hasAudio: true,
  },
  {
    id: "warm-evening-clip",
    src: "/videos/memories/warm-evening-clip.mp4",
    poster: "/videos/memories/posters/warm-evening-clip.jpg",
    title: "Reel IV · Warm dusk",
    durationLabel: "0:03",
    width: 544,
    height: 960,
    orientation: "portrait",
    hasAudio: false,
  },
  {
    id: "blue-liner-reel",
    src: "/videos/memories/blue-liner-reel.mp4",
    poster: "/videos/memories/posters/blue-liner-reel.jpg",
    title: "Reel V · Soft reel",
    durationLabel: "0:07",
    width: 478,
    height: 850,
    orientation: "portrait",
    hasAudio: true,
  },
  {
    id: "playful-ride",
    src: "/videos/memories/playful-ride.mp4",
    poster: "/videos/memories/posters/playful-ride.jpg",
    title: "Reel VI · Moving window",
    durationLabel: "0:05",
    width: 480,
    height: 848,
    orientation: "portrait",
    hasAudio: false,
  },
  {
    id: "night-street-smile",
    src: "/videos/memories/night-street-smile.mp4",
    poster: "/videos/memories/posters/night-street-smile.jpg",
    title: "Reel VII · Night street",
    durationLabel: "0:02",
    width: 360,
    height: 642,
    orientation: "portrait",
    hasAudio: false,
  },
];
