"use client";

import Link from "next/link";
import { UserPlus, Package, Store, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create your seller account",
    description: "Sign up in seconds and set up your seller profile. Tell retailers about your company and AI pet product range.",
    color: "text-paw-coral",
    bg: "bg-paw-coral/10",
    num: "bg-paw-coral",
  },
  {
    icon: Package,
    title: "List your AI products",
    description: "Add your smart pet accessories with our AI-assisted listing tool. Auto-generated specs, pricing tiers, and optimized images.",
    color: "text-paw-teal",
    bg: "bg-paw-teal/10",
    num: "bg-paw-teal",
  },
  {
    icon: Store,
    title: "Connect with retailers",
    description: "Retailers discover your products, request bulk quotes, and place wholesale orders directly through the marketplace.",
    color: "text-paw-purple",
    bg: "bg-paw-purple/10",
    num: "bg-paw-purple",
  },
  {
    icon: TrendingUp,
    title: "Scale & earn",
    description: "Track analytics, optimize listings, and grow your B2B revenue. Automated fulfillment handles the rest.",
    color: "text-pet-orange",
    bg: "bg-pet-orange/10",
    num: "bg-pet-orange",
  },
];

export default function StepsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark text-center mb-4">
          Start selling in 4 simple steps 🐾
        </h2>
        <p className="text-bark-light text-center max-w-2xl mx-auto mb-16">
          From signup to your first wholesale order — getting started takes minutes, not weeks.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map(({ icon: Icon, title, description, color, bg, num }, i) => (
            <div key={title} className="relative">
              <div className="p-6 rounded-2xl bg-cream border border-warm-gray h-full hover:shadow-warm transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-8 h-8 rounded-full ${num} flex items-center justify-center text-white font-montserrat font-bold text-sm`}>
                    {i + 1}
                  </div>
                  <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                </div>
                <h3 className="font-montserrat font-semibold text-lg text-bark mb-2">
                  {title}
                </h3>
                <p className="text-bark-light text-sm">{description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-warm-gray" />
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-bold text-lg hover:shadow-coral-glow transition-all"
          >
            Start Selling
          </Link>
        </div>
      </div>
    </section>
  );
}
