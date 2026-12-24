
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  Target,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Button from "../ui/Button";

const STEPS = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "Before starting, we take the time to understand your business, target audience, services, and goals. This helps identify what your business needs to attract more customers.",
    icon: Search,
  },
  {
    number: "02",
    title: "Create the Right Strategy",
    description:
      "Based on your goals, we identify the right marketing approach, whether it's SEO, Google Ads, Meta Ads, AI advertisements, or improving your website conversions.",
    icon: Target,
  },
  {
    number: "03",
    title: "Execute, Monitor & Improve",
    description:
      "Once the strategy is ready, we put it into action, monitor how things perform, and make necessary improvements to help your business generate more enquiries and customers.",
    icon: TrendingUp,
  },
];

export default function Pricing() {
  const handleScrollToContact = () => {
    const contactSection = document.querySelector("#contact");

    if (contactSection) {
      window.scrollTo({
        top:
          contactSection.getBoundingClientRect().top +
          window.scrollY -
          80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="pricing"
      className="py-24 bg-[#111111] relative overflow-hidden"
    >
      {/* Decorative Gold Glow */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-[#B99743]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#B99743]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-5"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B99743]">
            How We Work
          </span>

          <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            A Clear Process.
            <span className="block text-[#B99743]">
              Focused Execution. Better Growth.
            </span>
          </div>

          <p className="text-gray-400 text-base leading-relaxed max-w-2xl mx-auto">
            Every business has different goals. We take a practical,
            straightforward approach to understanding your needs,
            choosing the right marketing strategy, and putting it
            into action.
          </p>
        </motion.div>

        {/* Three-Step Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.15,
                }}
                className="relative group rounded-2xl border border-[#B99743]/25 bg-[#191919] p-8 transition-all duration-300 hover:border-[#B99743]/70 hover:-translate-y-2"
              >
                {/* Step Number and Icon */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-5xl font-black text-[#B99743]/25">
                    {step.number}
                  </span>

                  <div className="w-14 h-14 rounded-xl border border-[#B99743]/40 bg-[#B99743]/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-[#D6B45C]" />
                  </div>
                </div>

                {/* Step Content */}
                <h3 className="text-xl font-bold text-white mb-4">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-400 leading-7">
                  {step.description}
                </p>

                {/* Bottom Gold Accent */}
                <div className="mt-8 h-[2px] w-12 bg-[#B99743] transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-300 text-lg font-medium mb-6">
            Ready to take the next step for your business?
          </p>

          <Button
            variant="primary"
            onClick={handleScrollToContact}
          >
            Let's Talk
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>

      </div>
    </section>
  );
}
