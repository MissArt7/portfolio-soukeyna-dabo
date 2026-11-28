import { Suspense } from "react";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

async function AdminProtectedShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5F7] lg:flex-row">
      <AdminSidebar adminEmail={user.email} />
      <main className="flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}

function AdminLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F5F7]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#D96C9D] border-t-transparent" />
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AdminLoadingFallback />}>
      <AdminProtectedShell>{children}</AdminProtectedShell>
    </Suspense>
  );
}
