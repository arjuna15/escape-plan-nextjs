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
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left: Visuals */}
      <div className="hidden lg:block relative bg-muted text-white">
        <div className="absolute inset-0 bg-zinc-900/20" />
        <Image 
            src="/images/hero-background.jpg" 
            alt="Authentication Background" 
            fill 
            className="object-cover absolute inset-0 -z-10"
            priority
        />
        <div className="relative z-20 flex items-center p-10 h-full">
            <div className="space-y-4">
                <Link href="/" className="flex items-center gap-2">
                     <Image src="/images/logo-putih.png" alt="Logo" width={150} height={50} className="w-auto h-12" />
                </Link>
                <blockquote className="space-y-2">
                    <p className="text-lg">
                    &ldquo;The mountains are calling and I must go.&rdquo;
                    </p>
                    <footer className="text-sm">John Muir</footer>
                </blockquote>
            </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="p-8 flex items-center justify-center relative">
        <Button 
            variant="ghost" 
            asChild 
            className="absolute top-4 left-4 md:top-8 md:left-8"
        >
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
            </Link>
        </Button>
        <div className="mx-auto w-full max-w-[350px] space-y-6">
            {children}
        </div>
      </div>
    </div>
  );
}
