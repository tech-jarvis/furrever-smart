"use client";

import { CATEGORIES, type Category } from "@/lib/categories";

interface CategorySidebarProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

/**
 * Sidebar for filtering products by category
 */
export default function CategorySidebar({
  selectedCategory,
  onSelectCategory,
}: CategorySidebarProps) {
  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="sticky top-24 p-4 rounded-2xl bg-slate/60 border border-slate-600/50">
        <h3 className="font-montserrat font-semibold text-white mb-4">
          Categories
        </h3>
        <nav className="space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-electric-mint/20 text-electric-mint"
                  : "text-slate-400 hover:text-white hover:bg-slate-600/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
