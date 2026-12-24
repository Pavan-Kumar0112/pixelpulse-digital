
"use client";

import React from "react";
import TestimonialCarousel from "../ui/TestimonialCarousel";

const TESTIMONIALS = [
  {
    id: "1",
    quote: "A to Z Gardening",
    author: "A to Z Gardening",
    role: "Landscaping Company",
    company: "A to Z Gardening",
    rating: 5,
    logo: "/a-to-z-gardening.webp",
  },
  {
    id: "2",
    quote: "Calids",
    author: "Calids",
    role: "Landscaping Company",
    company: "Calids",
    rating: 5,
    logo: "/calids.webp",
  },
  {
    id: "3",
    quote: "Fremeazo",
    author: "Fremeazo",
    role: "Online Meat Delivery Business",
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
    role: "Real Estate Agency",
    company: "Nakshe",
    rating: 5,
    logo: "/nakshe.webp",
  },
  {
    id: "6",
    quote: "We3 Architects",
    author: "We3 Architects",
    role: "Architectural Company",
    company: "We3 Architects",
    rating: 5,
    logo: "/we3-architects.webp",
  },
  {
    id: "7",
    quote: "White Horse Spaces",
    author: "White Horse Spaces",
    role: "Interior Designing Company",
    company: "White Horse Spaces",
    rating: 5,
    logo: "/white-horse-spaces.webp",
  },
  {
    id: "8",
    quote: "Annavilasam",
    author: "Annavilasam",
    role: "Veg & Non-Veg Restaurant",
    company: "Annavilasam",
    rating: 5,
    logo: "/annavilasam-client-logo.webp",
  },
  {
    id: "9",
    quote: "Boston Institute of Analytics",
    author: "Boston Institute of Analytics",
    role: "Educational Institute",
    company: "Boston Institute of Analytics",
    rating: 5,
    logo: "/boston-institute-of-analytics.webp",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="pt-32 pb-24 bg-bg-dark overflow-hidden"
    >
      <div className="container-custom">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-3 block">
            Our Clients
          </span>

          <div className="text-4xl md:text-5xl font-black text-white mb-4">
            Businesses We've Worked With
          </div>
        </div>

        {/* Client Logo Carousel */}
        <TestimonialCarousel testimonials={TESTIMONIALS} />

      </div>
    </section>
  );
}
