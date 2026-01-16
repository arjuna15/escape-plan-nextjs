"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { Glamping } from "@/types/api";

interface GlampingGridProps {
    items: Glamping[];
    isLoading: boolean;
}

export function GlampingGrid({ items, isLoading }: GlampingGridProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden border-0 shadow-none bg-transparent">
                        <div className="aspect-[4/3] relative rounded-xl overflow-hidden mb-3">
                            <Skeleton className="h-full w-full" />
                        </div>
                        <div className="space-y-2">
                             <div className="flex justify-between">
                                <Skeleton className="h-5 w-2/3" />
                                <Skeleton className="h-5 w-10" />
                             </div>
                             <Skeleton className="h-4 w-1/2" />
                             <Skeleton className="h-4 w-1/3 mt-2" />
                        </div>
                    </Card>
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((spot) => (
                <Link key={spot.id} href={`/glamping/${spot.slug}`} className="group">
                    <Card className="overflow-hidden border-0 shadow-none bg-transparent h-full">
                         <div className="aspect-[4/3] relative rounded-xl overflow-hidden mb-3 bg-muted">
                            <Image 
                                src={spot.thumbnail} 
                                alt={spot.name} 
                                fill 
                                className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-3 right-3">
                                {/* Favorite button placeholder */}
                            </div>
                         </div>
                         <div className="flex flex-col gap-1">
                             <div className="flex justify-between items-start">
                                 <h3 className="font-semibold text-base truncate pr-2">{spot.name}</h3>
                                 <div className="flex items-center gap-1 text-sm">
                                     <span>★</span>
                                     <span>{spot.rating}</span>
                                 </div>
                             </div>
                             <p className="text-muted-foreground text-sm">{spot.location}</p>
                             <div className="mt-1 flex items-baseline gap-1">
                                 <span className="font-semibold">Rp {spot.price.toLocaleString('id-ID')}</span>
                                 <span className="text-sm font-normal text-muted-foreground">/ night</span>
                             </div>
                         </div>
                    </Card>
                </Link>
            ))}
        </div>
    )
}
