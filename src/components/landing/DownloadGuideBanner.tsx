"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function DownloadGuideBanner() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-paw-teal/10 to-paw-purple/10 border-y border-warm-gray">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-montserrat font-bold text-2xl sm:text-3xl text-bark mb-4">
          Download the AI Pet Seller Success Guide 📖
        </h2>
        <p className="text-bark-light text-sm mb-8">
          A step-by-step playbook for listing your AI-powered pet products,
          optimizing your catalog, and closing your first wholesale deals.
        </p>
        <Link
          href="/resources/guide"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-paw-teal text-paw-teal font-montserrat font-semibold text-sm hover:bg-paw-teal hover:text-white transition-all"
        >
          <BookOpen className="w-4 h-4" />
          Download Free Guide
        </Link>
      </div>
    </section>
  );
}
