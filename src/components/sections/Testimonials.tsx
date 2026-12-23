
"use client";

import React from "react";
import TestimonialCarousel from "../ui/TestimonialCarousel";

const TESTIMONIALS = [
  {
    id: "1",
    quote: "A to Z Gardening",
    author: "A to Z Gardening",
    role: "Landscaping Services",
    company: "A to Z Gardening",
    rating: 5,
    logo: "/a-to-z-gardening.webp",
  },
  {
    id: "2",
    quote: "Calids",
    author: "Calids",
    role: "Landscaping Services",
    company: "Calids",
    rating: 5,
    logo: "/calids.webp",
  },
  {
    id: "3",
    quote: "Fremeazo",
    author: "Fremeazo",
    role: "Online Meat Delivery",
    company: "Fremeazo",
    rating: 5,
    logo: "/fremeazo.webp",
  },
  {
    id: "4",
    quote: "GP Properties",
    author: "GP Properties",
    role: "Real Estate Agency",
    company: "GP Properties",
    rating: 5,
    logo: "/gp-properties.webp",
  },
  {
    id: "5",
    quote: "Nakshe",
    author: "Nakshe",
    role: "Business",
    company: "Nakshe",
    rating: 5,
    logo: "/nakshe.webp",
  },
  {
    id: "6",
    quote: "We3 Architects",
    author: "We3 Architects",
    role: "Architecture",
    company: "We3 Architects",
    rating: 5,
    logo: "/we3-architects.webp",
  },
  {
    id: "7",
    quote: "White Horse Spaces",
    author: "White Horse Spaces",
    role: "Interior Designing",
    company: "White Horse Spaces",
    rating: 5,
    logo: "/white-horse-spaces.webp",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding bg-bg-dark overflow-hidden"
    >
      <div className="container-custom">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">
            Our Clients
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Businesses We've Worked With
          </h2>

          <p className="text-gray-300 text-lg">
            A look at some of the businesses we've had the opportunity to work with.
          </p>
        </div>

        {/* Client Logo Carousel */}
        <TestimonialCarousel testimonials={TESTIMONIALS} />

      </div>
    </section>
  );
}
