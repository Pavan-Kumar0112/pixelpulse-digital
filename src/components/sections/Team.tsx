
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  MessageCircle,
  MousePointerClick,
  TrendingUp,
} from "lucide-react";

const OUTCOMES = [
  {
    id: "visibility",
    number: "01",
    icon: Search,
    title: "Help People Find Your Business",
    description:
      "When someone searches for what you offer, your business should have a chance to show up. We work on making that happen through Google and your website.",
  },
  {
    id: "contact",
    number: "02",
    icon: MessageCircle,
    title: "Make It Easy to Contact You",
    description:
      "People shouldn't have to search around to understand your business or find your contact details. Make the next step clear and simple.",
  },
  {
    id: "reach",
    number: "03",
    icon: MousePointerClick,
    title: "Reach More Potential Customers",
    description:
      "Put your business in front of more people through Google and social media ads, instead of waiting for them to find you on their own.",
  },
  {
    id: "enquiries",
    number: "04",
    icon: TrendingUp,
    title: "Turn Visits Into Enquiries",
    description:
      "Getting people to your website is one thing. Helping them take the next step—whether that's calling, messaging or filling out a form—is what matters.",
  },
];

export default function Team() {
  return (
    <section
      id="team"
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Subtle background decoration */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-primary font-bold tracking-[0.2em] text-xs uppercase mb-4">
            What We Work Towards
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6 leading-tight">
            More People Finding You.
            <span className="text-primary"> More Reasons to Contact You.</span>
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Your business needs more than just an online presence. People
            need to find you, understand what you offer and know how to
            get in touch. That's what we focus on.
          </p>
        </motion.div>

        {/* Outcome Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OUTCOMES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -8 }}
                className="group relative bg-white border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>

                  <span className="text-sm font-semibold text-gray-300 group-hover:text-primary transition-colors duration-300">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-secondary mb-4 leading-snug">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-7">
                  {item.description}
                </p>

                <div className="absolute bottom-0 left-7 right-7 h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 rounded-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
