"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2, Save, User as UserIcon } from "lucide-react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import axiosClient from "@/lib/axios"
import { User } from "@/types/api"

const profileFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email(),
  phone: z.string().min(10, {
    message: "Please enter a valid WhatsApp number.",
  }).regex(/^\+?[1-9]\d{1,14}$/, {
    message: "Use international format (e.g., +6281234567890)",
  }),
})

type ProfileFormValues = z.infer<typeof profileFormSchema>

export default function ProfilePage() {
  const queryClient = useQueryClient()
  const [success, setSuccess] = useState(false)

  // 1. Fetch User Data
  const { data: user, isLoading } = useQuery({
    queryKey: ["user-me"],
    queryFn: async () => {
        const res = await axiosClient.get("/api/user/me");
        return res.data as User & { phone?: string };
    }
  })

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    values: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    },
  })

  // 2. Update Mutation
  const updateProfile = useMutation({
    mutationFn: async (values: ProfileFormValues) => {
        return await axiosClient.put("/api/user/profile", values);
    },
    onSuccess: () => {
        setSuccess(true);
        queryClient.invalidateQueries({ queryKey: ["user-me"] });
        setTimeout(() => setSuccess(false), 3000);
    }
  })

  function onSubmit(data: ProfileFormValues) {
    updateProfile.mutate(data);
  }

  if (isLoading) {
    return (
        <div className="flex h-[400px] items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground">
          Manage your account settings and contact information.
        </p>
      </div>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                    <UserIcon className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>This information is used for booking confirmations.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Email" {...field} disabled />
                    </FormControl>
                    <FormDescription>
                      Your email address is managed by your account provider.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>WhatsApp Number</FormLabel>
                    <FormControl>
                      <Input placeholder="+6281234567890" {...field} />
                    </FormControl>
                    <FormDescription>
                      We need this to send you booking tickets and vouchers.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center gap-4">
                  <Button type="submit" disabled={updateProfile.isPending}>
                    {updateProfile.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                  {success && (
                    <span className="text-sm font-medium text-emerald-600 animate-in fade-in slide-in-from-left-2">
                        ✓ Profile updated successfully!
                    </span>
                  )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
