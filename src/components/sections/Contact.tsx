
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Clock, Send, Check } from "lucide-react";
import Button from "../ui/Button";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "https://formspree.io/f/mwlbwnbv",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      setIsSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch {
      setError(
        "Your message couldn't be sent. Please try again or contact us through WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-bg-light relative overflow-hidden grid-dots">

      {/* Decorative Blob */}
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Get In Touch
          </span>

          <div className="text-3xl sm:text-4xl font-extrabold text-bg-dark tracking-tight">
            Let's Talk About Growing Your Business
          </div>
        </div>

        {/* Form and Contact Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

          {/* Column 1: Consultation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-bg-dark uppercase tracking-wider">
                    Full Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all text-bg-dark"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-bg-dark uppercase tracking-wider">
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all text-bg-dark"
                  />
                </div>

              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label htmlFor="phone" className="text-xs font-bold text-bg-dark uppercase tracking-wider">
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all text-bg-dark"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold text-bg-dark uppercase tracking-wider">
                  Tell Me About Your Business
                </label>

                <textarea
                  id="message"
                  required
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  placeholder="What does your business do, and how can I help you?"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all text-bg-dark resize-none"
                />
              </div>

              {/* Error Message */}
              {error && (
                <p className="text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <Button
                variant={isSubmitted ? "glass" : "primary"}
                className="w-full"
                type="submit"
                disabled={isSubmitting}
                icon={isSubmitted ? Check : Send}
              >
                {isSubmitting
                  ? "Sending..."
                  : isSubmitted
                  ? "Message Sent Successfully!"
                  : "Send Your Enquiry"}
              </Button>

              <p className="text-xs text-muted text-center">
                Your details will only be used to respond to your enquiry.
              </p>

            </form>
          </motion.div>

          {/* Column 2: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col"
          >

            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-8">

              <h3 className="font-bold text-lg text-bg-dark border-l-2 border-primary pl-3">
                Contact Information
              </h3>

              {/* Phone Number */}
              <div className="flex items-start gap-4 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />

                <div>
                  <span className="font-bold block text-bg-dark">
                    Phone Contact
                  </span>

                  <a
                    href="tel:+918618605595"
                    className="text-muted text-sm hover:text-primary transition-colors"
                  >
                    +91 86186 05595
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-4 text-sm">
                <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />

                <div>
                  <span className="font-bold block text-bg-dark">
                    Business Hours
                  </span>

                  <span className="text-muted text-sm">
                    Monday - Sunday: Open 24 Hours
                  </span>
                </div>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
