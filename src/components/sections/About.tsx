
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

        {/* Left Column: Personal Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 space-y-10"
        >
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Who I Am
            </span>

            <div className="text-3xl sm:text-4xl font-extrabold text-bg-dark tracking-tight">
              The Person Behind
              <br />
              Apex Marketing Agency
            </div>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-4 py-2">
              <h3 className="font-bold text-lg text-bg-dark mb-2">
                How I Work
              </h3>

              <p className="text-muted text-sm leading-relaxed">
                I don't believe in doing work just for the sake of getting it
                done. When I take on a project, I want to understand what the
                business needs, figure out the best way forward and get things
                moving. I value speed, but never at the cost of doing things
                carelessly. I pay attention to the details, take responsibility
                for my work and keep looking for ways to make things better.
              </p>
            </div>

            <div className="border-l-4 border-accent pl-4 py-2">
              <h3 className="font-bold text-lg text-bg-dark mb-2">
                What You Can Expect
              </h3>

              <p className="text-muted text-sm leading-relaxed">
                I get straight to the point. No unnecessary complications. I
                focus on what needs to be done and prioritise the work that
                matters. I don't settle for just getting it done. I review my
                work, look for mistakes and keep improving wherever I can.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Personal Photo & Statistics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 grid grid-cols-2 gap-6"
        >

          {/* Personal Photograph */}
          <div className="col-span-2 flex justify-center">
            <div
              style={{ width: "calc(50% - 0.75rem)" }}
              className="h-[228px] relative rounded-2xl border border-gray-100 bg-white hover:border-primary/10 hover:shadow-lg transition-all duration-300 group overflow-hidden"
            >
              <Image
                src="/Me.webp"
                alt="The person behind Apex Marketing Agency"
                fill
                quality={100}
                sizes="(max-width: 1024px) 50vw, 300px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Hours Worked Card */}
          <div className="p-6 rounded-2xl border border-gray-100 bg-white hover:border-primary/10 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 text-secondary bg-secondary/5">
              <Clock className="w-6 h-6" />
            </div>

            <div className="text-3xl sm:text-4xl font-black text-bg-dark tracking-tight">
              2,920+
            </div>

            <p className="text-muted text-xs font-semibold mt-2 tracking-wide uppercase">
              Hours Worked
            </p>
          </div>

          {/* Instagram Followers Card */}
          <div className="p-6 rounded-2xl border border-gray-100 bg-white hover:border-primary/10 hover:shadow-lg transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 text-amber-500 bg-amber-500/5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="0.8"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </div>

            <div className="text-3xl sm:text-4xl font-black text-bg-dark tracking-tight">
              10,000+
            </div>

            <p className="text-muted text-xs font-semibold mt-2 tracking-wide uppercase">
              Followers
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
