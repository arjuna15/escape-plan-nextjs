"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, ArrowLeft } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Link from "next/link"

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
import { Checkbox } from "@/components/ui/checkbox"

const glampingFormSchema = z.object({
  name: z.string().min(5, "Name must be at least 5 characters"),
  location: z.string().min(3, "Location is required"),
  description: z.string().min(20, "Please provide a description"),
  vibe: z.string().min(1, "Select a vibe"),
  amenities: z.array(z.string()).min(1, "Select at least one amenity"),
  price: z.number().min(10000, "Price is too low"),
})

type GlampingFormValues = z.infer<typeof glampingFormSchema>

const AMENITIES_LIST = ["WiFi", "Water Heater", "BBQ", "Private Bathroom", "Bonfire", "Breakfast"];
const VIBES_LIST = ["Riverside", "Forest", "Mountain View", "Family Friendly", "Couple"];

export default function CreateGlampingPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<GlampingFormValues>({
    resolver: zodResolver(glampingFormSchema),
    defaultValues: {
      name: "",
      location: "",
      description: "",
      vibe: "",
      amenities: [],
      price: 0,
    },
  })

  const createGlamping = useMutation({
    mutationFn: async (values: GlampingFormValues) => {
        return await axiosClient.post("/api/partner/glampings", values);
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["partner-glampings"] });
        router.push("/partner/glampings");
    },
    onError: (error: any) => {
        alert("Failed to create property. " + (error.response?.data?.message || ""));
    }
  })

  function onSubmit(data: GlampingFormValues) {
    setIsSubmitting(true)
    createGlamping.mutate(data, {
        onSettled: () => setIsSubmitting(false)
    });
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
       <div className="flex items-center gap-4">
           <Link href="/partner/glampings">
                <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                </Button>
           </Link>
           <div>
               <h1 className="text-2xl font-bold">Add New Property</h1>
               <p className="text-muted-foreground">Fill in the details about your glamping site.</p>
           </div>
       </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Property Name</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g. Forest Haven Lembang" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g. Lembang, Bandung" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <textarea 
                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Describe the experience..." 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid md:grid-cols-2 gap-6">
                 <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Starting Price (Per Night)</FormLabel>
                        <FormControl>
                        <Input 
                            type="number" 
                            placeholder="1500000" 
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
                    name="vibe"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Main Vibe</FormLabel>
                        <div className="flex flex-wrap gap-2 mt-2">
                             {VIBES_LIST.map((vibe) => (
                                 <div 
                                    key={vibe}
                                    onClick={() => field.onChange(vibe)}
                                    className={`cursor-pointer px-3 py-1 rounded-full text-sm border transition-colors ${field.value === vibe ? 'bg-emerald-100 border-emerald-500 text-emerald-800' : 'bg-white hover:bg-slate-50'}`}
                                 >
                                    {vibe}
                                 </div>
                             ))}
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

              <FormField
                control={form.control}
                name="amenities"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">Amenities</FormLabel>
                      <FormDescription>
                        Select what your property offers.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {AMENITIES_LIST.map((item) => (
                        <FormField
                          key={item}
                          control={form.control}
                          name="amenities"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, item])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== item
                                            )
                                          )
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal cursor-pointer">
                                  {item}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={isSubmitting} size="lg">
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Property
                  </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
