"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Optional ambient sound toggle.
 * Strictly off by default; initializes a warm, subtle Web Audio harmonic pad
 * only after explicit user interaction so there is never unsolicited autoplay.
 */
export function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const oscillators = nodesRef.current;
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      oscillators.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // ignore already stopped oscillators
        }
      });
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startAmbientSound = async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGainRef.current = master;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, ctx.currentTime);

      filter.connect(master);
      master.connect(ctx.destination);

      // Warm Fmaj9-inspired felt pad frequencies (Hz)
      const baseFreqs = [174.61, 220.0, 261.63, 329.63];
      baseFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        voiceGain.gain.setValueAtTime(idx === 0 ? 0.16 : 0.08, ctx.currentTime);
        osc.connect(voiceGain);
        voiceGain.connect(filter);
        osc.start();
        nodesRef.current.push(osc);
      });

      // Gentle occasional music-box chime note
      const chimeNotes = [523.25, 659.25, 587.33, 440.0, 698.46];
      let step = 0;
      timerRef.current = window.setInterval(() => {
        if (!ctxRef.current || ctxRef.current.state !== "running") return;
        const now = ctxRef.current.currentTime;
        const noteOsc = ctxRef.current.createOscillator();
        const noteGain = ctxRef.current.createGain();
        noteOsc.type = "sine";
        noteOsc.frequency.setValueAtTime(
          chimeNotes[step % chimeNotes.length],
          now
        );
        step += 1;

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.035, now + 0.15);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        noteOsc.connect(noteGain);
        noteGain.connect(master);
        noteOsc.start(now);
        noteOsc.stop(now + 3.3);
      }, 4200);
    }

    if (ctxRef.current.state === "suspended") {
      await ctxRef.current.resume();
    }

    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setValueAtTime(
        Math.max(masterGainRef.current.gain.value, 0.0001),
        now
      );
      masterGainRef.current.gain.exponentialRampToValueAtTime(0.14, now + 1.4);
    }

    setIsPlaying(true);
  };

  const stopAmbientSound = () => {
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setValueAtTime(
        Math.max(masterGainRef.current.gain.value, 0.0001),
        now
      );
      masterGainRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      window.setTimeout(() => {
        ctxRef.current?.suspend().catch(() => {});
      }, 650);
    }
    setIsPlaying(false);
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopAmbientSound();
    } else {
      startAmbientSound().catch(() => setIsPlaying(false));
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isPlaying}
      aria-label={
        isPlaying ? "Mute gentle ambient sound" : "Play gentle ambient sound"
      }
      className="no-print fixed top-2 right-3 sm:top-5 sm:right-6 z-40 inline-flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center sm:gap-2 rounded-full border border-[#A98255]/35 bg-[#FFF9EC]/90 sm:px-3.5 sm:py-2 text-xs tracking-wide text-[#35261F] shadow-sm backdrop-blur-md transition-colors hover:border-[#A98255] hover:bg-[#FFF9EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98255]"
    >
      {isPlaying ? (
        <Volume2 className="h-3.5 w-3.5 text-[#A98255]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#89917A]" aria-hidden="true" />
      )}
      <span className="hidden sm:inline font-medium">
        {isPlaying ? "Quiet melody on" : "Quiet melody"}
      </span>
    </button>
  );
}
