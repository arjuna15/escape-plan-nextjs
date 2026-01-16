import Link from "next/link";
import { User, Calendar, Home, LogOut, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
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
                 <span className="font-bold text-xl">Escape Plan</span>
             </Link>
        </div>
        <nav className="flex-1 px-4 space-y-2">
            <Link href="/explore" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Home className="h-5 w-5 text-slate-500" />
                <span>Explore Stays</span>
            </Link>
            <Link href="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-emerald-50 text-emerald-700 font-medium">
                <User className="h-5 w-5" />
                <span>My Profile</span>
            </Link>
            <Link href="/partner/calendar" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors">
                <Calendar className="h-5 w-5 text-slate-500" />
                <span>Partner Center</span>
            </Link>
        </nav>
        <div className="p-4 border-t">
             <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
                <LogOut className="h-5 w-5 mr-3" />
                Sign Out
             </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64">
        <div className="max-w-4xl mx-auto p-4 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
}
