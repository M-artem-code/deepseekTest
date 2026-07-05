"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { AuthHeader } from "@/components/auth/auth-shell"

export function Redirecting() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/dashboard")
    }, 2500)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="flex flex-col">
      <AuthHeader />

      <div className="mt-8 flex flex-col items-center gap-4">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-hidden="true" />
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          Redirecting to authorized application&hellip;
        </p>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/" className="font-medium text-v0-blue hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  )
}

