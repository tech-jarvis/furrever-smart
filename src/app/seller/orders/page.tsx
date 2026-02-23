"use client";

import { ShoppingBag } from "lucide-react";

export default function SellerOrdersPage() {
    return (
        <div className="p-8">
            <h1 className="font-montserrat font-bold text-3xl text-bark mb-2">Orders</h1>
            <p className="text-bark-light mb-8">Track and manage orders from retailers.</p>
            <div className="text-center py-20">
                <ShoppingBag className="w-16 h-16 text-warm-gray mx-auto mb-4" />
                <p className="text-bark-light text-lg mb-2">No orders yet 📦</p>
                <p className="text-bark-light/60 text-sm max-w-md mx-auto">
                    When retailers place orders for your AI pet products, they&apos;ll appear here. Focus on listing quality products to attract buyers.
                </p>
            </div>
        </div>
    );
}
