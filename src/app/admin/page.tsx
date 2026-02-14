import Link from "next/link";
import { Package, ShoppingBag, TrendingUp } from "lucide-react";
import { getProducts } from "@/lib/mock-db";

/**
 * Admin Dashboard - overview with quick stats and links
 */
export default function AdminDashboardPage() {
  const products = getProducts();

  return (
    <div className="p-8">
      <h1 className="font-montserrat font-bold text-3xl text-white mb-2">
        Dashboard
      </h1>
      <p className="text-slate-400 mb-8">
        Welcome to the Furrever Smart admin portal.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 rounded-2xl bg-slate/60 border border-slate-600/50">
          <Package className="w-10 h-10 text-electric-mint mb-3" />
          <p className="text-slate-400 text-sm">Active Listings</p>
          <p className="text-2xl font-montserrat font-bold text-white">
            {products.length}
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-slate/60 border border-slate-600/50">
          <ShoppingBag className="w-10 h-10 text-deep-cobalt mb-3" />
          <p className="text-slate-400 text-sm">Orders (Mock)</p>
          <p className="text-2xl font-montserrat font-bold text-white">0</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate/60 border border-slate-600/50">
          <TrendingUp className="w-10 h-10 text-electric-mint mb-3" />
          <p className="text-slate-400 text-sm">Revenue (Mock)</p>
          <p className="text-2xl font-montserrat font-bold text-white">$0</p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-slate/40 border border-slate-600/50">
        <h2 className="font-montserrat font-semibold text-white mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/admin/listings"
            className="px-5 py-2.5 rounded-lg bg-electric-mint/20 text-electric-mint font-medium hover:bg-electric-mint/30 transition-colors"
          >
            Add New Listing
          </Link>
          <Link
            href="/admin/orders"
            className="px-5 py-2.5 rounded-lg border border-slate-500 text-slate-400 hover:border-electric-mint hover:text-electric-mint transition-colors"
          >
            View Orders
          </Link>
          <Link
            href="/catalog"
            className="px-5 py-2.5 rounded-lg border border-slate-500 text-slate-400 hover:border-electric-mint hover:text-electric-mint transition-colors"
          >
            View Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
