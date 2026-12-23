
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  logo: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const hasTestimonials = testimonials.length > 0;
  const current = testimonials[index];

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    if (testimonials.length <= 1) return;

    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  if (!hasTestimonials) return null;

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 md:px-12 py-12">
      {/* Main Slide Container */}
      <div className="relative overflow-hidden min-h-[300px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full flex flex-col items-center text-center px-4"
          >
            {/* Five Gold Stars */}
            <div
              className="flex items-center justify-center gap-1 mb-4"
              aria-label={`${current.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`w-6 h-6 transition-all duration-300 ${
                    i < current.rating
                      ? "fill-[#FFD700] text-[#FFD700] drop-shadow-[0_0_5px_rgba(255,215,0,0.9)]"
                      : "fill-transparent text-[#FFD700]/40"
                  }`}
                />
              ))}
            </div>

            {/* Client Logo */}
            <div className="mt-0 w-[280px] max-w-full h-[140px] relative overflow-hidden rounded-xl border-2 border-[#D4AF37] bg-transparent shadow-sm">
              <Image
                src={current.logo}
                alt={`${current.company} logo`}
                fill
                sizes="280px"
                className="object-contain p-2"
              />
            </div>

            {/* Client Name */}
            <h3 className="mt-6 text-xl md:text-2xl font-bold text-white">
              {current.company}
            </h3>

            {/* Client Industry */}
            <p className="mt-2 text-sm md:text-base text-gray-300">
              {current.role}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      {testimonials.length > 1 && (
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-2">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-[#B99743]/40 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:text-[#B99743] hover:border-[#B99743] pointer-events-auto transition-all cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-[#B99743]/40 bg-white shadow-sm flex items-center justify-center text-gray-700 hover:text-[#B99743] hover:border-[#B99743] pointer-events-auto transition-all cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Slide Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((item, i) => (
          <button
            key={item.id}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              i === index
                ? "w-8 bg-[#B99743]"
                : "w-2.5 bg-gray-400 hover:bg-gray-300"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
