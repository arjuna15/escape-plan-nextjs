import Link from "next/link";
import { LayoutDashboard, ClipboardCheck, Wallet, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // TODO: Implement Admin Route Protection here.
  // Check if user is logged in and has role 'admin'.
  // If not, redirect to home or login.

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 bg-slate-900 text-white border-r border-slate-800">
        <div className="p-6">
             <Link href="/" className="flex items-center gap-2">
                 {/* Reusing logo but maybe just text for now or keep generic */}
                 <span className="font-bold text-xl text-white">Admin Panel</span>
             </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
            <Link href="/admin/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
                <LayoutDashboard className="h-5 w-5" />
                <span>Dashboard</span>
            </Link>
            <Link href="/admin/glampings/approval" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
                <ClipboardCheck className="h-5 w-5" />
                <span>Verifikasi Glamping</span>
            </Link>
            <Link href="/admin/payouts" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white">
                <Wallet className="h-5 w-5" />
                <span>Keuangan</span>
            </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
             <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-slate-800">
                <LogOut className="h-5 w-5 mr-3" />
                Logout
             </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64">
        <header className="bg-white border-b p-4 md:hidden flex items-center justify-between">
            <span className="font-bold">Admin Panel</span>
            {/* Mobile Menu Trigger would go here */}
        </header>
        <div className="p-4 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
}
