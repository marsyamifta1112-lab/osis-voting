"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/ui/admin/AdminSidebar";
import { AdminTopBar } from "@/components/ui/admin/AdminTopBar";
import { AdminBottomNav } from "@/components/ui/admin/AdminBottomNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return (
      <div className="bg-slate-50 text-slate-900 min-h-screen antialiased selection:bg-blue-100 selection:text-blue-900">
        {children}
      </div>
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen flex antialiased selection:bg-blue-100 selection:text-blue-900">
      <AdminTopBar />
      <AdminSidebar />

      <div className="flex-1 md:ml-64 w-full flex flex-col min-h-screen">
        {children}
      </div>

      <AdminBottomNav />
    </div>
  );
}
