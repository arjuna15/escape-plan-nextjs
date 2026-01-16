"use client"

import Link from "next/link"
import { Calendar, Plus, Tent, Wallet } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PartnerDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">Welcome back to your partner dashboard.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link href="/partner/glampings/create">
            <Card className="hover:bg-slate-50 transition-colors cursor-pointer h-full">
                <CardHeader>
                    <Plus className="h-8 w-8 text-emerald-600 mb-2" />
                    <CardTitle>Add Property</CardTitle>
                    <CardDescription>List a new glamping site</CardDescription>
                </CardHeader>
            </Card>
          </Link>

          <Link href="/partner/calendar">
            <Card className="hover:bg-slate-50 transition-colors cursor-pointer h-full">
                <CardHeader>
                    <Calendar className="h-8 w-8 text-blue-600 mb-2" />
                    <CardTitle>Calendar</CardTitle>
                    <CardDescription>Manage availability</CardDescription>
                </CardHeader>
            </Card>
          </Link>

          <Link href="/partner/bookings">
            <Card className="hover:bg-slate-50 transition-colors cursor-pointer h-full">
                <CardHeader>
                    <Tent className="h-8 w-8 text-orange-600 mb-2" />
                    <CardTitle>Check-ins</CardTitle>
                    <CardDescription>View guest arrivals</CardDescription>
                </CardHeader>
            </Card>
          </Link>

          <Link href="/partner/financials">
            <Card className="hover:bg-slate-50 transition-colors cursor-pointer h-full">
                <CardHeader>
                    <Wallet className="h-8 w-8 text-purple-600 mb-2" />
                    <CardTitle>Financials</CardTitle>
                    <CardDescription>Check your earnings</CardDescription>
                </CardHeader>
            </Card>
          </Link>
      </div>
    </div>
  )
}
