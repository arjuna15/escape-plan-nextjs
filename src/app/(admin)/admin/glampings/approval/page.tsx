"use client";

import { useState } from "react";
import { Check, X, Eye, MapPin, Tent, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/lib/services/admin";
import { AdminGlamping } from "@/types/api";

export default function ApprovalPage() {
  const [selectedGlamping, setSelectedGlamping] = useState<AdminGlamping | null>(null);
  const queryClient = useQueryClient();

  const { data: glampings = [], isLoading } = useQuery<AdminGlamping[]>({
    queryKey: ["admin-pending-glampings"],
    queryFn: AdminService.getPendingGlampings,
  });

  const mutation = useMutation({
    mutationFn: ({ id, status, reason }: { id: number, status: "active" | "rejected", reason?: string }) => 
      AdminService.updateGlampingStatus(id, status, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-pending-glampings"] });
      // Close sheet programmatically if needed, or rely on user to close. 
      // For now, simpler to just alert/notify.
      alert("Status updated successfully!");
    },
    onError: (error) => {
      console.error(error);
      alert("Failed to update status.");
    }
  });

  const handleApprove = (id: number) => {
    if (confirm("Are you sure you want to approve this glamping?")) {
        mutation.mutate({ id, status: "active" });
    }
  };

  const handleReject = (id: number) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
        mutation.mutate({ id, status: "rejected", reason });
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Verifikasi Glamping</h1>
          <p className="text-muted-foreground">Review and approve new property listings.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-6 py-3">Property Name</th>
                  <th className="px-6 py-3">Partner</th>
                  <th className="px-6 py-3">Location</th>
                  <th className="px-6 py-3">Submitted</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {glampings.length === 0 ? (
                    <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                            No pending approvals found.
                        </td>
                    </tr>
                ) : (
                    glampings.map((glamping) => (
                    <tr key={glamping.id} className="bg-white border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                            <div className="h-10 w-10 bg-slate-200 rounded-md overflow-hidden relative">
                                {glamping.thumbnail ? (
                                    <img src={glamping.thumbnail} alt={glamping.name} className="h-full w-full object-cover" />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-500">Img</div>
                                )}
                            </div>
                            {glamping.name}
                        </td>
                        <td className="px-6 py-4">{glamping.partner_name || "Unknown"}</td>
                        <td className="px-6 py-4">{glamping.location}</td>
                        <td className="px-6 py-4">{glamping.submitted_at}</td>
                        <td className="px-6 py-4">
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 capitalize">
                            {glamping.status}
                        </Badge>
                        </td>
                        <td className="px-6 py-4">
                        <Sheet>
                            <SheetTrigger asChild>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                className="gap-2"
                                onClick={() => setSelectedGlamping(glamping)}
                            >
                                <Eye className="h-4 w-4" /> Review
                            </Button>
                            </SheetTrigger>
                            <SheetContent className="overflow-y-auto sm:max-w-xl">
                            <SheetHeader>
                                <SheetTitle>Review Property</SheetTitle>
                                <SheetDescription>
                                Verify the details below before approving.
                                </SheetDescription>
                            </SheetHeader>
                            
                            {selectedGlamping && (
                                <div className="mt-6 space-y-6">
                                    {/* Image Preview */}
                                    <div className="aspect-video w-full bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden text-slate-400">
                                        {selectedGlamping.images && selectedGlamping.images.length > 0 ? (
                                             <img src={selectedGlamping.images[0]} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="flex flex-col items-center">
                                                <Tent className="h-16 w-16 mb-2" />
                                                <span>No Image Available</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid gap-4">
                                        <div>
                                            <h3 className="font-semibold text-lg">{selectedGlamping.name}</h3>
                                            <div className="flex items-center text-muted-foreground text-sm mt-1">
                                                <MapPin className="h-3 w-3 mr-1" />
                                                {selectedGlamping.location}
                                            </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-3 bg-slate-50 rounded-lg">
                                                <span className="text-xs text-muted-foreground block">Price starts from</span>
                                                <span className="font-medium">
                                                    {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(selectedGlamping.price)}
                                                </span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-lg">
                                                <span className="text-xs text-muted-foreground block">Partner</span>
                                                <span className="font-medium">{selectedGlamping.partner_name}</span>
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="font-medium mb-2">Description</h4>
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                {selectedGlamping.description}
                                            </p>
                                        </div>

                                        <div>
                                            <h4 className="font-medium mb-2">Facilities</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedGlamping.amenities && selectedGlamping.amenities.map((item: string) => (
                                                    <Badge key={item} variant="secondary">{item}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <SheetFooter className="pt-6 border-t flex-col sm:flex-row gap-3 sm:gap-2">
                                        <SheetClose asChild>
                                            <Button variant="outline" className="w-full sm:w-auto">Cancel</Button>
                                        </SheetClose>
                                        <Button 
                                            variant="destructive" 
                                            className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
                                            disabled={mutation.isPending}
                                            onClick={() => handleReject(selectedGlamping.id)}
                                        >
                                            <X className="h-4 w-4 mr-2" />
                                            {mutation.isPending ? "Processing..." : "Reject"}
                                        </Button>
                                        <Button 
                                            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700"
                                            disabled={mutation.isPending}
                                            onClick={() => handleApprove(selectedGlamping.id)}
                                        >
                                            <Check className="h-4 w-4 mr-2" />
                                            {mutation.isPending ? "Processing..." : "Approve"}
                                        </Button>
                                    </SheetFooter>
                                </div>
                            )}
                            </SheetContent>
                        </Sheet>
                        </td>
                    </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
