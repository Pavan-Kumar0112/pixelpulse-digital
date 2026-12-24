
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#projects" },
  { name: "FAQs", href: "#faq" },
];

const SERVICE_LINKS = [
  { name: "SEO Services", href: "/seo-services/" },
  { name: "Google Ads", href: "/google-ads/" },
  { name: "Meta Ads", href: "/meta-ads/" },
  { name: "AI Advertising", href: "/ai-advertising/" },
  { name: "Website Conversion", href: "/website-conversion-optimization/" },
  { name: "Lead Generation", href: "/lead-generation/" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (href: string) => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);

    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass border-b border-[#d9a52e]/15 py-3 shadow-[0_8px_35px_rgba(0,0,0,.28)]"
          : "bg-black/35 py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            goTo("#hero");
          }}
          className="flex items-center gap-3"
          aria-label="Apex Marketing Agency home"
        >
          <img
            src="/apex-logo.webp"
            alt="Apex Marketing Agency"
            className="h-11 w-11 rounded-full object-cover ring-1 ring-[#d9a52e]/50"
          />

          <span className="text-[15px] font-extrabold uppercase tracking-[.16em] text-white sm:text-base">
            APEX
            <span className="ml-1 text-[#e4b642]">.</span>
            <span className="mt-0.5 block text-[8px] font-medium tracking-[.27em] text-white/55">
              MARKETING AGENCY
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.slice(0, 1).map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                goTo(link.href);
              }}
              className="group relative py-2 text-[12px] font-semibold uppercase tracking-[.13em] text-white/65 transition hover:text-[#f2c65c]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#e2b344] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Services Dropdown */}
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className="group flex items-center gap-1.5 py-2 text-[12px] font-semibold uppercase tracking-[.13em] text-white/65 transition hover:text-[#f2c65c]"
            >
              Services
              <ChevronDown
                size={14}
                className="transition-transform duration-200 group-hover:rotate-180"
              />
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#e2b344] transition-all duration-300 group-hover:w-full" />
            </button>

            <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="overflow-hidden rounded-xl border border-[#d9a52e]/20 bg-[#101010] p-2 shadow-[0_15px_45px_rgba(0,0,0,.55)]">
                {SERVICE_LINKS.map((service) => (
                  <a
                    key={service.name}
                    href={service.href}
                    className="block rounded-lg px-4 py-3 text-[11px] font-semibold uppercase tracking-[.1em] text-white/65 transition hover:bg-[#d9a52e]/10 hover:text-[#f2c65c]"
                  >
                    {service.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {NAV_LINKS.slice(1).map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                goTo(link.href);
              }}
              className="group relative py-2 text-[12px] font-semibold uppercase tracking-[.13em] text-white/65 transition hover:text-[#f2c65c]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#e2b344] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            goTo("#contact");
          }}
          className="hidden items-center gap-2 rounded-full border border-[#d9a52e]/70 bg-[#d9a52e] px-5 py-3 text-[11px] font-extrabold uppercase tracking-[.12em] text-black transition hover:bg-[#f4c75d] lg:inline-flex"
        >
          Let's Talk <ArrowUpRight size={15} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="rounded-lg border border-white/15 p-2 text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass mt-3 overflow-hidden border-t border-[#d9a52e]/15 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("#about");
                }}
                className="py-3 text-xs font-bold uppercase tracking-[.16em] text-white/75"
              >
                About
              </a>

              {/* Mobile Services Dropdown */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setIsMobileServicesOpen(!isMobileServicesOpen)
                  }
                  aria-expanded={isMobileServicesOpen}
                  className="flex w-full items-center justify-between py-3 text-xs font-bold uppercase tracking-[.16em] text-white/75"
                >
                  Services
                  <ChevronDown
                    size={17}
                    className={`text-[#d9a52e] transition-transform duration-200 ${
                      isMobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mb-2 ml-3 border-l border-[#d9a52e]/30 pl-4">
                        {SERVICE_LINKS.map((service) => (
                          <a
                            key={service.name}
                            href={service.href}
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setIsMobileServicesOpen(false);
                            }}
                            className="block py-3 text-[11px] font-medium tracking-[.08em] text-white/60 transition hover:text-[#f2c65c]"
                          >
                            {service.name}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.slice(1).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(link.href);
                  }}
                  className="py-3 text-xs font-bold uppercase tracking-[.16em] text-white/75"
                >
                  {link.name}
                </a>
              ))}

              <button
                onClick={() => goTo("#contact")}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#d9a52e] px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-black"
              >
                Let's Talk <ArrowUpRight size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
