import { AdminSidebar } from "@/components/admin/Sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Portfolio CMS",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      {/* Main content area — offset by sidebar width on lg+ */}
      <div className="lg:pl-60 transition-all duration-300">
        <main className="min-h-screen p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
