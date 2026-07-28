"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, HelpCircle, Shield } from "lucide-react";
import Button from "../ui/Button";

const PLANS = [
  {
    id: "starter",
    name: "Starter Pulse",
    price: "$2,499",
    billing: "per month",
    description: "Perfect for seed-stage startups and local businesses looking to establish solid growth channels.",
    features: [
      "2 Core Growth Channels",
      "Monthly SEO Maintenance Audit",
      "Standard Ad Management ($5k Max Spend)",
      "Monthly Growth Reports",
      "48-hour Email Support",
      "Standard KPI Dashboard",
    ],
    cta: "Start Scaling",
    popular: false,
    color: "border-gray-100 bg-white",
  },
  {
    id: "growth",
    name: "Growth Accelerator",
    price: "$4,999",
    billing: "per month",
    description: "Designed for scaling brands aiming to capture market share and double conversion efficiency.",
    features: [
      "4 Core Growth Channels",
      "Comprehensive SEO & Content Roadmap",
      "Advanced Ad Management ($25k Max Spend)",
      "Bi-Weekly Strategy Sync Calls",
      "24-hour Slack Support",
      "Custom Looker Studio Attributions",
      "Landing Page A/B Conversion Audit",
      "Dedicated Growth Strategist",
    ],
    cta: "Claim Free Consultation",
    popular: true,
    color: "border-primary bg-white shadow-xl shadow-primary/5 ring-2 ring-primary/20",
  },
  {
    id: "enterprise",
    name: "Enterprise Enterprise",
    price: "Custom",
    billing: "tailored campaigns",
    description: "For global brands requiring custom omnichannel campaigns, dedicated creative assets, and absolute scaling.",
    features: [
      "Unlimited Marketing Channels",
      "Full Creative Asset Pipeline (Design + Copy)",
      "Unlimited Ad Budget Management",
      "Weekly Strategic Syncs",
      "Dedicated Slack Team & Phone Support",
      "Advanced Attribution (Server-side & CRM)",
      "Ongoing Landing Page Dev & CRO",
      "Full Quarterly Marketing Audit",
    ],
    cta: "Contact Enterprise Team",
    popular: false,
    color: "border-gray-100 bg-white",
  },
];

export default function Pricing() {
  const handleScrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      window.scrollTo({
        top: contactSection.getBoundingClientRect().top + window.scrollY - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-bg-light relative overflow-hidden grid-dots">
      {/* Decorative Blob */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Pricing Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-bg-dark tracking-tight">
            Transparent Pricing Structured for Growth
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Choose a tier that aligns with your active goals. No hidden fees. Cancel or upgrade your plan anytime with a 30-day notice.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`rounded-3xl border p-8 flex flex-col justify-between relative group ${plan.color}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full shadow-md shadow-primary/20">
                  Most Popular
                </span>
              )}

              <div>
                {/* Plan Header */}
                <div className="mb-8 space-y-4">
                  <h3 className="font-bold text-xl text-bg-dark">{plan.name}</h3>
                  <p className="text-muted text-xs leading-relaxed">{plan.description}</p>
                  <div className="pt-4 flex items-baseline gap-1.5">
                    <span className="text-4xl font-black text-bg-dark tracking-tight">{plan.price}</span>
                    <span className="text-muted text-xs font-medium">/ {plan.billing}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-bg-dark">
                      <span className={`rounded-full p-0.5 mt-0.5 shrink-0 ${plan.popular ? "bg-primary/10 text-primary" : "bg-gray-100 text-muted"}`}>
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call To Action */}
              <div className="pt-4">
                <Button
                  variant={plan.popular ? "primary" : "white"}
                  className="w-full border border-gray-200"
                  onClick={handleScrollToContact}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Safe-guarantee tag */}
        <div className="mt-12 text-center text-xs text-muted flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-emerald-500" />
          All plan activations include an initial onboarding kickoff call and dedicated Strategy manager.
        </div>

      </div>
    </section>
  );
}
