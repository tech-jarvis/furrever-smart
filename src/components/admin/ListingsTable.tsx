"use client";

import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import type { Product } from "@/lib/mock-db";

interface ListingsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

/**
 * Data table displaying active listings with edit/delete actions
 */
export default function ListingsTable({
  products,
  onEdit,
  onDelete,
}: ListingsTableProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        No listings yet. Add one above.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-600">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-800/80">
            <th className="text-left px-4 py-4 text-slate-400 font-medium text-sm">
              Product
            </th>
            <th className="text-left px-4 py-4 text-slate-400 font-medium text-sm">
              SKU
            </th>
            <th className="text-left px-4 py-4 text-slate-400 font-medium text-sm">
              Category
            </th>
            <th className="text-left px-4 py-4 text-slate-400 font-medium text-sm">
              Price
            </th>
            <th className="text-right px-4 py-4 text-slate-400 font-medium text-sm">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t border-slate-600 hover:bg-slate-800/30"
            >
              <td className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-700 shrink-0">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <span className="text-white font-medium">{product.name}</span>
                </div>
              </td>
              <td className="px-4 py-4 text-slate-400">{product.sku}</td>
              <td className="px-4 py-4 text-slate-400">{product.category}</td>
              <td className="px-4 py-4 text-electric-mint font-medium">
                ${product.wholesalePrice.toFixed(2)}
              </td>
              <td className="px-4 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="p-2 rounded-lg text-slate-400 hover:text-deep-cobalt hover:bg-slate-700"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-700"
                    title="Delete"
                  >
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
