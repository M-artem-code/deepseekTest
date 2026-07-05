import Link from "next/link"
import type { ReactNode } from "react"
import { V0Mark } from "@/components/v0-mark"

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" aria-label="v0 home" className="text-foreground">
          <V0Mark className="h-5" />
        </Link>
        <Link
          href="/"
          className="rounded-md bg-secondary px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
        >
          Sign In
        </Link>
      </header>

      {/* Centered content */}
      <main className="flex flex-1 items-start justify-center px-4 pt-8 sm:items-center sm:pt-0">
        <div className="w-full max-w-sm py-8">{children}</div>
      </main>

      {/* Footer */}
      <footer className="px-4 pb-8 pt-6">
        <p className="mx-auto max-w-md text-center text-xs leading-relaxed text-muted-foreground">
          By proceeding, you agree to creating a Vercel account subject to our{" "}
          <span className="font-semibold text-foreground">Terms of Service</span> and{" "}
          <span className="font-semibold text-foreground">Privacy Policy</span>.
        </p>
      </footer>
    </div>
  )
}

export function AuthHeader({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
        <V0Mark className="h-6 text-foreground" />
      </div>
      <h1 className="mt-5 text-pretty text-3xl font-bold tracking-tight">Sign up for v0</h1>
      {children}
    </div>
  )
}

