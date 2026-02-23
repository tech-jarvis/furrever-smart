"use client";

import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "Furrever Smart transformed how we sell our AI pet collars. Within three months of listing, we connected with 40+ retailers across North America. The platform's AI-powered visibility engine put our products in front of exactly the right buyers.",
    author: "NeuroTail Labs",
    location: "San Francisco, USA",
    highlight: "40+ retailers in 3 months",
    emoji: "🐕",
  },
  {
    quote: "As a small manufacturer of smart pet toys, we struggled to reach B2B buyers. Furrever Smart's marketplace gave us instant access to a global retailer network. The automated fulfillment saves us hours every week.",
    author: "PawBotics Inc.",
    location: "Toronto, Canada",
    highlight: "Global reach from day one",
    emoji: "🐈",
  },
  {
    quote: "The seller analytics dashboard alone is worth it. We can see which products get the most views, which retailers are requesting quotes, and adjust our pricing in real time. Our wholesale revenue grew 3x since joining.",
    author: "AquaPet Systems",
    location: "London, United Kingdom",
    highlight: "3x revenue growth",
    emoji: "🐠",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark text-center mb-4">
          Why AI pet sellers love us ❤️
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {testimonials.map(({ quote, author, location, highlight, emoji }) => (
            <div
              key={author}
              className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm-lg transition-all"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-pet-amber fill-pet-amber" />
                  ))}
                </div>
                <span className="text-lg">{emoji}</span>
              </div>
              <p className="font-montserrat font-semibold text-paw-coral text-sm mb-2">
                {highlight}
              </p>
              <Quote className="w-6 h-6 text-warm-gray mb-2" />
              <p className="text-bark-light text-sm mb-4">&ldquo;{quote}&rdquo;</p>
              <p className="text-bark-light/60 text-xs">
                — {author}, {location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
