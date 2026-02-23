"use client";

import Link from "next/link";
import { Brain, Zap, Truck, DollarSign, Globe, ShieldCheck } from "lucide-react";

const platformItems = [
  {
    icon: Brain,
    title: "AI-powered product visibility",
    description:
      "Our AI engine matches your products with the right retailers. Smart recommendations boost your listing views and quote requests.",
    color: "text-paw-coral",
    bg: "bg-paw-coral/10",
  },
  {
    icon: Zap,
    title: "Instant listing, zero friction",
    description:
      "List products in minutes with our AI-assisted form. Auto-generated specs, optimized images, and category suggestions.",
    color: "text-pet-orange",
    bg: "bg-pet-orange/10",
  },
  {
    icon: Truck,
    title: "Automated fulfillment network",
    description:
      "Leverage our US and international fulfillment centers. Orders are routed, packed, and shipped automatically.",
    color: "text-paw-teal",
    bg: "bg-paw-teal/10",
  },
];

const businessItems = [
  {
    icon: DollarSign,
    title: "Transparent pricing, better margins",
    description:
      "No hidden fees or commission surprises. Clear seller tiers so you keep more profit from every wholesale deal.",
    color: "text-pet-amber",
    bg: "bg-pet-amber/10",
  },
  {
    icon: Globe,
    title: "Reach retailers in 180+ countries",
    description:
      "Your AI pet products gain global exposure. Localized catalog pages and multi-currency support included.",
    color: "text-paw-purple",
    bg: "bg-paw-purple/10",
  },
  {
    icon: ShieldCheck,
    title: "Quality assurance & trust",
    description:
      "Verified seller badges, product quality checks, and buyer protection programs build lasting retailer relationships.",
    color: "text-paw-teal",
    bg: "bg-paw-teal/10",
  },
];

export default function PlatformBenefits() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark text-center mb-4">
          Built for AI pet product sellers 🐕
        </h2>

        <div className="space-y-16 mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {platformItems.map(({ icon: Icon, title, description, color, bg }) => (
              <div key={title} className="text-center">
                <div className={`w-14 h-14 rounded-xl ${bg} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-7 h-7 ${color}`} />
                </div>
                <h3 className="font-montserrat font-semibold text-lg text-bark mb-2">
                  {title}
                </h3>
                <p className="text-bark-light text-sm">{description}</p>
              </div>
            ))}
          </div>

          <h3 className="font-montserrat font-bold text-2xl text-bark text-center">
            A marketplace designed for real pet tech businesses 💡
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessItems.map(({ icon: Icon, title, description, color, bg }) => (
              <div key={title} className="text-center">
                <div className={`w-14 h-14 rounded-xl ${bg} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-7 h-7 ${color}`} />
                </div>
                <h3 className="font-montserrat font-semibold text-lg text-bark mb-2">
                  {title}
                </h3>
                <p className="text-bark-light text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-semibold text-sm hover:shadow-coral-glow transition-all"
          >
            Start Selling
          </Link>
        </div>
      </div>
    </section>
  );
}
