
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

const PROJECTS = [
  {
    id: "fintech",
    logo: "/gp-properties-card.webp",
    title: "GP Properties",
    category: "Real Estate Agency",
    description: "The Business required Google Business Profile Optimisation services and we took the business to Top 5 in Mysore",
    results: [
      { label: "Business Ranking", value: "Top 5" },
    ],
  },
  {
    id: "ecommerce",
    logo: "/calids-card.webp",
    title: "Calids",
    category: "Landscaping Company",
    description: "The business wanted Google Business Profile Optimisation services and we took the business to Top 10 in Bangalore",
    results: [
      { label: "Business Ranking", value: "Top 10" },
    ],
  },
  {
    id: "saas",
    logo: "/white-horse-spaces-card.webp",
    title: "White Horse Spaces",
    category: "Interior Designing Company",
    description: "The business required both Google Business Profile Optimisation services & Google Ads, currently the business ranks in Top 10 and the number of leads have increased.",
    results: [
      { label: "Business Ranking", value: "Top 10" },
      { label: "Leads Growth", value: "2-3x" },
    ],
  },
];

export default function Projects() {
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
      id="projects"
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Decorative Blur */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Success Stories
            </span>

            <div className="text-3xl sm:text-4xl font-extrabold text-bg-dark tracking-tight">
              Featured Client Campaigns and Real Performance Results
            </div>
          </div>

          <Button
            variant="outline"
            icon={ArrowRight}
            onClick={handleScrollToContact}
            className="group"
          >
            Start Your Case Study
          </Button>
        </div>

        {/* Case Studies Card List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group rounded-3xl border border-gray-100 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Client Logo Header Block */}
              <div className="h-48 relative overflow-hidden shrink-0 bg-white">
                <Image
                  src={project.logo}
                  alt={`${project.title} logo`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-contain p-4"
                />

                {/* Categories Badge */}
                <div className="absolute bottom-6 left-6 z-10 glass-dark text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-full">
                  {project.category}
                </div>
              </div>

              {/* Text Description */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-bg-dark group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>

                    <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>

                  <p className="text-muted text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Performance Metrics Block */}
                <div
                  className={`grid ${
                    project.results.length === 1
                      ? "grid-cols-1"
                      : "grid-cols-2"
                  } gap-2 pt-6 mt-6 border-t border-gray-100 text-center`}
                >
                  {project.results.map((res) => (
                    <div key={res.label} className="space-y-1">
                      <div className="text-lg font-black text-bg-dark tracking-tight">
                        {res.value}
                      </div>

                      <div className="text-[10px] font-bold text-muted uppercase tracking-wider leading-none whitespace-nowrap">
                        {res.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
