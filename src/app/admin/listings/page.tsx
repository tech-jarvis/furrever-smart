"use client";

import { useState } from "react";
import AddListingForm from "@/components/admin/AddListingForm";
import ListingsTable from "@/components/admin/ListingsTable";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "@/lib/mock-db";
import type { Product } from "@/lib/mock-db";

/**
 * Admin Listings page - Add New Listing form + data table with edit/delete
 */
export default function AdminListingsPage() {
  const [products, setProducts] = useState(getProducts());
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const refreshProducts = () => setProducts(getProducts());

  const handleAdd = (product: Omit<Product, "id" | "createdAt">) => {
    addProduct(product);
    refreshProducts();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    // In a full implementation, open a modal or inline form with product data
    // For MVP, we show a simple alert - could be replaced with modal
    const newName = prompt("Edit product name:", product.name);
    if (newName) {
      updateProduct(product.id, { name: newName });
      refreshProducts();
    }
    setEditingProduct(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      deleteProduct(id);
      refreshProducts();
    }
  };

  return (
    <div className="p-8">
      <h1 className="font-montserrat font-bold text-3xl text-bark mb-2">
        Listings
      </h1>
      <p className="text-bark-light mb-8">
        Manage your product catalog. Add, edit, or remove listings.
      </p>

      {/* Add New Listing form */}
      <div className="mb-12 p-6 rounded-2xl bg-white border border-warm-gray shadow-warm">
        <AddListingForm onAdd={handleAdd} />
      </div>

      {/* Active listings table */}
      <div>
        <h2 className="font-montserrat font-semibold text-xl text-bark mb-4">
          Active Listings
        </h2>
        <ListingsTable
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
