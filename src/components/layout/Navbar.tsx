"use client";

import Link from "next/link";
import { ChevronDown, PawPrint, Menu, X } from "lucide-react";
import { useState } from "react";

const marketplaceLinks = [
  { href: "/catalog", label: "Browse All Products" },
  { href: "/catalog?category=Smart+Feeders", label: "Smart Feeders" },
  { href: "/catalog?category=AI+Health+Trackers", label: "AI Health Trackers" },
  { href: "/catalog?category=Interactive+Play", label: "Interactive Play" },
  { href: "/catalog?category=Smart+Wearables", label: "Smart Wearables" },
  { href: "/catalog?category=Automated+Care", label: "Automated Care" },
];

const sellerLinks = [
  { href: "/seller", label: "Seller Dashboard" },
  { href: "/seller/products", label: "My Products" },
  { href: "/seller/orders", label: "Orders" },
  { href: "/seller/profile", label: "Profile" },
];

const resourcesLinks = [
  { href: "/resources/blog", label: "Blog" },
  { href: "/resources/guide", label: "Seller Guide" },
  { href: "/resources/case-studies", label: "Case Studies" },
];

export default function Navbar() {
  const [marketplaceOpen, setMarketplaceOpen] = useState(false);
  const [sellerOpen, setSellerOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-warm-gray shadow-warm-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-paw-coral to-paw-pink flex items-center justify-center">
              <PawPrint className="w-5 h-5 text-white" />
            </div>
            <span className="font-montserrat font-bold text-xl text-bark">
              Furrever Smart
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setMarketplaceOpen(true)}
              onMouseLeave={() => setMarketplaceOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-bark-light hover:text-paw-coral transition-colors text-sm font-medium">
                Marketplace <ChevronDown className="w-4 h-4" />
              </button>
              {marketplaceOpen && (
                <div className="absolute top-full left-0 pt-1 w-56">
                  <div className="rounded-xl bg-white border border-warm-gray shadow-warm-lg py-2">
                    {marketplaceLinks.map((l) => (
                      <Link
                        key={l.href + l.label}
                        href={l.href}
                        className="block px-4 py-2 text-sm text-bark-light hover:bg-cream hover:text-paw-coral transition-colors"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div
              className="relative"
              onMouseEnter={() => setSellerOpen(true)}
              onMouseLeave={() => setSellerOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-bark-light hover:text-paw-coral transition-colors text-sm font-medium">
                For Sellers <ChevronDown className="w-4 h-4" />
              </button>
              {sellerOpen && (
                <div className="absolute top-full left-0 pt-1 w-48">
                  <div className="rounded-xl bg-white border border-warm-gray shadow-warm-lg py-2">
                    {sellerLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="block px-4 py-2 text-sm text-bark-light hover:bg-cream hover:text-paw-coral transition-colors"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 text-bark-light hover:text-paw-coral transition-colors text-sm font-medium">
                Resources <ChevronDown className="w-4 h-4" />
              </button>
              {resourcesOpen && (
                <div className="absolute top-full left-0 pt-1 w-52">
                  <div className="rounded-xl bg-white border border-warm-gray shadow-warm-lg py-2">
                    {resourcesLinks.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="block px-4 py-2 text-sm text-bark-light hover:bg-cream hover:text-paw-coral transition-colors"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <Link
              href="/pricing"
              className="px-4 py-2 text-bark-light hover:text-paw-coral transition-colors text-sm font-medium"
            >
              Pricing
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 text-bark-light hover:text-paw-coral transition-colors text-sm font-medium"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-semibold text-sm hover:shadow-coral-glow transition-all"
            >
              🐾 Start Selling
            </Link>
          </div>

          {/* Mobile */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/login"
              className="px-3 py-2 text-bark-light text-sm font-medium"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-semibold text-sm"
            >
              Start Selling
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-bark-light hover:text-bark"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden pb-4 border-t border-warm-gray mt-2 pt-4 space-y-1">
            <Link href="/catalog" className="block px-4 py-2 text-bark-light hover:text-paw-coral text-sm">
              Browse Marketplace
            </Link>
            <Link href="/seller" className="block px-4 py-2 text-bark-light hover:text-paw-coral text-sm">
              Seller Dashboard
            </Link>
            <Link href="/pricing" className="block px-4 py-2 text-bark-light hover:text-paw-coral text-sm">
              Pricing
            </Link>
            <Link href="/resources/guide" className="block px-4 py-2 text-bark-light hover:text-paw-coral text-sm">
              Seller Guide
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
