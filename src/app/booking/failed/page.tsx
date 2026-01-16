"use client"

import Link from "next/link";
import { XCircle, ArrowLeft, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BookingFailedPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="flex flex-col items-center">
          <div className="h-20 w-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
            <XCircle className="h-12 w-12 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Payment Failed</h1>
          <p className="text-muted-foreground mt-2">
            We couldn't process your payment. Please try again or use a different payment method.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Home
            </Link>
          </Button>
          <Button onClick={() => window.history.back()} className="w-full bg-slate-900 hover:bg-slate-800">
            <RefreshCcw className="ml-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      </div>
    </div>
  );
}
