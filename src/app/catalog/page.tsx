"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/landing/Footer";
import CategorySidebar from "@/components/catalog/CategorySidebar";
import ProductCard from "@/components/catalog/ProductCard";
import { getProducts, addToBulkQuote, getBulkQuote, removeFromBulkQuote } from "@/lib/mock-db";
import type { Product } from "@/lib/mock-db";
import type { Category } from "@/lib/categories";
import { ShoppingCart, X, Send } from "lucide-react";

export default function CatalogPage() {
  const allProducts = getProducts();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [bulkQuote, setBulkQuote] = useState(getBulkQuote());

  const filteredProducts = activeCategory === "All" ? allProducts : allProducts.filter((p) => p.category === activeCategory);

  const handleAddToBulkQuote = (product: Product) => {
    addToBulkQuote({ productId: product.id, productName: product.name, sku: product.sku, quantity: 1 }, product.wholesalePrice);
    setBulkQuote(getBulkQuote());
  };

  const handleRemoveFromQuote = (productId: string) => {
    removeFromBulkQuote(productId);
    setBulkQuote(getBulkQuote());
  };

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 pt-4">
            <h1 className="font-montserrat font-bold text-3xl text-bark mb-2">AI Pet Product Catalog 🐾</h1>
            <p className="text-bark-light">Browse smart pet accessories from verified sellers worldwide.</p>
          </div>

          <div className="flex gap-8">
            <div className="hidden md:block">
              <CategorySidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
            </div>
            <div className="flex-1">
              <div className="md:hidden mb-4">
                <select value={activeCategory} onChange={(e) => setActiveCategory(e.target.value as Category)}
                  className="w-full px-4 py-3 rounded-lg bg-white border border-warm-gray text-bark focus:outline-none focus:border-paw-coral">
                  <option value="All">All Categories</option>
                  <option value="Smart Feeders">Smart Feeders</option>
                  <option value="AI Health Trackers">AI Health Trackers</option>
                  <option value="Interactive Play">Interactive Play</option>
                  <option value="Smart Wearables">Smart Wearables</option>
                  <option value="Automated Care">Automated Care</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToBulkQuote={handleAddToBulkQuote} />
                ))}
              </div>
              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-bark-light text-lg">No products found in this category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {bulkQuote.length > 0 && (
        <div className="fixed bottom-6 right-6 w-80 bg-white border border-warm-gray rounded-2xl shadow-warm-lg p-5 z-40">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-montserrat font-semibold text-bark flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-paw-coral" /> Bulk Quote
            </h3>
            <span className="text-bark-light text-sm">{bulkQuote.length} items</span>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto mb-3">
            {bulkQuote.map((item) => (
              <div key={item.productId} className="flex items-center justify-between py-1.5 text-sm">
                <span className="text-bark truncate mr-2">{item.productName}</span>
                <div className="flex items-center gap-2">
                  <span className="text-paw-coral font-medium">${item.unitPrice.toFixed(2)}</span>
                  <button onClick={() => handleRemoveFromQuote(item.productId)} className="text-bark-light hover:text-paw-coral">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-semibold text-sm hover:shadow-coral-glow transition-all">
            <Send className="w-4 h-4" /> Request Quote
          </button>
        </div>
      )}

      <Footer />
    </main>
  );
}
