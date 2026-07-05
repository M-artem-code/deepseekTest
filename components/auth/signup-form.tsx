"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Gift } from "lucide-react"
import { AuthHeader } from "@/components/auth/auth-shell"
import { GoogleIcon, GithubIcon, AppleIcon } from "@/components/auth/brand-icons"

export function SignupForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [showMore, setShowMore] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    router.push(`/verify?email=${encodeURIComponent(email.trim())}`)
  }

  return (
    <div className="flex flex-col">
      <AuthHeader />

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3">
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@work-email.com"
          aria-label="Email address"
          className="h-11 w-full rounded-lg border border-border bg-secondary/40 px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40"
        />
        <button
          type="submit"
          className="h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Continue with Email
        </button>
      </form>

      <button
        type="button"
        className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-v0-blue-muted text-sm font-medium text-v0-blue transition-colors hover:brightness-110"
      >
        <Gift className="h-4 w-4" aria-hidden="true" />
        {"Get $5 for joining with a friend's link"}
      </button>

      <div className="my-6 h-px w-full bg-border" />

      <div className="flex flex-col gap-3">
        <OAuthButton icon={<GoogleIcon className="h-5 w-5" />}>Continue with Google</OAuthButton>
        <OAuthButton icon={<GithubIcon className="h-5 w-5" />}>Continue with GitHub</OAuthButton>
        <OAuthButton icon={<AppleIcon className="h-5 w-5" />}>Continue with Apple</OAuthButton>

        {showMore && (
          <>
            <OAuthButton icon={<span className="text-xs font-bold">SSO</span>}>Continue with SAML SSO</OAuthButton>
            <OAuthButton icon={<span className="text-xs font-bold">GL</span>}>Continue with GitLab</OAuthButton>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={() => setShowMore((v) => !v)}
        className="mt-6 text-center text-sm font-semibold text-foreground transition-colors hover:text-muted-foreground"
      >
        {showMore ? "Show fewer options" : "Show other options"}
      </button>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/" className="font-medium text-v0-blue hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  )
}

function OAuthButton({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="flex h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-border bg-secondary/40 text-sm font-medium text-foreground transition-colors hover:bg-accent"
    >
      <span className="flex h-5 w-5 items-center justify-center">{icon}</span>
      {children}
    </button>
  )
}

