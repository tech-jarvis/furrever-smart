"use client";

import Link from "next/link";
import { Cpu } from "lucide-react";

/**
 * Hero section with geometric grid background, tech badge, headline, and CTA
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Geometric grid background overlay */}
      <div className="absolute inset-0 bg-charcoal">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(6, 255, 165, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(6, 255, 165, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial gradient for depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(14, 165, 233, 0.1) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Edge AI Processing badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate/80 border border-electric-mint/30 mb-8">
          <Cpu className="w-4 h-4 text-electric-mint animate-pulse" />
          <span className="text-electric-mint font-montserrat font-medium text-sm">
            Edge AI Processing
          </span>
        </div>

        {/* Main headline */}
        <h1 className="font-montserrat font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
          Advanced Pet
          <br />
          <span className="bg-gradient-to-r from-electric-mint to-deep-cobalt bg-clip-text text-transparent">
            Intelligence Platform
          </span>
        </h1>

        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
          Enterprise-grade AI accessories for the modern pet industry. Wholesale
          and dropshipping solutions with seamless integration.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/catalog"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-electric-mint to-deep-cobalt text-charcoal font-montserrat font-bold text-lg hover:shadow-glow transition-all"
          >
            View Catalog
          </Link>
          <Link
            href="/admin"
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-500 text-slate-300 font-medium hover:border-electric-mint hover:text-electric-mint transition-colors"
          >
            Admin Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}
