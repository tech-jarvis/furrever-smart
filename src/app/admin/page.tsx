"use client";

import Link from "next/link";
import { Package, ShoppingBag, DollarSign, Plus, ListChecks, Sparkles } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <Sparkles className="w-6 h-6 text-paw-purple" />
        <h1 className="font-montserrat font-bold text-3xl text-bark">Admin Dashboard</h1>
      </div>
      <p className="text-bark-light mb-8">Platform overview and quick actions. 🛠️</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm transition-all">
          <Package className="w-10 h-10 text-paw-coral mb-3" />
          <p className="text-bark-light text-sm">Total Listings</p>
          <p className="text-2xl font-montserrat font-bold text-bark">9</p>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm transition-all">
          <ShoppingBag className="w-10 h-10 text-paw-teal mb-3" />
          <p className="text-bark-light text-sm">Total Orders</p>
          <p className="text-2xl font-montserrat font-bold text-bark">0</p>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-warm-gray hover:shadow-warm transition-all">
          <DollarSign className="w-10 h-10 text-paw-purple mb-3" />
          <p className="text-bark-light text-sm">Revenue</p>
          <p className="text-2xl font-montserrat font-bold text-bark">$0.00</p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white border border-warm-gray">
        <h2 className="font-montserrat font-semibold text-bark mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link href="/admin/listings"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-paw-purple to-paw-teal text-white font-semibold hover:shadow-teal-glow transition-all">
            <Plus className="w-4 h-4" /> Add Listing
          </Link>
          <Link href="/admin/orders"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-warm-gray text-bark-light hover:border-paw-purple hover:text-paw-purple transition-colors font-medium">
            <ListChecks className="w-4 h-4" /> View Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
