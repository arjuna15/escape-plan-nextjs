"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import axiosClient from "@/lib/axios"
import { User } from "@/types/api"

interface RegisterResponse {
  message: string;
  user: User;
  token: string;
}

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
  password_confirmation: z.string(),
  role: z.enum(["customer", "partner"], {
    required_error: "You need to select a role.",
  }),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords don't match",
  path: ["password_confirmation"],
})

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      role: "customer",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setError(null)

    try {
      // 1. Get CSRF Cookie
      await axiosClient.get("/sanctum/csrf-cookie")

      // 2. Attempt Register
      const { data } = await axiosClient.post<RegisterResponse>("/api/register", values)

      // 3. Store Token
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // 4. Redirect on success
      const user = data.user;
      if (user.role === 'admin') {
          router.push("/admin/dashboard");
      } else if (user.role === 'partner') {
          router.push("/partner/dashboard");
      } else {
          router.push("/explore");
      }
      
      router.refresh()
    } catch (err: any) {
      if (err.response?.status === 422) {
         // Validation errors
         const errors = err.response.data.errors;
         if (errors) {
            Object.keys(errors).forEach((key) => {
                form.setError(key as any, { message: errors[key][0] });
            });
         }
      } else {
         setError("Something went wrong. Please try again.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <div className="flex flex-col space-y-2 text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Create an account
        </h1>
        <p className="text-sm text-zinc-400">
          Enter your email below to create your account
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-300">Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} className="h-11 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-emerald-600 focus-visible:border-emerald-600 transition-all duration-200" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-300">Email</FormLabel>
                <FormControl>
                  <Input placeholder="name@example.com" {...field} className="h-11 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-emerald-600 focus-visible:border-emerald-600 transition-all duration-200" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-300">Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} className="h-11 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-emerald-600 focus-visible:border-emerald-600 transition-all duration-200" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="password_confirmation"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-300">Confirm Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} className="h-11 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-emerald-600 focus-visible:border-emerald-600 transition-all duration-200" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel className="text-zinc-300">I want to join as...</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border border-zinc-800 p-3 hover:bg-zinc-900 transition-colors cursor-pointer">
                      <FormControl>
                        <RadioGroupItem value="customer" className="border-zinc-500 text-emerald-600" />
                      </FormControl>
                      <FormLabel className="font-normal text-zinc-300 cursor-pointer flex-1">
                        Guest (I want to book glampings)
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border border-zinc-800 p-3 hover:bg-zinc-900 transition-colors cursor-pointer">
                      <FormControl>
                        <RadioGroupItem value="partner" className="border-zinc-500 text-emerald-600" />
                      </FormControl>
                      <FormLabel className="font-normal text-zinc-300 cursor-pointer flex-1">
                        Partner (I own a glamping site)
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          
          {error && <p className="text-sm text-red-400 font-medium">{error}</p>}

          <Button className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-colors" type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign Up with Email
          </Button>
        </form>
      </Form>
      
      <p className="px-8 text-center text-sm text-zinc-400 mt-8">
        Already have an account?{" "}
        <Link
          href="/login"
          className="underline underline-offset-4 hover:text-emerald-500 text-zinc-300 transition-colors"
        >
          Sign In
        </Link>
      </p>
    </>
  )
}
