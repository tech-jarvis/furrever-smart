"use client";

import { Play } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-bark text-center mb-2">
          See how sellers list and sell AI pet products 🎬
        </h2>
        <p className="text-bark-light text-center text-sm mb-10 max-w-2xl mx-auto">
          Watch how to create your seller account, list your first AI-powered
          pet product, and start receiving wholesale orders from retailers
          worldwide.
        </p>
        <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-paw-coral/5 to-paw-teal/5 border border-warm-gray overflow-hidden group cursor-pointer shadow-warm">
          <div className="absolute inset-0 flex items-center justify-center bg-cream/80 group-hover:bg-cream/60 transition-colors">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink flex items-center justify-center group-hover:scale-110 transition-transform shadow-coral-glow">
              <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
