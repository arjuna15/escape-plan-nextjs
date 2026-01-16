"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, User } from "lucide-react"

export default function BookingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bookings & Check-in</h1>
        <p className="text-muted-foreground">Manage guest arrivals and booking status.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
          {/* Today's Check-ins */}
          <Card className="border-emerald-100 bg-emerald-50/30">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      Arriving Today
                  </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                  {/* Mock Data */}
                  {[1, 2].map((i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                              <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center">
                                  <User className="h-5 w-5 text-slate-500" />
                              </div>
                              <div>
                                  <div className="font-semibold">John Doe</div>
                                  <div className="text-xs text-muted-foreground">VIP Lake Tent • 2 Nights</div>
                              </div>
                          </div>
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">Check In</Button>
                      </div>
                  ))}
              </CardContent>
          </Card>

          {/* Upcoming */}
          <Card>
              <CardHeader>
                  <CardTitle>Upcoming Arrivals</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                      No upcoming bookings for tomorrow.
                  </div>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>All Bookings</CardTitle>
          </CardHeader>
          <CardContent>
              <div className="text-center py-10 text-muted-foreground">
                  History list will appear here.
              </div>
          </CardContent>
      </Card>
    </div>
  )
}
