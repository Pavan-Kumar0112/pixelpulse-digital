
"use client";

import React, { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import Button from "../ui/Button";

const NEWSLETTER_ENDPOINT = "https://formspree.io/f/mwlbwnnv";

// Replace these with your actual profile URLs.
const INSTAGRAM_URL = "const INSTAGRAM_URL = "https://www.instagram.com/apex.marketingservice/?hl=en";
const GOOGLE_BUSINESS_URL =
  "PASTE_YOUR_GOOGLE_BUSINESS_PROFILE_URL_HERE";

const SERVICES_LINKS = [
  { name: "SEO - Google & Website", href: "#services" },
  { name: "Google Ads", href: "#services" },
  { name: "Meta Ads", href: "#services" },
  { name: "AI Advertisements", href: "#services" },
  { name: "Website Conversions", href: "#services" },
  { name: "Lead Generation", href: "#services" },
];

const RESOURCES_LINKS = [
  { name: "About Apex", href: "#about" },
  { name: "Our Services", href: "#services" },
  { name: "Client Projects", href: "#projects" },
  { name: "How We Work", href: "#pricing" },
  { name: "What We Work Towards", href: "#team" },
  { name: "Frequently Asked Questions", href: "#faq" },
  { name: "Contact Us", href: "#contact" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch(NEWSLETTER_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error("Subscription failed");
      }

      setEmail("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();

      const target = document.querySelector(href);

      if (target) {
        window.scrollTo({
          top:
            target.getBoundingClientRect().top +
            window.scrollY -
            80,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <footer className="bg-bg-dark text-white border-t border-white/5 pt-20 pb-10 overflow-hidden relative">

      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">

        {/* Column 1: Brand Info */}
        <div className="space-y-6">

          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-center gap-3 group"
          >
            <img
              src="/apex-logo.png"
              alt="Apex Marketing Agency logo"
              className="w-10 h-10 object-contain"
            />

            <span className="font-extrabold text-xl tracking-tight text-white">
              Apex <span className="text-primary">Marketing Agency</span>
            </span>
          </a>

          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Helping businesses get noticed online, reach more
            customers and turn interest into enquiries.
          </p>

          {/* Social & Business Profile Links */}
          <div className="flex gap-4">

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 flex items-center justify-center transition-colors text-gray-400 cursor-pointer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg
                className="w-4 h-4 stroke-current fill-none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* Google Business Profile */}
            <a
              href={GOOGLE_BUSINESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 flex items-center justify-center transition-colors text-gray-400 cursor-pointer"
              aria-label="Google Business Profile"
              title="Google Business Profile"
            >
              <MapPin className="w-4 h-4" strokeWidth={2} />
            </a>

          </div>
        </div>

        {/* Column 2: Services */}
        <div>
          <h3 className="font-bold text-lg mb-6 border-l-2 border-primary pl-3">
            Services
          </h3>

          <ul className="space-y-4">
            {SERVICES_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-gray-400 hover:text-white transition-colors text-sm hover:translate-x-1 inline-block transform duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div>
          <h3 className="font-bold text-lg mb-6 border-l-2 border-accent pl-3">
            Resources
          </h3>

          <ul className="space-y-4">
            {RESOURCES_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-gray-400 hover:text-white transition-colors text-sm hover:translate-x-1 inline-block transform duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="space-y-6">

          <h3 className="font-bold text-lg border-l-2 border-secondary pl-3">
            The Inside Track
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            A few useful insights, fresh ideas and things worth
            knowing before everyone else.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">

            <div className="relative">
              <Mail className="w-5 h-5 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-full py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-primary transition-all text-white placeholder-gray-500"
              />
            </div>

            <Button
              variant="secondary"
              className="w-full"
              size="sm"
              type="submit"
              disabled={status === "submitting"}
            >
              {status === "submitting"
                ? "Joining..."
                : status === "success"
                ? "You're on the list!"
                : "Subscribe Now"}
            </Button>

            {status === "success" && (
              <p className="text-green-400 text-xs">
                Thanks for subscribing. Keep an eye on your inbox.
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 text-xs">
                Something went wrong. Please try again.
              </p>
            )}

          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm gap-4 relative z-10">

        <div>
          &copy; {new Date().getFullYear()} Apex Marketing Agency. All rights reserved.
        </div>

        <div className="text-xs text-gray-500">
          Independent digital marketing services.
        </div>

      </div>
    </footer>
  );
}
