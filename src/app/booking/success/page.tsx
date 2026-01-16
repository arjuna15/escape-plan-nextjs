"use client"

import Link from "next/link";
import { CheckCircle2, Calendar, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="flex flex-col items-center">
          <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="h-12 w-12 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Booking Confirmed!</h1>
          <p className="text-muted-foreground mt-2">
            Your escape plan is ready. We've sent the details to your email and WhatsApp.
          </p>
        </div>

        <Card className="border-2 border-emerald-100 shadow-xl">
          <CardHeader>
            <CardTitle className="text-lg">Booking Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-slate-500">Status</span>
              <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Paid
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-slate-500">Order ID</span>
              <span className="font-mono font-medium">#EP-782910</span>
            </div>
            <p className="text-sm text-slate-500 italic mt-4">
              "Please show your digital voucher at the front desk upon arrival."
            </p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Home
            </Link>
          </Button>
          <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700">
            <Link href="/profile">
              My Bookings
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
