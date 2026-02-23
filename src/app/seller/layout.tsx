import SellerSidebar from "@/components/seller/SellerSidebar";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex bg-cream">
            <SellerSidebar />
            <main className="flex-1 overflow-auto">{children}</main>
        </div>
    );
}
