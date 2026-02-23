"use client";

import Link from "next/link";
import { PawPrint } from "lucide-react";

const forSellers = [
  { href: "/signup", label: "Start Selling" },
  { href: "/seller", label: "Seller Dashboard" },
  { href: "/pricing", label: "Seller Pricing" },
  { href: "/resources/guide", label: "Seller Success Guide" },
];

const marketplace = [
  { href: "/catalog", label: "Product Catalog" },
  { href: "/catalog?category=Smart+Feeders", label: "Smart Feeders" },
  { href: "/catalog?category=AI+Health+Trackers", label: "AI Health Trackers" },
  { href: "/catalog?category=Interactive+Play", label: "Interactive Play" },
  { href: "/catalog?category=Smart+Wearables", label: "Smart Wearables" },
  { href: "/catalog?category=Automated+Care", label: "Automated Care" },
];

const resources = [
  { href: "/resources/blog", label: "Blog" },
  { href: "/resources/guide", label: "Seller Guide" },
  { href: "/resources/case-studies", label: "Case Studies" },
  { href: "/resources/partners", label: "Partner Tools" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" },
];

export default function Footer() {
  return (
    <footer className="border-t border-warm-gray bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-paw-coral to-paw-pink flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <span className="font-montserrat font-bold text-lg text-bark">
                Furrever Smart
              </span>
            </Link>
            <p className="text-bark-light text-sm mt-2 max-w-xs">
              The B2B marketplace for AI-powered pet accessories. List, sell,
              and scale. 🐾
            </p>
          </div>
          <div>
            <h4 className="font-montserrat font-semibold text-bark text-sm mb-4">
              For Sellers
            </h4>
            <ul className="space-y-2">
              {forSellers.map(({ href, label }) => (
                <li key={href + label}>
                  <Link href={href} className="text-bark-light hover:text-paw-coral text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-montserrat font-semibold text-bark text-sm mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2">
              {marketplace.map(({ href, label }) => (
                <li key={href + label}>
                  <Link href={href} className="text-bark-light hover:text-paw-coral text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-montserrat font-semibold text-bark text-sm mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              {resources.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-bark-light hover:text-paw-coral text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-montserrat font-semibold text-bark text-sm mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {company.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-bark-light hover:text-paw-coral text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/pricing"
              className="inline-block mt-4 font-montserrat font-semibold text-paw-coral text-sm hover:underline"
            >
              Pricing
            </Link>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-warm-gray flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-bark-light text-sm">
            © {new Date().getFullYear()} Furrever Smart. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-bark-light hover:text-bark text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-bark-light hover:text-bark text-sm transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-bark-light hover:text-bark text-sm transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
