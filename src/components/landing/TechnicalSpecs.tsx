"use client";

import {
  Zap,
  Shield,
  Wifi,
  Cpu,
  Battery,
  Smartphone,
} from "lucide-react";

/**
 * Technical Specifications grid with glowing icons and minimalist cards
 */

const specs = [
  {
    icon: Zap,
    title: "< 0.05s Latency",
    description: "Real-time processing with edge-compute architecture",
  },
  {
    icon: Shield,
    title: "AES-256 Encryption",
    description: "Military-grade security for all device communications",
  },
  {
    icon: Wifi,
    title: "Bluetooth 5.2",
    description: "Low-energy connectivity with extended range",
  },
  {
    icon: Cpu,
    title: "Edge AI",
    description: "On-device inference, zero cloud dependency",
  },
  {
    icon: Battery,
    title: "30-Day Battery",
    description: "Optimized power management across all wearables",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform",
    description: "iOS and Android apps with unified API",
  },
];

export default function TechnicalSpecs() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-white text-center mb-4">
          Technical Specifications
        </h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
          Built for reliability at scale. Every specification engineered for
          enterprise deployment.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specs.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group p-6 rounded-2xl bg-slate/50 border border-slate-600/50 hover:border-electric-mint/40 transition-all hover:shadow-glow/50"
            >
              <div className="w-12 h-12 rounded-xl bg-electric-mint/10 flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow">
                <Icon className="w-6 h-6 text-electric-mint" />
              </div>
              <h3 className="font-montserrat font-semibold text-lg text-white mb-2">
                {title}
              </h3>
              <p className="text-slate-400 text-sm">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
