"use client";

import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import type { Product } from "@/lib/mock-db";

interface ListingsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export default function ListingsTable({ products, onEdit, onDelete }: ListingsTableProps) {
  if (products.length === 0) {
    return <p className="text-bark-light text-center py-8">No listings yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-warm-gray bg-white">
      <table className="w-full">
        <thead>
          <tr className="bg-cream">
            <th className="text-left px-4 py-4 text-bark-light font-medium text-sm">Product</th>
            <th className="text-left px-4 py-4 text-bark-light font-medium text-sm">SKU</th>
            <th className="text-left px-4 py-4 text-bark-light font-medium text-sm">Category</th>
            <th className="text-left px-4 py-4 text-bark-light font-medium text-sm">Price</th>
            <th className="text-right px-4 py-4 text-bark-light font-medium text-sm">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t border-warm-gray hover:bg-cream/50">
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-warm-gray shrink-0">
                    <Image src={product.imageUrl} alt={product.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <span className="text-bark font-medium">{product.name}</span>
                </div>
              </td>
              <td className="px-4 py-4 text-bark-light">{product.sku}</td>
              <td className="px-4 py-4 text-bark-light">{product.category}</td>
              <td className="px-4 py-4 text-paw-purple font-medium">${product.wholesalePrice.toFixed(2)}</td>
              <td className="px-4 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => onEdit(product)} className="p-2 rounded-lg text-bark-light hover:text-paw-teal hover:bg-cream" title="Edit">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => onDelete(product.id)} className="p-2 rounded-lg text-bark-light hover:text-paw-coral hover:bg-cream" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
