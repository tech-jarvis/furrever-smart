"use client";

import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/lib/mock-db";

interface ProductCardProps {
  product: Product;
  onAddToBulkQuote: (product: Product) => void;
}

/**
 * Product card displaying name, SKU, wholesale tiers, and Add to Bulk Quote button
 */
export default function ProductCard({ product, onAddToBulkQuote }: ProductCardProps) {
  const basePrice = product.wholesalePrice;
  const tiers = product.tiers ?? [];

  return (
    <div className="group rounded-2xl bg-slate/60 border border-slate-600/50 overflow-hidden hover:border-electric-mint/40 transition-all hover:shadow-glow/30">
      {/* Product image */}
      <div className="relative aspect-square bg-slate-800 overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-5">
        <h3 className="font-montserrat font-semibold text-lg text-white mb-1 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-slate-400 text-sm mb-3">SKU: {product.sku}</p>

        {/* Wholesale pricing tiers */}
        <div className="space-y-2 mb-4">
          <p className="text-electric-mint font-medium">
            Base: ${basePrice.toFixed(2)}/unit
          </p>
          {tiers.length > 0 && (
            <div className="text-slate-400 text-sm">
              {tiers.map((tier) => (
                <div key={tier.minQty}>
                  {tier.minQty}+ units: ${tier.price.toFixed(2)}/unit
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => onAddToBulkQuote(product)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-electric-mint to-deep-cobalt text-charcoal font-montserrat font-semibold hover:shadow-glow transition-all"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Bulk Quote
        </button>
      </div>
    </div>
  );
}
