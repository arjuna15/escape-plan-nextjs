"use client"

import Link from "next/link";
import { Plus, Pencil, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import axiosClient from "@/lib/axios";
import { Glamping } from "@/types/api";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";

export default function PartnerGlampingsPage() {
  const { data: glampings = [], isLoading } = useQuery({
    queryKey: ["partner-glampings"],
    queryFn: async () => {
        const res = await axiosClient.get("/api/partner/glampings");
        return res.data.data as Glamping[];
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">My Glampings</h1>
            <p className="text-muted-foreground">Manage your properties and units.</p>
        </div>
        <Link href="/partner/glampings/create">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="mr-2 h-4 w-4" />
                Add New Property
            </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             {[1, 2, 3].map((i) => (
                 <Card key={i} className="overflow-hidden">
                     <Skeleton className="h-48 w-full" />
                     <CardHeader>
                         <Skeleton className="h-6 w-3/4" />
                         <Skeleton className="h-4 w-1/2" />
                     </CardHeader>
                 </Card>
             ))}
        </div>
      ) : glampings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg border border-dashed">
            <h3 className="text-lg font-medium">No properties yet</h3>
            <p className="text-muted-foreground mb-4">Start by adding your first glamping site.</p>
            <Link href="/partner/glampings/create">
                <Button variant="outline">Create Property</Button>
            </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {glampings.map((glamping) => (
                <Card key={glamping.id} className="overflow-hidden group">
                    <div className="relative h-48 w-full bg-muted">
                        <Image 
                            src={glamping.thumbnail} 
                            alt={glamping.name} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold">
                            Rp {glamping.price.toLocaleString('id-ID')}
                        </div>
                    </div>
                    <CardHeader>
                        <CardTitle className="truncate">{glamping.name}</CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="mr-1 h-3 w-3" />
                            {glamping.location}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm">
                            <span className="font-semibold">{glamping.units?.length || 0}</span> Unit Types
                        </div>
                    </CardContent>
                    <CardFooter className="bg-slate-50 p-4">
                        <Link href={`/partner/glampings/${glamping.id}/edit`} className="w-full">
                            <Button variant="outline" className="w-full">
                                <Pencil className="mr-2 h-4 w-4" />
                                Manage
                            </Button>
                        </Link>
                    </CardFooter>
                </Card>
            ))}
        </div>
      )}
    </div>
  );
}
