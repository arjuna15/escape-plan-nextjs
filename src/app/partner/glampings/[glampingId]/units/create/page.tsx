"use client"

import { use, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { ArrowLeft, Loader2, Save } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import axiosClient from "@/lib/axios"

const unitFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().optional(),
  price_per_night: z.number().min(10000, "Price is too low"),
  stock_quantity: z.number().min(1, "Stock must be at least 1"),
})

type UnitFormValues = z.infer<typeof unitFormSchema>

export default function CreateUnitPage({ params }: { params: Promise<{ glampingId: string }> }) {
  const { glampingId } = use(params)
  const router = useRouter()
  const queryClient = useQueryClient()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<UnitFormValues>({
    resolver: zodResolver(unitFormSchema),
    defaultValues: {
      name: "",
      description: "",
      price_per_night: 0,
      stock_quantity: 1,
    },
  })

  const createUnit = useMutation({
    mutationFn: async (values: UnitFormValues) => {
        return await axiosClient.post(`/api/partner/glampings/${glampingId}/units`, values);
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["glamping-detail", glampingId] });
        router.push(`/partner/glampings/${glampingId}/edit`);
    },
    onError: (error: any) => {
        alert("Failed to create unit. " + (error.response?.data?.message || ""));
    }
  })

  function onSubmit(data: UnitFormValues) {
    setIsSubmitting(true)
    createUnit.mutate(data, {
        onSettled: () => setIsSubmitting(false)
    });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
       <div className="flex items-center gap-4">
           <Link href={`/partner/glampings/${glampingId}/edit`}>
                <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
           </Link>
           <div>
               <h1 className="text-2xl font-bold">Add Unit Type</h1>
               <p className="text-muted-foreground">Define a new category of tents or rooms.</p>
           </div>
       </div>

       <Card>
           <CardHeader>
               <CardTitle>Unit Details</CardTitle>
           </CardHeader>
           <CardContent>
               <Form {...form}>
                   <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                       
                       <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Unit Name</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g. VIP Lake Tent" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description (Optional)</FormLabel>
                                <FormControl>
                                <Input placeholder="Brief description of the unit" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-6">
                            <FormField
                                control={form.control}
                                name="price_per_night"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price / Night</FormLabel>
                                    <FormControl>
                                    <Input 
                                        type="number" 
                                        placeholder="0" 
                                        {...field}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="stock_quantity"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Total Stock</FormLabel>
                                    <FormControl>
                                    <Input 
                                        type="number" 
                                        placeholder="1" 
                                        {...field}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                    </FormControl>
                                    <FormDescription>
                                        How many of these units do you have?
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>

                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            <Save className="mr-2 h-4 w-4" />
                            Save Unit
                        </Button>
                   </form>
               </Form>
           </CardContent>
       </Card>
    </div>
  )
}
