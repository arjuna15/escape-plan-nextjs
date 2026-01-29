"use client";

import { CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/lib/services/admin";
import { PayoutRequest } from "@/types/api";

export default function PayoutsPage() {
  const queryClient = useQueryClient();

  const { data: payouts = [], isLoading } = useQuery<PayoutRequest[]>({
    queryKey: ["admin-payouts"],
    queryFn: AdminService.getPayouts,
  });

  const mutation = useMutation({
    mutationFn: (id: number) => AdminService.approvePayout(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-payouts"] });
      alert("Payout marked as transferred!");
    },
    onError: (error) => {
      console.error(error);
      alert("Failed to update payout status.");
    }
  });

  const handleTransfer = (id: number) => {
    if (confirm("Mark this payout as transferred?")) {
        mutation.mutate(id);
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
          <h1 className="text-3xl font-bold tracking-tight">Financial Payouts</h1>
          <p className="text-muted-foreground">Manage partner withdrawal requests.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-6 py-3">Request ID</th>
                  <th className="px-6 py-3">Partner</th>
                  <th className="px-6 py-3">Bank Details</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {payouts.length === 0 ? (
                    <tr>
                        <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                            No payout requests found.
                        </td>
                    </tr>
                ) : (
                    payouts.map((payout) => (
                    <tr key={payout.id} className="bg-white border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium">#{payout.id}</td>
                        <td className="px-6 py-4">{payout.partner_name}</td>
                        <td className="px-6 py-4">
                            <div className="flex flex-col">
                                <span className="font-semibold">{payout.bank_name}</span>
                                <span className="font-mono text-xs text-gray-500">{payout.account_number}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4 font-bold">
                            {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(payout.amount)}
                        </td>
                        <td className="px-6 py-4">{payout.requested_at}</td>
                        <td className="px-6 py-4">
                        <Badge 
                            variant={payout.status === "pending" ? "outline" : "default"}
                            className={payout.status === "pending" ? "bg-yellow-50 text-yellow-700 border-yellow-200 capitalize" : "bg-emerald-600 capitalize"}
                        >
                            {payout.status}
                        </Badge>
                        </td>
                        <td className="px-6 py-4">
                        {payout.status === "pending" && (
                            <Button 
                                size="sm" 
                                className="bg-emerald-600 hover:bg-emerald-700 gap-2"
                                disabled={mutation.isPending}
                                onClick={() => handleTransfer(payout.id)}
                            >
                                <CheckCircle className="h-4 w-4" />
                                {mutation.isPending ? "..." : "Transfer"}
                            </Button>
                        )}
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
