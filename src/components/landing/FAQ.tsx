"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is Furrever Smart?",
    a: "Furrever Smart is a B2B marketplace for AI-powered pet accessories. Sellers list their smart pet products—from AI feeders and health trackers to interactive toys—and connect with verified pet retailers worldwide. We handle discovery, quoting, and fulfillment.",
  },
  {
    q: "How do I list my products on Furrever Smart?",
    a: "Create a free seller account, then use our AI-assisted listing tool to add products. Upload images, set wholesale pricing tiers, and add tech specs. Our AI engine auto-generates optimized descriptions and categorizes products for maximum retailer visibility.",
  },
  {
    q: "What types of products can I sell?",
    a: "Furrever Smart focuses on AI-powered and smart pet accessories: smart feeders, AI health trackers, GPS wearables, interactive robotic toys, automated care systems, and related IoT pet technology. All products should incorporate intelligent features.",
  },
  {
    q: "Are there any fees to sell on Furrever Smart?",
    a: "We offer a free Starter plan for up to 10 listings. Our Growth plan ($49/mo) includes unlimited listings, analytics, and priority placement. Enterprise sellers get custom pricing with a dedicated account manager, API access, and premium support.",
  },
  {
    q: "How does fulfillment work?",
    a: "You can fulfill orders yourself or use our automated fulfillment network. Our US and China-based warehouses handle storage, packing, and shipping. Orders are routed automatically and retailers receive tracking updates in real time.",
  },
  {
    q: "How do retailers find my products?",
    a: "Our AI matching engine recommends your products to relevant retailers based on their purchase history, location, and category preferences. Products also appear in category browsing, search results, and our curated 'trending' collections.",
  },
  {
    q: "Is Furrever Smart suitable for small manufacturers?",
    a: "Absolutely! We designed the platform for businesses of all sizes. Whether you're a startup with one AI pet product or an established manufacturer with hundreds of SKUs, our tools scale with you. Many of our most successful sellers started with just a handful of listings.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-bark text-center mb-12">
          Frequently asked questions 🤔
        </h2>
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div
              key={q}
              className="rounded-xl bg-white border border-warm-gray overflow-hidden shadow-warm-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-montserrat font-semibold text-bark hover:bg-cream/50 transition-colors"
              >
                {q}
                <ChevronDown
                  className={`w-5 h-5 text-paw-coral shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""
                    }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4 pt-0">
                  <p className="text-bark-light text-sm">{a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
