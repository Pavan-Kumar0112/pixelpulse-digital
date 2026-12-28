
"use client";

import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play, Settings } from "lucide-react";

const QUALITY_OPTIONS = [
  { label: "240p", height: 240 },
  { label: "360p", height: 360 },
  { label: "480p", height: 480 },
  { label: "720p", height: 720 },
  { label: "1080p", height: 1080 },
  { label: "2K", height: 1440 },
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);

  const [quality, setQuality] = useState("auto");
  const [availableQualities, setAvailableQualities] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const source = "/api/vsl-hls/master.m3u8";
    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        startLevel: -1,
        capLevelToPlayerSize: false,
        maxBufferLength: 20,
        maxMaxBufferLength: 40,
      });

      hlsRef.current = hls;

      hls.loadSource(source);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        const levels = hls?.levels ?? [];
        setAvailableQualities(
          levels
            .map((level) => level.height)
            .filter((height) => height > 0)
        );
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source;
      setAvailableQualities([]);
    }

    return () => {
      hls?.destroy();
      hlsRef.current = null;
    };
  }, []);

  const changeQuality = (value: string) => {
    setQuality(value);

    const hls = hlsRef.current;

    if (hls) {
      if (value === "auto") {
        hls.currentLevel = -1;
      } else {
        const targetHeight =
          value === "2K" ? 1440 : Number(value.replace("p", ""));

        const levelIndex = hls.levels.findIndex(
          (level) => level.height === targetHeight
        );

        if (levelIndex !== -1) {
          hls.currentLevel = levelIndex;
        }
      }
    }

    setMenuOpen(false);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[760px] items-center overflow-hidden bg-[#070707] pb-20 pt-32 sm:min-h-screen sm:pt-28"
    >
      <div className="absolute inset-0 grid-dots opacity-50" />
      <div className="absolute -left-40 top-24 h-[440px] w-[440px] rounded-full bg-[#b77d16]/10 blur-[130px]" />
      <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-[#d9a52e]/[.08] blur-[140px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:gap-16 sm:px-8 lg:grid-cols-12">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .75 }}
          className="lg:col-span-7"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9a52e]/25 bg-[#d9a52e]/[.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#e9bd54]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e9bd54] shadow-[0_0_12px_#e9bd54]" />
            Strategy. Visibility. Growth.
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-[-.055em] text-white sm:text-6xl md:text-7xl xl:text-[78px]">
            Marketing Agency <span className="text-gradient">Best</span> in Bangalore.
          </h1>

          {/* VSL: below H1 on mobile, right side on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .9, delay: .15 }}
            className="relative mx-auto mt-8 w-full lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[41.6667%] lg:-translate-y-1/2"
          >
            <div className="absolute -inset-5 rounded-[36px] bg-[#d9a52e]/10 blur-[65px]" />

            <div className="relative overflow-hidden rounded-[26px] border border-[#d9a52e]/45 bg-[#101010] p-2 shadow-[0_30px_100px_rgba(0,0,0,.6)] ring-1 ring-white/5 sm:rounded-[30px] sm:p-3">
              <div className="mb-2 flex items-center justify-between px-2 pt-1">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[.24em] text-[#d9a52e]">
                    Meet Apex Marketing
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white/75">
                    A personal introduction
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9a52e]/35 bg-[#d9a52e]/[.07] text-[#e9bd54]">
                  <Play size={15} fill="currentColor" />
                </div>
              </div>

              <video
                ref={videoRef}
                className="aspect-video w-full rounded-[18px] bg-black object-contain"
                controls
                playsInline
                preload="metadata"
                aria-label="Introduction to Apex Marketing Agency"
              />

              <div className="relative flex items-center justify-between px-2 pb-1 pt-3">
                <span className="text-[9px] font-semibold uppercase tracking-[.18em] text-white/40">
                  Strategy · Visibility · Growth
                </span>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 rounded-full border border-[#d9a52e]/30 px-3 py-2 text-[10px] font-bold text-[#e9bd54] transition hover:bg-[#d9a52e]/10"
                  >
                    <Settings size={13} />
                    {quality === "auto" ? "Auto" : quality}
                  </button>

                  {menuOpen && (
                    <div className="absolute bottom-full right-0 z-50 mb-2 w-32 overflow-hidden rounded-xl border border-[#d9a52e]/30 bg-[#151515] p-1 shadow-xl">
                      <button
                        onClick={() => changeQuality("auto")}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-xs transition hover:bg-[#d9a52e]/10 ${
                          quality === "auto"
                            ? "text-[#e9bd54]"
                            : "text-white/80"
                        }`}
                      >
                        Auto
                      </button>

                      {QUALITY_OPTIONS.filter((option) =>
                        availableQualities.includes(option.height)
                      ).map((option) => (
                        <button
                          key={option.height}
                          onClick={() => changeQuality(option.label)}
                          className={`block w-full rounded-lg px-3 py-2 text-left text-xs transition hover:bg-[#d9a52e]/10 ${
                            quality === option.label
                              ? "text-[#e9bd54]"
                              : "text-white/80"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
            Helping businesses that are in need of customers &amp; wants to grow.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("#contact")}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#c18a20] via-[#f1c65b] to-[#d39a28] px-7 py-4 text-xs font-black uppercase tracking-[.12em] text-black shadow-[0_10px_35px_rgba(217,165,46,.18)] transition hover:-translate-y-0.5"
            >
              Discuss your growth
              <ArrowUpRight size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => scrollTo("#services")}
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"
            >
              Explore services <ArrowDown size={15} />
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-[10px] font-bold uppercase tracking-[.17em] text-white/45">
            <span>Search engine optimisation</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#d9a52e] sm:block" />
            <span>Paid advertising</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#d9a52e] sm:block" />
            <span>AI visibility</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
