"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import axiosClient from "@/lib/axios";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

// Types
interface CalendarDayStatus {
    date: string; // YYYY-MM-DD
    status: 'booked' | 'blocked' | 'available';
    meta?: any; // Customer info if booked
}

export default function PartnerCalendarPage() {
    const queryClient = useQueryClient();
    const [month, setMonth] = useState<Date>(new Date());
    
    // 1. Fetch Calendar Status for the specific month
    // In a real app, you'd likely filter by glamping unit ID too. 
    // Assuming /api/partner/calendar returns data for the currently authenticated partner's primary unit.
    const { data: calendarData = [], isLoading } = useQuery({
        queryKey: ['partner-calendar', format(month, 'yyyy-MM')],
        queryFn: async () => {
            const res = await axiosClient.get('/api/partner/calendar', {
                params: { month: format(month, 'yyyy-MM') }
            });
            return res.data as CalendarDayStatus[];
        }
    });

    // 2. Mutation to Block/Unblock
    const toggleBlockMutation = useMutation({
        mutationFn: async (date: Date) => {
            const dateStr = format(date, 'yyyy-MM-dd');
            // Assuming the API toggles status or we send specific action
            return await axiosClient.post('/api/partner/block-date', {
                date: dateStr
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['partner-calendar'] });
        },
        onError: (err: any) => {
            alert(err.response?.data?.message || "Failed to update calendar");
        }
    });

    const handleDayClick = (day: Date) => {
        // Prevent clicking past dates or already booked dates (unless we want to view details)
        const dateStr = format(day, 'yyyy-MM-dd');
        const status = calendarData.find(d => d.date === dateStr)?.status;

        if (status === 'booked') {
            alert("This date is booked by a customer.");
            return;
        }

        toggleBlockMutation.mutate(day);
    };

    // Custom modifiers for the calendar
    const blockedDates = calendarData
        .filter(d => d.status === 'blocked')
        .map(d => new Date(d.date));

    const bookedDates = calendarData
        .filter(d => d.status === 'booked')
        .map(d => new Date(d.date));

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-6">Manage Availability</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Calendar</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        {isLoading ? (
                            <div className="flex h-64 items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            </div>
                        ) : (
                            <Calendar
                                mode="single"
                                month={month}
                                onMonthChange={setMonth}
                                onDayClick={handleDayClick}
                                modifiers={{
                                    booked: bookedDates,
                                    blocked: blockedDates,
                                }}
                                modifiersClassNames={{
                                    booked: "bg-red-100 text-red-900 font-bold hover:bg-red-200",
                                    blocked: "bg-gray-800 text-white hover:bg-gray-700",
                                }}
                                className="rounded-md border p-4 shadow-sm"
                            />
                        )}
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Legend</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-red-100 border border-red-200"></div>
                                <span>Booked by Customer</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-gray-800"></div>
                                <span>Blocked by You</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-transparent border border-dashed border-gray-300"></div>
                                <span>Available</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-blue-50 border-blue-100">
                        <CardContent className="pt-6">
                            <p className="text-sm text-blue-800">
                                <strong>Tip:</strong> Click on any empty date to block it instantly. This prevents customers from booking that day. Click again to unblock.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
