"use client";

import Image from "next/image";
import { ShoppingCart, Store } from "lucide-react";
import type { Product } from "@/lib/mock-db";

interface ProductCardProps {
  product: Product;
  onAddToBulkQuote: (product: Product) => void;
}

export default function ProductCard({ product, onAddToBulkQuote }: ProductCardProps) {
  const basePrice = product.wholesalePrice;
  const tiers = product.tiers ?? [];

  return (
    <div className="group rounded-2xl bg-white border border-warm-gray overflow-hidden hover:shadow-warm-lg transition-all hover:-translate-y-1">
      <div className="relative aspect-square bg-cream overflow-hidden">
        <Image src={product.imageUrl} alt={product.name} fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-warm-gray shadow-warm-sm">
          <Store className="w-3 h-3 text-paw-teal" />
          <span className="text-xs text-bark font-medium">{product.sellerName}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-montserrat font-semibold text-lg text-bark mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-bark-light text-sm mb-1">SKU: {product.sku}</p>
        {product.techSpecs && <p className="text-bark-light/60 text-xs mb-3 line-clamp-1">{product.techSpecs}</p>}
        <div className="space-y-2 mb-4">
          <p className="text-paw-coral font-semibold">Base: ${basePrice.toFixed(2)}/unit</p>
          {tiers.length > 0 && (
            <div className="text-bark-light text-sm">
              {tiers.map((tier) => (<div key={tier.minQty}>{tier.minQty}+ units: ${tier.price.toFixed(2)}/unit</div>))}
            </div>
          )}
        </div>
        <button onClick={() => onAddToBulkQuote(product)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-semibold hover:shadow-coral-glow transition-all">
          <ShoppingCart className="w-4 h-4" /> Add to Bulk Quote
        </button>
      </div>
    </div>
  );
}
