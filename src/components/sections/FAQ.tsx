"use client";

import React from "react";
import Accordion from "../ui/Accordion";

const FAQ_ITEMS = [
  {
    id: "1",
    question: "How do you attribute ROI to paid campaign channels?",
    answer: "We integrate advanced server-side conversion tracking (including Meta Conversions API and Google Tag Manager Server-Side) and custom Looker Studio attributions. This ensures we capture conversions accurately, bypassing ad-blockers and Safari cookie limitations, and showing you exactly where sales originate.",
  },
  {
    id: "2",
    question: "Is there a minimum contract length for your services?",
    answer: "We believe in earning your business every month. Our Starter and Growth plans operate on a monthly rolling basis. You can cancel or change your plan at any time with a standard 30-day notice. Enterprise plans are customized and can be structured for 6-12 month campaigns.",
  },
  {
    id: "3",
    question: "How involved does our internal team need to be?",
    answer: "We function as a plug-and-play growth department. While we handle campaign strategy, asset creation, optimization, and attribution autonomously, we align with your team during our scheduled bi-weekly syncs to review metrics and adjust budgets.",
  },
  {
    id: "4",
    question: "Do you manage creative assets (images, copy, videos)?",
    answer: "Yes, creative management is included! Our Growth and Enterprise tiers cover copy, static graphic designs, and landing page edits. If you require custom studio product photos or high-production video ads, we coordinate with specialized creators or offer ad-hoc add-ons.",
  },
  {
    id: "5",
    question: "How fast can we expect to see results?",
    answer: "Paid advertising campaigns (Google PPC, Meta Ads) typically begin driving traffic and initial conversions within 7-14 days of launch. Organic search engine optimization (SEO) and Content clusters are compounding strategies that show substantial ROI in 3 to 6 months.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-bg-dark tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Everything you need to know about our growth frameworks, client onboarding, support channels, and performance guarantees.
          </p>
        </div>

        {/* FAQs Accordion */}
        <Accordion items={FAQ_ITEMS} />

      </div>
    </section>
  );
}
