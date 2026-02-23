"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingBag, UserCircle, PawPrint, LogOut } from "lucide-react";

const navItems = [
    { href: "/seller", label: "Dashboard", icon: LayoutDashboard },
    { href: "/seller/products", label: "My Products", icon: Package },
    { href: "/seller/orders", label: "Orders", icon: ShoppingBag },
    { href: "/seller/profile", label: "Profile", icon: UserCircle },
];

export default function SellerSidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 shrink-0 bg-white border-r border-warm-gray min-h-screen flex flex-col">
            <div className="p-6 border-b border-warm-gray">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-paw-coral to-paw-pink flex items-center justify-center">
                        <PawPrint className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-montserrat font-bold text-bark">Furrever Smart</span>
                </Link>
                <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-paw-teal/10 w-fit">
                    <Package className="w-3.5 h-3.5 text-paw-teal" />
                    <span className="text-paw-teal text-xs font-medium">Seller Portal</span>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map(({ href, label, icon: Icon }) => {
                    const isActive = href === "/seller" ? pathname === "/seller" : pathname.startsWith(href);
                    return (
                        <Link key={href} href={href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                    ? "bg-paw-coral/10 text-paw-coral"
                                    : "text-bark-light hover:text-bark hover:bg-cream"
                                }`}>
                            <Icon className="w-5 h-5 shrink-0" /> {label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-warm-gray">
                <Link href="/" className="flex items-center gap-2 px-4 py-2 text-bark-light text-sm hover:text-bark transition-colors">
                    <LogOut className="w-4 h-4" /> Back to Site
                </Link>
            </div>
        </aside>
    );
}
