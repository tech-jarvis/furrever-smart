"use client";

import Link from "next/link";
import { PawPrint, Sparkles, Zap, Heart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-cream">
        {/* Soft gradient blobs */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #FF6B6B, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #20B2AA, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(circle, #9B72F2, transparent 70%)" }}
        />
      </div>

      {/* Floating paw elements */}
      <div className="absolute top-1/4 left-[15%] text-4xl animate-float opacity-20">🐾</div>
      <div className="absolute top-1/3 right-[20%] text-3xl animate-float-delayed opacity-15">🐶</div>
      <div className="absolute bottom-1/4 left-[25%] text-3xl animate-float opacity-15">🐱</div>
      <div className="absolute bottom-1/3 right-[15%] text-2xl animate-float-delayed opacity-20">🦴</div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-paw-coral/10 border border-paw-coral/25 mb-8">
          <Sparkles className="w-4 h-4 text-paw-coral" />
          <span className="text-paw-coral text-sm font-medium">
            AI-Powered Pet Marketplace
          </span>
        </div>

        <h1 className="font-montserrat font-bold text-4xl sm:text-5xl lg:text-6xl text-bark leading-tight mb-6">
          The happiest marketplace for{" "}
          <br />
          <span className="bg-gradient-to-r from-paw-coral via-paw-purple to-paw-teal bg-clip-text text-transparent">
            smart pet accessories
          </span>
        </h1>

        <p className="text-bark-light text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          List your AI-powered pet products, connect with pet-loving retailers
          worldwide, and grow your business with tail-wagging results. 🐾
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-bold text-lg hover:shadow-coral-glow transition-all hover:scale-105"
          >
            <PawPrint className="w-5 h-5" />
            Start Selling
          </Link>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-paw-teal text-paw-teal font-montserrat font-semibold text-lg hover:bg-paw-teal hover:text-white transition-all"
          >
            <Zap className="w-5 h-5" />
            Browse Catalog
          </Link>
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-bark-light text-sm">
          <Heart className="w-4 h-4 text-paw-coral fill-paw-coral" />
          Trusted by 1,200+ sellers of AI-powered pet technology
        </div>
      </div>
    </section>
  );
}
