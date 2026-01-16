"use client"

import * as React from "react"
import { DateRange } from "react-day-picker"
import { addDays, differenceInCalendarDays, format } from "date-fns"
import { DateRangePicker } from "@/components/features/glamping/DateRangePicker"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import axiosClient from "@/lib/axios"
import { useQuery } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { Unit } from "@/types/api"
import { useRouter } from "next/navigation"

declare global {
  interface Window {
    snap: {
      pay: (token: string, options?: any) => void;
    }
  }
}

interface BookingWidgetProps {
  glampingId: number
  units?: Unit[]
  initialPrice: number
}

export function BookingWidget({ glampingId, units = [], initialPrice }: BookingWidgetProps) {
  const router = useRouter()
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 2),
  })
  
  const [selectedUnit, setSelectedUnit] = React.useState<Unit | null>(
      units.length > 0 ? units[0] : null
  )

  const [isProcessing, setIsProcessing] = React.useState(false);

  // 1. Fetch Blocked Dates
  const { data: blockedDates = [] } = useQuery({
    queryKey: ['blocked-dates', glampingId],
    queryFn: async () => {
        const res = await axiosClient.get(`/api/glampings/${glampingId}/blocked-dates`);
        return res.data.map((d: string) => new Date(d));
    }
  });

  const totalNights = date?.from && date?.to 
    ? differenceInCalendarDays(date.to, date.from)
    : 0

  const activePrice = selectedUnit ? selectedUnit.price_per_night : initialPrice
  const totalPrice = totalNights * activePrice

  const handleBooking = async () => {
    if (!date?.from || !date?.to) return;
    setIsProcessing(true);

    try {
        const res = await axiosClient.post('/api/bookings', {
            glamping_id: glampingId,
            unit_id: selectedUnit?.id,
            check_in: format(date.from, 'yyyy-MM-dd'),
            check_out: format(date.to, 'yyyy-MM-dd'),
            total_price: totalPrice
        });

        const { snap_token } = res.data;

        if (window.snap) {
            window.snap.pay(snap_token, {
                onSuccess: () => router.push("/booking/success"),
                onPending: () => alert("Waiting for payment!"),
                onError: () => alert("Payment failed!"),
                onClose: () => alert('You closed the popup without finishing the payment')
            });
        }
    } catch (error: any) {
        alert(error.response?.data?.message || "Booking failed");
    } finally {
        setIsProcessing(false);
    }
  };

  return (
    <>
        <script 
            src="https://app.sandbox.midtrans.com/snap/snap.js" 
            data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
            async
        ></script>

        <Card className="hidden md:block w-[350px] shadow-lg sticky top-24 h-fit bg-white z-10">
            <CardHeader>
                <CardTitle className="flex items-baseline gap-1 text-emerald-600">
                    <span className="text-2xl font-bold">Rp {activePrice.toLocaleString('id-ID')}</span>
                    <span className="text-sm font-normal text-muted-foreground">/ night</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                
                {/* Unit Selection */}
                {units.length > 0 && (
                    <div className="space-y-3">
                         <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Select Unit</span>
                         <RadioGroup 
                            defaultValue={selectedUnit?.id.toString()} 
                            onValueChange={(val) => setSelectedUnit(units.find(u => u.id.toString() === val) || null)}
                        >
                            {units.map((unit) => (
                                <div key={unit.id} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                                    <RadioGroupItem value={unit.id.toString()} id={`unit-${unit.id}`} />
                                    <Label htmlFor={`unit-${unit.id}`} className="flex-1 cursor-pointer">
                                        <div className="font-semibold">{unit.name}</div>
                                        <div className="text-xs text-muted-foreground">Rp {unit.price_per_night.toLocaleString('id-ID')} / night</div>
                                    </Label>
                                </div>
                            ))}
                         </RadioGroup>
                    </div>
                )}

                <div className="grid gap-2">
                     <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Dates</span>
                     <DateRangePicker 
                        date={date} 
                        setDate={setDate} 
                        blockedDates={blockedDates} 
                     />
                </div>

                {totalNights > 0 && (
                    <div className="space-y-2 pt-2">
                            <div className="flex justify-between text-sm">
                            <span className="underline">Rp {activePrice.toLocaleString('id-ID')} x {totalNights} nights</span>
                            <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                            </div>
                            <div className="flex justify-between text-sm text-muted-foreground">
                            <span>Service fee</span>
                            <span>Rp 0</span>
                            </div>
                            <Separator className="my-2"/>
                            <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
                            </div>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                <Button 
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-12 text-lg" 
                    onClick={handleBooking} 
                    disabled={!date?.from || !date?.to || isProcessing}
                >
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Request to Book"}
                </Button>
            </CardFooter>
        </Card>

        {/* Mobile Sticky Footer */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-4 z-50 flex items-center justify-between shadow-[0_-2px_10px_rgba(0,0,0,0.1)] safe-area-pb">
             <div className="flex flex-col">
                 <span className="font-bold">Rp {activePrice.toLocaleString('id-ID')} <span className="text-xs font-normal text-muted-foreground">/ night</span></span>
                 <span className="text-xs underline">
                    {date?.from && date?.to 
                        ? `${format(date.from, 'dd MMM')} - ${format(date.to, 'dd MMM')}` 
                        : "Select dates"}
                 </span>
             </div>
             <Button 
                onClick={handleBooking} 
                disabled={!date?.from || !date?.to || isProcessing}
                className="bg-emerald-600 hover:bg-emerald-700"
            >
                {isProcessing ? "..." : "Reserve"}
            </Button>
        </div>
    </>
  )
}
