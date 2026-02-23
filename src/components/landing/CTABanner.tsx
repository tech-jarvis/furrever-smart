"use client";

import Link from "next/link";
import { PawPrint, Heart } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-paw-coral to-paw-pink relative overflow-hidden">
      {/* Floating elements */}
      <div className="absolute top-10 left-10 text-4xl opacity-20 animate-float">🐾</div>
      <div className="absolute bottom-10 right-10 text-3xl opacity-20 animate-float-delayed">🐶</div>
      <div className="absolute top-1/2 right-1/4 text-2xl opacity-15 animate-float">🐱</div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 mb-6">
          <Heart className="w-4 h-4 text-white fill-white" />
          <span className="text-white text-sm font-medium">
            Join 1,200+ AI pet sellers
          </span>
        </div>
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-white mb-4">
          Start listing your AI pet products today
        </h2>
        <p className="text-white/80 mb-8">
          By this time next week, your smart pet accessories could be in front of
          thousands of retailers. Ready to start selling?
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-paw-coral font-montserrat font-bold text-lg hover:shadow-warm-lg transition-all hover:scale-105"
        >
          <PawPrint className="w-5 h-5" />
          Start Selling — It&apos;s Free
        </Link>
      </div>
    </section>
  );
}
