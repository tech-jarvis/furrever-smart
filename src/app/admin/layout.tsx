import AdminSidebar from "@/components/admin/AdminSidebar";

/**
 * Admin layout - wraps all /admin routes with sidebar
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-charcoal">
      <AdminSidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
