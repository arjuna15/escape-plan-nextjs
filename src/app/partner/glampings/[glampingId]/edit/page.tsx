"use client"

import { use, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2, Tent } from "lucide-react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import axiosClient from "@/lib/axios"
import { Glamping, Unit } from "@/types/api"

export default function EditGlampingPage({ params }: { params: Promise<{ glampingId: string }> }) {
  const { glampingId } = use(params)
  const queryClient = useQueryClient()
  const router = useRouter()

  // Fetch Glamping Details
  const { data: glamping, isLoading } = useQuery({
    queryKey: ["glamping-detail", glampingId],
    queryFn: async () => {
      const res = await axiosClient.get(`/api/glampings/${glampingId}`)
      return res.data.data as Glamping
    }
  })

  // Delete Unit Mutation
  const deleteUnit = useMutation({
    mutationFn: async (unitId: number) => {
        await axiosClient.delete(`/api/partner/units/${unitId}`)
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["glamping-detail", glampingId] })
    }
  })

  if (isLoading) {
    return <div className="p-8 space-y-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-64 w-full" />
    </div>
  }

  if (!glamping) return <div>Property not found</div>

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/partner/glampings">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{glamping.name}</h1>
          <p className="text-muted-foreground">{glamping.location}</p>
        </div>
        <Button variant="outline">
            <Pencil className="mr-2 h-4 w-4" />
            Edit Details
        </Button>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
              
              {/* Units Section */}
              <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                          <CardTitle>Unit Types</CardTitle>
                          <CardDescription>Manage your tents, cabins, or rooms.</CardDescription>
                      </div>
                      <Link href={`/partner/glampings/${glampingId}/units/create`}>
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Unit
                        </Button>
                      </Link>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      {!glamping.units || glamping.units.length === 0 ? (
                          <div className="text-center py-8 border-2 border-dashed rounded-lg">
                              <Tent className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                              <h3 className="font-medium">No units added yet</h3>
                              <p className="text-sm text-muted-foreground mb-4">You need at least one unit to start receiving bookings.</p>
                              <Link href={`/partner/glampings/${glampingId}/units/create`}>
                                <Button variant="outline" size="sm">Create First Unit</Button>
                              </Link>
                          </div>
                      ) : (
                          <div className="grid gap-4">
                              {glamping.units.map((unit: Unit) => (
                                  <div key={unit.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                      <div>
                                          <div className="font-semibold flex items-center gap-2">
                                              {unit.name}
                                              <Badge variant="secondary" className="text-xs">
                                                  Stock: {unit.stock_quantity}
                                              </Badge>
                                          </div>
                                          <div className="text-sm text-muted-foreground">
                                              Rp {unit.price_per_night.toLocaleString('id-ID')} / night
                                          </div>
                                      </div>
                                      <div className="flex items-center gap-2">
                                          <Button variant="ghost" size="icon" onClick={() => deleteUnit.mutate(unit.id)}>
                                              <Trash2 className="h-4 w-4 text-red-500" />
                                          </Button>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      )}
                  </CardContent>
              </Card>

              {/* Photos Section (Placeholder) */}
              <Card>
                  <CardHeader>
                      <CardTitle>Photos</CardTitle>
                      <CardDescription>Manage property gallery.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <div className="grid grid-cols-4 gap-4">
                          <div className="aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer border-2 border-dashed hover:border-primary">
                              <Plus className="h-6 w-6 text-muted-foreground" />
                          </div>
                          {glamping.images.map((img, i) => (
                              <div key={i} className="aspect-square relative rounded-lg overflow-hidden bg-slate-100">
                                  <img src={img} alt="Gallery" className="object-cover w-full h-full" />
                              </div>
                          ))}
                      </div>
                  </CardContent>
              </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
              <Card>
                  <CardHeader>
                      <CardTitle>Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Vibe</span>
                          <Badge>{glamping.vibe}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Rating</span>
                          <span className="font-bold flex items-center gap-1">
                              ★ {glamping.rating}
                          </span>
                      </div>
                      <Separator />
                      <div className="space-y-2">
                          <span className="text-sm font-medium">Amenities</span>
                          <div className="flex flex-wrap gap-1">
                              {glamping.amenities.map(a => (
                                  <Badge key={a} variant="outline" className="text-xs">{a}</Badge>
                              ))}
                          </div>
                      </div>
                  </CardContent>
              </Card>
          </div>
      </div>
    </div>
  )
}
