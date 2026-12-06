"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Disc3,
  ExternalLink,
  Minus,
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { RosePetal } from "./RoseDecorations";

const YOUTUBE_VIDEO_ID = "y1cBhJLNNXU";
const YOUTUBE_URL = "https://www.youtube.com/watch?v=y1cBhJLNNXU";
const YOUTUBE_ORIGIN = "https://www.youtube.com";
const SPOTIFY_URL = "https://open.spotify.com/album/3KmSMUwyrakryureTNI4U8";

/**
 * Miniature vintage vinyl music player featuring "Glue Song" by beabadoobee.
 * Strictly off by default; mounts and starts official YouTube embed only
 * after explicit user interaction. Includes official YouTube & Spotify links.
 */
export function VinylMusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendYouTubeCommand = (func: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      YOUTUBE_ORIGIN
    );
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        typeof event.origin !== "string" ||
        event.origin !== YOUTUBE_ORIGIN
      ) {
        return;
      }
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "infoDelivery" && data?.info?.playerState !== undefined) {
          // YouTube playerState: 1 = playing, 2 = paused, 0 = ended
          if (data.info.playerState === 1) {
            setIsPlaying(true);
          } else if (
            data.info.playerState === 2 ||
            data.info.playerState === 0
          ) {
            setIsPlaying(false);
          }
        }
      } catch {
        // ignore non-JSON messages
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const handleTogglePlay = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      setIsPlaying(true);
      return;
    }

    if (isPlaying) {
      sendYouTubeCommand("pauseVideo");
      setIsPlaying(false);
    } else {
      sendYouTubeCommand("playVideo");
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {
    if (!hasInteracted) return;
    if (isMuted) {
      sendYouTubeCommand("unMute");
      setIsMuted(false);
    } else {
      sendYouTubeCommand("mute");
      setIsMuted(true);
    }
  };

  return (
    <div className="no-print fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="vinyl-pill"
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsExpanded(true)}
            aria-label="Open A little song for you music player"
            className="group flex items-center gap-2.5 rounded-full border border-[#986B43]/55 bg-[#F6EBDD]/95 px-4 py-2.5 text-[#38251D] shadow-[0_12px_30px_rgba(33,23,17,0.22)] backdrop-blur-md transition-all hover:border-[#713E43] hover:bg-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B28A54]"
          >
            <Disc3
              className={`h-4 w-4 text-[#713E43] ${
                isPlaying ? "animate-vinyl-slow" : ""
              }`}
              aria-hidden="true"
            />
            <span className="font-hand text-lg leading-none sm:text-xl">
              A little song for you ♡
            </span>
          </motion.button>
        ) : (
          <motion.aside
            key="vinyl-card"
            aria-label="Music player: Glue Song by beabadoobee"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="relative w-[304px] overflow-hidden rounded-sm border border-[#986B43]/60 bg-[#F6EBDD] p-4 text-[#38251D] shadow-[0_20px_56px_rgba(33,23,17,0.32)] sm:w-[336px]"
          >
            <div
              aria-hidden="true"
              className="paper-grain pointer-events-none absolute inset-0 opacity-80"
            />
            <RosePetal
              tone="rose"
              className="pointer-events-none absolute -top-1 right-8 rotate-12 opacity-60"
            />

            {/* Header row */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#986B43]/25 pb-2.5">
              <div className="flex items-center gap-1.5">
                <Music2
                  className="h-3.5 w-3.5 text-[#713E43]"
                  aria-hidden="true"
                />
                <span className="font-hand text-lg leading-none text-[#713E43]">
                  A little song for you ♡
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  // Closing the card also stops playback so reopening never starts the song unexpectedly.
                  setIsPlaying(false);
                  setIsMuted(false);
                  setHasInteracted(false);
                  setIsExpanded(false);
                }}
                aria-label="Close music player and stop the song"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#38251D]/70 transition-colors hover:bg-[#E9D9BC] hover:text-[#211711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Vinyl + Song Metadata */}
            <div className="relative z-10 mt-3 flex items-center gap-3.5">
              {/* Illustrated Vinyl Record */}
              <div
                aria-hidden="true"
                className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#211711] shadow-md ${
                  isPlaying ? "animate-vinyl-slow" : ""
                }`}
              >
                <span className="absolute inset-1.5 rounded-full border border-[#F6EBDD]/15" />
                <span className="absolute inset-3 rounded-full border border-[#F6EBDD]/10" />
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A45D61] ring-1 ring-[#E5B94F]/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F6EBDD]" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-lg font-medium leading-tight text-[#211711]">
                  Glue Song
                </p>
                <p className="truncate text-xs tracking-wider text-[#986B43] uppercase">
                  beabadoobee
                </p>
                <p className="mt-1 font-hand text-sm leading-tight text-[#38251D]/80">
                  &ldquo;I thought this song belonged somewhere in your little archive.&rdquo;
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause Glue Song" : "Play Glue Song"}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-[#713E43] bg-[#713E43] px-4 text-xs font-medium tracking-wider text-[#FFF9EC] uppercase transition-colors hover:bg-[#38251D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                      <span>Play song</span>
                    </>
                  )}
                </button>

                {hasInteracted && (
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-label={isMuted ? "Unmute song" : "Mute song"}
                    aria-pressed={isMuted}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#986B43]/45 bg-[#FFF9EC] text-[#38251D] transition-colors hover:border-[#713E43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#986B43]"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2
                        className="h-3.5 w-3.5 text-[#713E43]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 text-[10px] tracking-wider uppercase">
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#713E43] underline decoration-[#986B43]/50 underline-offset-2 hover:text-[#211711]"
                >
                  <span>YT</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-[#986B43]/50">
                  ·
                </span>
                <a
                  href={SPOTIFY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#713E43] underline decoration-[#986B43]/50 underline-offset-2 hover:text-[#211711]"
                >
                  <span>Spotify</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Official YouTube Embed (only mounted after explicit user click) */}
            {hasInteracted && (
              <div className="relative z-10 mt-3 overflow-hidden rounded-xs border border-[#986B43]/35 bg-[#211711]">
                <iframe
                  ref={iframeRef}
                  src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&enablejsapi=1&origin=${encodeURIComponent(typeof window !== "undefined" ? window.location.origin : "")}&rel=0&playsinline=1`}
                  title="Glue Song by beabadoobee — Official YouTube Player"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-[154px] w-full"
                />
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
