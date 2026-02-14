"use client";

import { useState } from "react";
import type { Product } from "@/lib/mock-db";

interface AddListingFormProps {
  onAdd: (product: Omit<Product, "id" | "createdAt">) => void;
}

/**
 * Add New Listing form with Product Name, SKU, Tech Specs, Wholesale Price, Image URL
 */
export default function AddListingForm({ onAdd }: AddListingFormProps) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("Smart Feeders");
  const [techSpecs, setTechSpecs] = useState("");
  const [wholesalePrice, setWholesalePrice] = useState("");
  const [imageUrl, setImageUrl] = useState(
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(wholesalePrice);
    if (!name || !sku || isNaN(price) || price <= 0) return;

    onAdd({
      name,
      sku,
      category,
      techSpecs,
      wholesalePrice: price,
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    });

    // Reset form
    setName("");
    setSku("");
    setTechSpecs("");
    setWholesalePrice("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h3 className="font-montserrat font-semibold text-lg text-white mb-4">
        Add New Listing
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-slate-400 text-sm font-medium mb-2">
            Product Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-electric-mint"
            placeholder="e.g. NeuroSync Smart Feeder Pro"
            required
          />
        </div>

        <div>
          <label className="block text-slate-400 text-sm font-medium mb-2">
            SKU
          </label>
          <input
            type="text"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-electric-mint"
            placeholder="e.g. NSF-PRO-2024"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-slate-400 text-sm font-medium mb-2">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:border-electric-mint"
        >
          <option value="Smart Feeders">Smart Feeders</option>
          <option value="AI Health Trackers">AI Health Trackers</option>
          <option value="Interactive Play">Interactive Play</option>
        </select>
      </div>

      <div>
        <label className="block text-slate-400 text-sm font-medium mb-2">
          Tech Specs
        </label>
        <textarea
          value={techSpecs}
          onChange={(e) => setTechSpecs(e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-electric-mint resize-none"
          placeholder="e.g. Edge AI, 6L capacity, Bluetooth 5.2"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-slate-400 text-sm font-medium mb-2">
            Wholesale Price ($)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={wholesalePrice}
            onChange={(e) => setWholesalePrice(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-electric-mint"
            placeholder="89.99"
            required
          />
        </div>

        <div>
          <label className="block text-slate-400 text-sm font-medium mb-2">
            Image URL
          </label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:outline-none focus:border-electric-mint"
            placeholder="https://..."
          />
        </div>
      </div>

      <button
        type="submit"
        className="px-6 py-3 rounded-lg bg-gradient-to-r from-electric-mint to-deep-cobalt text-charcoal font-montserrat font-semibold hover:shadow-glow transition-all"
      >
        Add Listing
      </button>
    </form>
  );
}
