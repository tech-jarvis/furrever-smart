"use client";

import Link from "next/link";
import { Package, Eye, TrendingUp, Plus, Store, UserCircle, Sparkles } from "lucide-react";
import { getCurrentSeller } from "@/lib/auth";
import { getProductsBySeller } from "@/lib/mock-db";

export default function SellerDashboardPage() {
    const seller = getCurrentSeller();
    const products = seller ? getProductsBySeller(seller.id) : [];

    return (
        <div className="p-8">
            <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-6 h-6 text-paw-coral" />
                    <h1 className="font-montserrat font-bold text-3xl text-bark">Seller Dashboard</h1>
                </div>
                <p className="text-bark-light">
                    {seller ? `Welcome back, ${seller.contactName}! Manage your AI pet product listings. 🐾` : "Log in to access your seller dashboard."}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm transition-all">
                    <Package className="w-10 h-10 text-paw-coral mb-3" />
                    <p className="text-bark-light text-sm">My Listings</p>
                    <p className="text-2xl font-montserrat font-bold text-bark">{products.length}</p>
                </div>
                <div className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm transition-all">
                    <Eye className="w-10 h-10 text-paw-teal mb-3" />
                    <p className="text-bark-light text-sm">Product Views (30d)</p>
                    <p className="text-2xl font-montserrat font-bold text-bark">
                        {products.length > 0 ? (products.length * 847).toLocaleString() : "0"}
                    </p>
                </div>
                <div className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm transition-all">
                    <TrendingUp className="w-10 h-10 text-paw-purple mb-3" />
                    <p className="text-bark-light text-sm">Revenue (Mock)</p>
                    <p className="text-2xl font-montserrat font-bold text-bark">
                        ${products.length > 0 ? (products.reduce((s, p) => s + p.wholesalePrice, 0) * 12).toFixed(0) : "0"}
                    </p>
                </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-warm-gray">
                <h2 className="font-montserrat font-semibold text-bark mb-4">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <Link href="/seller/products"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-paw-coral to-paw-pink text-white font-semibold hover:shadow-coral-glow transition-all">
                        <Plus className="w-4 h-4" /> Add Product
                    </Link>
                    <Link href="/catalog"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-paw-teal text-paw-teal hover:bg-paw-teal hover:text-white transition-colors font-medium">
                        <Store className="w-4 h-4" /> View Marketplace
                    </Link>
                    <Link href="/seller/profile"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-warm-gray text-bark-light hover:border-paw-purple hover:text-paw-purple transition-colors font-medium">
                        <UserCircle className="w-4 h-4" /> Edit Profile
                    </Link>
                </div>
            </div>

            {products.length > 0 && (
                <div className="mt-8 p-6 rounded-2xl bg-white border border-warm-gray">
                    <h2 className="font-montserrat font-semibold text-bark mb-4">Recent Listings</h2>
                    <div className="space-y-3">
                        {products.slice(0, 5).map((product) => (
                            <div key={product.id} className="flex items-center justify-between p-3 rounded-lg bg-cream">
                                <div>
                                    <p className="text-bark font-medium">{product.name}</p>
                                    <p className="text-bark-light text-sm">SKU: {product.sku} · {product.category}</p>
                                </div>
                                <span className="text-paw-coral font-semibold">${product.wholesalePrice.toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
