"use client";

import Link from "next/link";
import { Zap } from "lucide-react";

/**
 * Main navigation bar with brand, links, and Wholesale Login CTA
 */
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/90 backdrop-blur-md border-b border-slate/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-montserrat font-bold text-xl text-electric-mint">
              Furrever Smart
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-slate-300 hover:text-electric-mint transition-colors text-sm font-medium"
            >
              Home
            </Link>
            <Link
              href="/catalog"
              className="text-slate-300 hover:text-electric-mint transition-colors text-sm font-medium"
            >
              Catalog
            </Link>
            <Link
              href="/admin"
              className="text-slate-300 hover:text-electric-mint transition-colors text-sm font-medium"
            >
              Admin
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-electric-mint to-deep-cobalt text-charcoal font-montserrat font-semibold text-sm hover:shadow-glow transition-all"
            >
              <Zap className="w-4 h-4" />
              Wholesale Login
            </Link>
          </div>

          {/* Mobile menu - simplified for MVP */}
          <div className="md:hidden flex items-center gap-4">
            <Link
              href="/catalog"
              className="px-4 py-2 rounded-lg bg-electric-mint/20 text-electric-mint text-sm font-medium"
            >
              Catalog
            </Link>
            <Link
              href="/admin"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-electric-mint to-deep-cobalt text-charcoal font-semibold text-sm"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
