import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-zinc-950 text-white">
      {/* Left: Visuals (Branding/Quote) */}
      <div className="hidden lg:flex relative flex-col justify-center items-center text-center p-10 bg-zinc-900 border-r border-zinc-800 overflow-hidden">
        {/* Dark Forest Background */}
        <div className="absolute inset-0 bg-zinc-900/60 z-10" /> {/* Dark overlay */}
        <Image 
            src="/images/hero-background.jpg" 
            alt="Authentication Background" 
            fill 
            className="object-cover absolute inset-0 -z-0 grayscale-[30%]"
            priority
        />
        
        {/* Content Centered */}
        <div className="relative z-20 max-w-md space-y-8 backdrop-blur-sm bg-white/5 p-8 rounded-2xl border border-white/10 shadow-2xl">
            <Link href="/" className="flex justify-center">
                 <Image src="/images/logo-putih.png" alt="Escape Plan Logo" width={180} height={60} className="w-auto h-16" />
            </Link>
            <blockquote className="space-y-4">
                <p className="text-2xl font-serif italic leading-relaxed text-zinc-100">
                &ldquo;The mountains are calling and I must go.&rdquo;
                </p>
                <footer className="text-sm font-medium tracking-widest text-zinc-400 uppercase">
                  — John Muir
                </footer>
            </blockquote>
        </div>
      </div>

      {/* Right: Form Area */}
      <div className="flex flex-col items-center justify-center p-8 relative bg-zinc-950">
        {/* Back Button */}
        <Button 
            variant="ghost" 
            asChild 
            className="absolute top-8 left-8 text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
            </Link>
        </Button>

        {/* Form Container */}
        <div className="w-full max-w-[400px] space-y-6">
            {children}
        </div>
      </div>
    </div>
  );
}
