"use client";

import Link from "next/link";
import {
  Brain,
  BarChart3,
  Globe,
  Truck,
  Shield,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-powered product listing",
    description:
      "Smart listing tools auto-generate descriptions, optimize pricing, and categorize your AI pet products for maximum visibility.",
    color: "paw-coral",
    bg: "bg-paw-coral/10",
  },
  {
    icon: BarChart3,
    title: "Real-time analytics",
    description:
      "Track product views, quote requests, and conversion rates. Data-driven insights to refine your product catalog.",
    color: "paw-teal",
    bg: "bg-paw-teal/10",
  },
  {
    icon: Globe,
    title: "Global retailer network",
    description:
      "Connect with verified pet retailers in 180+ countries. Your AI products gain instant exposure to qualified B2B buyers.",
    color: "paw-purple",
    bg: "bg-paw-purple/10",
  },
  {
    icon: Truck,
    title: "Automated fulfillment",
    description:
      "Seamless logistics from warehouse to retailer. Automated routing, tracking, and delivery confirmation.",
    color: "pet-orange",
    bg: "bg-pet-orange/10",
  },
  {
    icon: Shield,
    title: "Verified seller program",
    description:
      "Build trust with retailers through our verification badge. Quality-assured listings drive higher conversion.",
    color: "paw-teal",
    bg: "bg-paw-teal/10",
  },
  {
    icon: Headphones,
    title: "Dedicated seller support",
    description:
      "24/7 seller support team to help you optimize listings, resolve issues, and grow your B2B pet tech business.",
    color: "paw-coral",
    bg: "bg-paw-coral/10",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark text-center mb-4">
          Everything you need to sell AI pet tech 🚀
        </h2>
        <p className="text-bark-light text-center max-w-2xl mx-auto mb-4">
          The complete toolkit to list, manage, and scale your AI-powered pet
          accessories business on our B2B marketplace.
        </p>
        <p className="text-bark-light/70 text-center max-w-xl mx-auto mb-16">
          From product listing and analytics to global fulfillment, we provide
          everything sellers need to reach retailers worldwide.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description, color, bg }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm-lg transition-all hover:-translate-y-1"
            >
              <div
                className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <Icon className={`w-6 h-6 text-${color}`} />
              </div>
              <h3 className="font-montserrat font-semibold text-lg text-bark mb-2">
                {title}
              </h3>
              <p className="text-bark-light text-sm">{description}</p>
            </div>
          ))}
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
