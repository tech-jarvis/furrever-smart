"use client";

import Link from "next/link";
import { Headphones, GraduationCap, Users } from "lucide-react";

const supportItems = [
  {
    icon: Headphones,
    title: "Dedicated seller support",
    description: "Our team is available around the clock to help you optimize listings, resolve order issues, and grow your AI pet product business.",
    color: "text-paw-coral",
    bg: "bg-paw-coral/10",
  },
  {
    icon: GraduationCap,
    title: "Seller academy & onboarding",
    description: "Step-by-step guides, video tutorials, and live webinars to help you master product listing, pricing strategies, and marketplace best practices.",
    color: "text-paw-purple",
    bg: "bg-paw-purple/10",
  },
  {
    icon: Users,
    title: "Seller community",
    description: "Connect with other AI pet tech sellers, share insights, and collaborate. Our community forum and Slack channel keep you plugged in.",
    color: "text-paw-teal",
    bg: "bg-paw-teal/10",
  },
];

export default function SupportSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark text-center mb-4">
          Support that helps you sell more 🤝
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {supportItems.map(({ icon: Icon, title, description, color, bg }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-cream border border-warm-gray hover:shadow-warm-lg transition-all hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 ${color}`} />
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
