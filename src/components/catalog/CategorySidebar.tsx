"use client";

import { CATEGORIES, type Category } from "@/lib/categories";

interface CategorySidebarProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categoryEmojis: Record<string, string> = {
  All: "🐾",
  "Smart Feeders": "🍽️",
  "AI Health Trackers": "💓",
  "Interactive Play": "🎾",
  "Smart Wearables": "⌚",
  "Automated Care": "🤖",
};

export default function CategorySidebar({ activeCategory, onCategoryChange }: CategorySidebarProps) {
  return (
    <div className="w-56 shrink-0">
      <h3 className="font-montserrat font-semibold text-bark mb-4">Categories</h3>
      <ul className="space-y-1">
        {CATEGORIES.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => onCategoryChange(cat)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeCategory === cat
                  ? "bg-paw-coral/10 text-paw-coral"
                  : "text-bark-light hover:bg-cream hover:text-bark"
                }`}
            >
              <span>{categoryEmojis[cat] ?? "📦"}</span>
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
