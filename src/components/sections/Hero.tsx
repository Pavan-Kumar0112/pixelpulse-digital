"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Bot, Search, Target } from "lucide-react";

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
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-[-.055em] text-white sm:text-6xl md:text-7xl xl:text-[82px]">Make your brand <span className="text-gradient">impossible</span> to ignore.</h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">We help ambitious businesses get discovered, attract the right customers and turn online attention into meaningful enquiries.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <button onClick={() => scrollTo("#contact")} className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#c18a20] via-[#f1c65b] to-[#d39a28] px-7 py-4 text-xs font-black uppercase tracking-[.12em] text-black shadow-[0_10px_35px_rgba(217,165,46,.18)] transition hover:-translate-y-0.5">Discuss your growth <ArrowUpRight size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
            <button onClick={() => scrollTo("#services")} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">Explore services <ArrowDown size={15} /></button>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-[10px] font-bold uppercase tracking-[.17em] text-white/45"><span>Search engine optimisation</span><span className="hidden h-1 w-1 rounded-full bg-[#d9a52e] sm:block" /><span>Paid advertising</span><span className="hidden h-1 w-1 rounded-full bg-[#d9a52e] sm:block" /><span>AI visibility</span></div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .9, delay: .15 }} className="relative mx-auto w-full max-w-[510px] lg:col-span-5">
          <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
          <div className="relative overflow-hidden rounded-[30px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#191713] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-[9px] font-bold uppercase tracking-[.24em] text-[#d9a52e]">The Apex approach</p><p className="mt-1 text-sm font-semibold text-white">Visibility that moves business forward.</p></div><div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9a52e]/35 text-[#e9bd54]"><Target size={19} /></div></div>
            <div className="space-y-4 py-6">
              {[{icon:Search,title:"Be found",desc:"Show up when customers search for what you offer."},{icon:Target,title:"Get chosen",desc:"Reach the right audience with focused campaigns."},{icon:Bot,title:"Stay visible",desc:"Build your presence across search and AI discovery."}].map((item,i)=><motion.div key={item.title} initial={{ opacity:0, y:12 }} animate={{ opacity:1,y:0 }} transition={{ delay:.35+i*.13 }} className="flex items-start gap-4 rounded-2xl border border-white/[.07] bg-white/[.035] p-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d9a52e]/10 text-[#e9bd54]"> <item.icon size={19}/></div><div><h3 className="text-sm font-bold text-white">{item.title}</h3><p className="mt-1 text-xs leading-6 text-white/45">{item.desc}</p></div><span className="ml-auto pt-1 text-xs text-[#d9a52e]">0{i+1}</span></motion.div>)}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-5"><span className="text-[9px] font-semibold uppercase tracking-[.2em] text-white/35">Built around your business goals</span><span className="h-px w-12 bg-gradient-to-r from-[#d9a52e] to-transparent" /></div>
          </div>
          <div className="absolute -bottom-5 -right-3 rounded-xl border border-[#d9a52e]/25 bg-[#17140e] px-4 py-3 shadow-xl sm:-right-7"><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">APEX</p><p className="mt-1 text-[10px] text-white/60">Strategy · Visibility · Growth</p></div>
        </motion.div>
      </div>
    </section>
  );
}
