"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings,
  Shield,
} from "lucide-react";

/**
 * Left-hand navigation sidebar for Admin Dashboard
 * Secure-looking layout with icons and active states
 */

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/listings", label: "Listings", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-slate border-r border-slate-600 min-h-screen flex flex-col">
      {/* Brand + security badge */}
      <div className="p-6 border-b border-slate-600">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="font-montserrat font-bold text-electric-mint">
            Furrever Smart
          </span>
        </Link>
        <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-electric-mint/10 w-fit">
          <Shield className="w-3.5 h-3.5 text-electric-mint" />
          <span className="text-electric-mint text-xs font-medium">
            Admin Portal
          </span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-electric-mint/20 text-electric-mint"
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-600">
        <Link
          href="/"
          className="block text-slate-500 text-sm hover:text-slate-400"
        >
          ← Back to Site
        </Link>
      </div>
    </aside>
  );
}
