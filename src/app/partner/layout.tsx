import Link from "next/link";
import { LayoutDashboard, Calendar, Tent, Wallet, LogOut, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PartnerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 bg-white border-r">
        <div className="p-6">
             <Link href="/" className="flex items-center gap-2">
                 <img src="/images/logo.png" alt="Logo" className="h-8 w-auto" />
                 <span className="font-bold text-xl text-emerald-800">Partner</span>
             </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
            <Link href="/partner/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <LayoutDashboard className="h-5 w-5 text-slate-500" />
                <span>Overview</span>
            </Link>
            <Link href="/partner/glampings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Tent className="h-5 w-5 text-slate-500" />
                <span>My Glampings</span>
            </Link>
            <Link href="/partner/calendar" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Calendar className="h-5 w-5 text-slate-500" />
                <span>Calendar</span>
            </Link>
            <Link href="/partner/bookings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <ClipboardList className="h-5 w-5 text-slate-500" />
                <span>Bookings</span>
            </Link>
            <Link href="/partner/financials" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Wallet className="h-5 w-5 text-slate-500" />
                <span>Financials</span>
            </Link>
        </nav>
        <div className="p-4 border-t">
             <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
                <LogOut className="h-5 w-5 mr-3" />
                Back to Site
             </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64">
        <header className="bg-white border-b p-4 md:hidden flex items-center justify-between">
            <span className="font-bold">Partner Dashboard</span>
            {/* Mobile Menu Trigger would go here */}
        </header>
        <div className="p-4 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
}
