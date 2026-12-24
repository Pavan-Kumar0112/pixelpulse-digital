"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  TrendingUp,
  Megaphone,
  Share2,
  Compass,
  FileText,
  MailOpen,
  Laptop,
  BarChart2,
  ArrowUpRight,
} from "lucide-react";


const SERVICES = [
  {
    id: "seo",
    title: "SEO - Google Business Profile & Website",
    description: "Help more people find your business when they search on Google. Improve your visibility so potential customers can discover your services, contact you and visit your business.",
    icon: Search,
    color: "text-accent bg-accent/5 hover:bg-accent/15",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    description: "Put your business in front of people who are already searching for the products or services you offer. Bring interested visitors to your business and turn searches into enquiries.",
    icon: TrendingUp,
    color: "text-primary bg-primary/5 hover:bg-primary/15",
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    description: "Reach potential customers through Facebook and Instagram. Show your products or services to the right audience, attract interest and encourage people to contact your business.",
    icon: Megaphone,
    color: "text-secondary bg-secondary/5 hover:bg-secondary/15",
  },
  {
    id: "ai-ads",
    title: "AI Advertisements",
    description: "Get your business in front of potential customers while they are searching for your services in AI platforms. Increase your brand's visibility where people are turning to AI platforms to discover businesses.",
    icon: Share2,
    color: "text-accent bg-accent/5 hover:bg-accent/15",
  },
  {
    id: "website-conversions",
    title: "Website Conversion Optimisation",
    description: "Make your website better at turning visitors into customers. Help people understand what you offer, build trust and make it easier for them to call, message or enquire.",
    icon: Laptop,
    color: "text-primary bg-primary/5 hover:bg-primary/15",
  },
  {
    id: "lead-generation",
    title: "Lead Generation",
    description: "Find and attract people who are genuinely interested in your services. Turn that interest into valuable enquiries so you have more potential customers to follow up with.",
    icon: BarChart2,
    color: "text-secondary bg-secondary/5 hover:bg-secondary/15",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
} as const;

export default function Services() {
  const handleScrollToContact = (serviceTitle: string) => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      window.scrollTo({
        top: contactSection.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
      // Optionally prefill consultation details, but as it's static we just scroll
    }
  };

  return (
    <section id="services" className="py-24 bg-bg-light relative overflow-hidden grid-dots">
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Our Services
          </span>
          <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
  Tailored Marketing Services Designed to Get Customers
</div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="p-8 rounded-3xl border border-gray-100 bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${service.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-bg-dark mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h2>
                  <p className="text-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => handleScrollToContact(service.title)}
                  className="inline-flex items-center text-xs font-bold tracking-wide uppercase text-primary hover:text-secondary transition-colors duration-200 mt-2 cursor-pointer group/btn"
                >
                  Discuss Strategy
                  <ArrowUpRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
