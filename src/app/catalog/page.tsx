"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/catalog/ProductCard";
import CategorySidebar from "@/components/catalog/CategorySidebar";
import {
  getProductsByCategory,
  addToBulkQuote,
  getBulkQuote,
  removeFromBulkQuote,
} from "@/lib/mock-db";
import type { Category } from "@/lib/categories";
import { ArrowLeft } from "lucide-react";

/**
 * B2B Product Catalog - scalable grid with filtering and bulk quote
 */
export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [bulkQuote, setBulkQuote] = useState(getBulkQuote());
  const [showQuotePanel, setShowQuotePanel] = useState(false);

  // Filter products by selected category (client-side for mock; in prod would use API)
  const products = useMemo(
    () => getProductsByCategory(selectedCategory),
    [selectedCategory]
  );

  const handleAddToBulkQuote = (product: {
    id: string;
    name: string;
    sku: string;
    wholesalePrice: number;
  }) => {
    addToBulkQuote(
      {
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        quantity: 1,
      },
      product.wholesalePrice
    );
    setBulkQuote(getBulkQuote());
    setShowQuotePanel(true);
  };

  const handleRemoveFromQuote = (productId: string) => {
    removeFromBulkQuote(productId);
    setBulkQuote(getBulkQuote());
  };

  const totalAmount = bulkQuote.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );

  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-electric-mint mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="font-montserrat font-bold text-3xl sm:text-4xl text-white">
              B2B Product Catalog
            </h1>
            <p className="text-slate-400 mt-2">
              Browse our AI-powered pet accessories. Add items to request a bulk
              quote.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <CategorySidebar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* Product grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToBulkQuote={handleAddToBulkQuote}
                  />
                ))}
              </div>

              {products.length === 0 && (
                <div className="text-center py-16 text-slate-400">
                  No products in this category.
                </div>
              )}
            </div>

            {/* Bulk Quote floating panel */}
            {showQuotePanel && (
              <div className="lg:w-80 shrink-0">
                <div className="sticky top-24 p-5 rounded-2xl bg-slate/80 border border-electric-mint/30">
                  <h3 className="font-montserrat font-semibold text-white mb-4">
                    Bulk Quote ({bulkQuote.length} items)
                  </h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {bulkQuote.map((item) => (
                      <div
                        key={item.productId}
                        className="flex items-start justify-between gap-2 p-3 rounded-lg bg-slate-800/50"
                      >
                        <div className="min-w-0">
                          <p className="text-white text-sm font-medium truncate">
                            {item.productName}
                          </p>
                          <p className="text-slate-400 text-xs">
                            {item.quantity} × ${item.unitPrice.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveFromQuote(item.productId)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-600">
                    <p className="text-electric-mint font-semibold text-lg">
                      Total: ${totalAmount.toFixed(2)}
                    </p>
                    <button className="w-full mt-3 py-3 rounded-xl bg-electric-mint text-charcoal font-semibold hover:shadow-glow">
                      Request Quote
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
