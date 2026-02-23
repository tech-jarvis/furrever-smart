"use client";

import { useState } from "react";
import type { Product } from "@/lib/mock-db";
import { CATEGORIES } from "@/lib/categories";

interface AddListingFormProps {
  onAdd: (product: Omit<Product, "id" | "createdAt">) => void;
}

export default function AddListingForm({ onAdd }: AddListingFormProps) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("Smart Feeders");
  const [techSpecs, setTechSpecs] = useState("");
  const [wholesalePrice, setWholesalePrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(wholesalePrice);
    if (!name || !sku || isNaN(price) || price <= 0) return;
    onAdd({
      name, sku, category, techSpecs, wholesalePrice: price,
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
      sellerId: "admin", sellerName: "Admin",
    });
    setName(""); setSku(""); setCategory("Smart Feeders"); setTechSpecs(""); setWholesalePrice(""); setImageUrl("");
  };

  const categories = CATEGORIES.filter((c) => c !== "All");

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h3 className="font-montserrat font-semibold text-lg text-bark">Add New Listing</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-bark-light text-sm font-medium mb-2">Product Name *</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-purple" placeholder="Product name" required />
        </div>
        <div>
          <label className="block text-bark-light text-sm font-medium mb-2">SKU *</label>
          <input type="text" value={sku} onChange={(e) => setSku(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-purple" placeholder="SKU" required />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-bark-light text-sm font-medium mb-2">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark focus:outline-none focus:border-paw-purple">
            {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-bark-light text-sm font-medium mb-2">Wholesale Price ($) *</label>
          <input type="number" step="0.01" min="0" value={wholesalePrice} onChange={(e) => setWholesalePrice(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-purple" placeholder="89.99" required />
        </div>
      </div>
      <div>
        <label className="block text-bark-light text-sm font-medium mb-2">Tech Specs</label>
        <input type="text" value={techSpecs} onChange={(e) => setTechSpecs(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-purple" placeholder="e.g. Edge AI, 6L capacity" />
      </div>
      <div>
        <label className="block text-bark-light text-sm font-medium mb-2">Image URL</label>
        <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-purple" placeholder="https://..." />
      </div>
      <button type="submit"
        className="px-6 py-3 rounded-full bg-gradient-to-r from-paw-purple to-paw-teal text-white font-montserrat font-semibold hover:shadow-teal-glow transition-all">
        Add Listing
      </button>
    </form>
  );
}
