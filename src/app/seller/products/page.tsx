"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Package, X } from "lucide-react";
import { getCurrentSeller } from "@/lib/auth";
import { getProductsBySeller, addProduct, updateProduct, deleteProduct, type Product } from "@/lib/mock-db";
import { CATEGORIES } from "@/lib/categories";

export default function SellerProductsPage() {
    const seller = getCurrentSeller();
    const [refreshKey, setRefreshKey] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [name, setName] = useState("");
    const [sku, setSku] = useState("");
    const [category, setCategory] = useState("Smart Feeders");
    const [techSpecs, setTechSpecs] = useState("");
    const [wholesalePrice, setWholesalePrice] = useState("");
    const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop");

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const products = useMemo(() => (seller ? getProductsBySeller(seller.id) : []), [seller, refreshKey]);

    const resetForm = () => { setName(""); setSku(""); setCategory("Smart Feeders"); setTechSpecs(""); setWholesalePrice(""); setImageUrl("https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop"); setEditingProduct(null); setShowForm(false); };

    const handleEdit = (p: Product) => { setName(p.name); setSku(p.sku); setCategory(p.category); setTechSpecs(p.techSpecs); setWholesalePrice(String(p.wholesalePrice)); setImageUrl(p.imageUrl); setEditingProduct(p); setShowForm(true); };
    const handleDelete = (id: string) => { deleteProduct(id); setRefreshKey((k) => k + 1); };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!seller) return;
        const price = parseFloat(wholesalePrice);
        if (!name || !sku || isNaN(price) || price <= 0) return;
        if (editingProduct) {
            updateProduct(editingProduct.id, { name, sku, category, techSpecs, wholesalePrice: price, imageUrl });
        } else {
            addProduct({ name, sku, category, techSpecs, wholesalePrice: price, imageUrl, sellerId: seller.id, sellerName: seller.companyName });
        }
        resetForm();
        setRefreshKey((k) => k + 1);
    };

    const categories = CATEGORIES.filter((c) => c !== "All");

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-montserrat font-bold text-3xl text-bark mb-1">My Products</h1>
                    <p className="text-bark-light">Manage your AI pet product listings 🐾</p>
                </div>
                {!showForm && (
                    <button onClick={() => setShowForm(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-semibold hover:shadow-coral-glow transition-all">
                        <Plus className="w-4 h-4" /> Add Product
                    </button>
                )}
            </div>

            {showForm && (
                <div className="mb-8 p-6 rounded-2xl bg-white border border-paw-coral/30 shadow-warm">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="font-montserrat font-semibold text-lg text-bark">{editingProduct ? "Edit Product" : "Add New Product"}</h3>
                        <button onClick={resetForm} className="p-2 text-bark-light hover:text-bark"><X className="w-5 h-5" /></button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-bark-light text-sm font-medium mb-2">Product Name *</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral" placeholder="e.g. NeuroSync Smart Feeder Pro" required />
                            </div>
                            <div>
                                <label className="block text-bark-light text-sm font-medium mb-2">SKU *</label>
                                <input type="text" value={sku} onChange={(e) => setSku(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral" placeholder="e.g. NSF-PRO-2024" required />
                            </div>
                        </div>
                        <div>
                            <label className="block text-bark-light text-sm font-medium mb-2">Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark focus:outline-none focus:border-paw-coral">
                                {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-bark-light text-sm font-medium mb-2">AI / Tech Specs</label>
                            <textarea value={techSpecs} onChange={(e) => setTechSpecs(e.target.value)} rows={2}
                                className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral resize-none" placeholder="e.g. Edge AI, 6L capacity, Bluetooth 5.2" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-bark-light text-sm font-medium mb-2">Wholesale Price ($) *</label>
                                <input type="number" step="0.01" min="0" value={wholesalePrice} onChange={(e) => setWholesalePrice(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral" placeholder="89.99" required />
                            </div>
                            <div>
                                <label className="block text-bark-light text-sm font-medium mb-2">Image URL</label>
                                <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-cream border border-warm-gray text-bark placeholder-bark-light/50 focus:outline-none focus:border-paw-coral" placeholder="https://..." />
                            </div>
                        </div>
                        <button type="submit"
                            className="px-6 py-3 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-montserrat font-semibold hover:shadow-coral-glow transition-all">
                            {editingProduct ? "Save Changes" : "Add Product"}
                        </button>
                    </form>
                </div>
            )}

            {products.length === 0 ? (
                <div className="text-center py-16">
                    <Package className="w-16 h-16 text-warm-gray mx-auto mb-4" />
                    <p className="text-bark-light mb-2">No products listed yet</p>
                    <p className="text-bark-light/60 text-sm">Click &quot;Add Product&quot; to list your first AI pet accessory.</p>
                </div>
            ) : (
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
                                            <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-warm-gray shrink-0">
                                                <Image src={product.imageUrl} alt={product.name} fill className="object-cover" sizes="48px" />
                                            </div>
                                            <span className="text-bark font-medium">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-bark-light">{product.sku}</td>
                                    <td className="px-4 py-4 text-bark-light">{product.category}</td>
                                    <td className="px-4 py-4 text-paw-coral font-medium">${product.wholesalePrice.toFixed(2)}</td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => handleEdit(product)} className="p-2 rounded-lg text-bark-light hover:text-paw-teal hover:bg-cream" title="Edit"><Pencil className="w-4 h-4" /></button>
                                            <button onClick={() => handleDelete(product.id)} className="p-2 rounded-lg text-bark-light hover:text-paw-coral hover:bg-cream" title="Delete"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
