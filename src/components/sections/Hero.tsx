"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="hero" className="relative flex min-h-[760px] items-center overflow-hidden bg-[#070707] pb-20 pt-32 sm:min-h-screen sm:pt-28">
      <div className="absolute inset-0 grid-dots opacity-50" />
      <div className="absolute -left-40 top-24 h-[440px] w-[440px] rounded-full bg-[#b77d16]/10 blur-[130px]" />
      <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-[#d9a52e]/[.08] blur-[140px]" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }} className="lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9a52e]/25 bg-[#d9a52e]/[.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#e9bd54]"><span className="h-1.5 w-1.5 rounded-full bg-[#e9bd54] shadow-[0_0_12px_#e9bd54]" /> Strategy. Visibility. Growth.</div>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-[-.055em] text-white sm:text-6xl md:text-7xl xl:text-[78px]">Marketing Agency <span className="text-gradient">Best</span> in Bangalore.</h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">Helping businesses that are in need of customers &amp; wants to grow.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={() => scrollTo("#contact")} className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#c18a20] via-[#f1c65b] to-[#d39a28] px-7 py-4 text-xs font-black uppercase tracking-[.12em] text-black shadow-[0_10px_35px_rgba(217,165,46,.18)] transition hover:-translate-y-0.5">Discuss your growth <ArrowUpRight size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
            <button onClick={() => scrollTo("#services")} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">Explore services <ArrowDown size={15} /></button>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-[10px] font-bold uppercase tracking-[.17em] text-white/45"><span>Search engine optimisation</span><span className="hidden h-1 w-1 rounded-full bg-[#d9a52e] sm:block" /><span>Paid advertising</span><span className="hidden h-1 w-1 rounded-full bg-[#d9a52e] sm:block" /><span>AI visibility</span></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .9, delay: .15 }}
          className="relative mx-auto w-full lg:col-span-5"
        >
          <div className="absolute -inset-5 rounded-[36px] bg-[#d9a52e]/10 blur-[65px]" />
          <div className="relative overflow-hidden rounded-[26px] border border-[#d9a52e]/45 bg-[#101010] p-2 shadow-[0_30px_100px_rgba(0,0,0,.6)] ring-1 ring-white/5 sm:rounded-[30px] sm:p-3">
            <div className="mb-2 flex items-center justify-between px-2 pt-1">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[.24em] text-[#d9a52e]">Meet Apex Marketing</p>
                <p className="mt-1 text-xs font-semibold text-white/75">A personal introduction</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9a52e]/35 bg-[#d9a52e]/[.07] text-[#e9bd54]">
                <Play size={15} fill="currentColor" />
              </div>
            </div>

            <video
              className="aspect-video w-full rounded-[18px] bg-black object-contain"
              controls
              playsInline
              preload="metadata"
              aria-label="Introduction to Apex Marketing Agency"
            >
              <source src="/api/vsl" type="video/mp4" />
              Your browser does not support HTML video.
            </video>

            <div className="flex items-center justify-between px-2 pb-1 pt-3">
              <span className="text-[9px] font-semibold uppercase tracking-[.18em] text-white/40">Strategy · Visibility · Growth</span>
              <span className="h-px w-10 bg-gradient-to-r from-[#d9a52e] to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
