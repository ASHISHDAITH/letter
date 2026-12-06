"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Film, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { MEMORY_VIDEOS, MemoryVideoItem, VIDEOS_COPY } from "@/data/videos";

interface ReelCardProps {
  video: MemoryVideoItem;
  featured?: boolean;
}

function ReelCard({ video, featured = false }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el || hasError) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el || !video.hasAudio) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-sm border border-[#A98255]/35 bg-[#211711] text-[#F2E9D9] shadow-[0_20px_50px_rgba(33,23,17,0.22)] ${
        featured ? "p-3 sm:p-5" : "p-2.5 sm:p-3"
      }`}
    >
      {/* Film Sprocket Accent Top */}
      <div
        aria-hidden="true"
        className="mb-2.5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#D8C19B]/75"
      >
        <span className="inline-flex items-center gap-1.5">
          <Film className="h-3 w-3 text-[#A98255]" />
          <span>{video.title}</span>
        </span>
        <span>{video.durationLabel}</span>
      </div>

      {/* Video Viewport */}
      <div
        className="relative w-full overflow-hidden rounded-[2px] bg-[#160F0B]"
        style={{
          aspectRatio: `${video.width} / ${video.height}`,
        }}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="font-serif text-base italic text-[#D8C19B]">
              This clip couldn&apos;t load right now.
            </p>
            <p className="mt-1 text-xs text-[#F2E9D9]/65">
              Its still frame remains kept in the archive.
            </p>
          </div>
        ) : (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            muted={isMuted}
            playsInline
            loop
            preload="metadata"
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            onError={() => setHasError(true)}
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
          />
        )}

        {/* Controls Overlay */}
        {!hasError && (
          <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#211711]/75 via-transparent to-transparent p-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                isPlaying ? `Pause ${video.title}` : `Play ${video.title}`
              }
              className="pointer-events-auto inline-flex h-11 min-w-[44px] items-center gap-2 rounded-full border border-[#FFF9EC]/40 bg-[#211711]/80 px-4 text-xs tracking-wider text-[#FFF9EC] uppercase backdrop-blur-sm transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>

            {video.hasAudio && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={
                  isMuted
                    ? `Unmute ${video.title}`
                    : `Mute ${video.title}`
                }
                aria-pressed={!isMuted}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF9EC]/35 bg-[#211711]/80 text-[#FFF9EC] backdrop-blur-sm transition-colors hover:bg-[#A98255] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D477]"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#F1D477]" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function MemoryVideo() {
  const featuredVideo = MEMORY_VIDEOS[0];
  const portraitVideos = MEMORY_VIDEOS.slice(1);

  return (
    <section
      id="moving-memories"
      aria-labelledby="videos-heading"
      className="relative w-full bg-[#35261F] px-5 py-20 text-[#F2E9D9] sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D8C19B]">
            Folio IV · Moving Memories
          </p>
          <h2
            id="videos-heading"
            className="mt-3 font-display text-3xl font-normal text-[#FFF9EC] sm:text-5xl"
          >
            {VIDEOS_COPY.heading}
          </h2>
          <p className="mt-3 font-serif text-lg italic text-[#D8C19B] sm:text-xl">
            &ldquo;{VIDEOS_COPY.subtitle}&rdquo;
          </p>
        </motion.div>

        {/* Featured Landscape Film Reel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <ReelCard video={featuredVideo} featured />
        </motion.div>

        {/* Portrait Reels Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portraitVideos.map((vid, idx) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.08 }}
            >
              <ReelCard video={vid} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
