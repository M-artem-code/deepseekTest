"use client"

import type React from "react"
import { useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { AuthHeader } from "@/components/auth/auth-shell"

const LENGTH = 6

export function OtpForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || "you@example.com"

  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""))
  const inputs = useRef<Array<HTMLInputElement | null>>([])

  function submit(code: string) {
    router.push(`/redirecting?email=${encodeURIComponent(email)}&code=${code}`)
  }

  function handleChange(index: number, value: string) {
    const char = value.replace(/\D/g, "").slice(-1)
    const next = [...digits]
    next[index] = char
    setDigits(next)

    if (char && index < LENGTH - 1) {
      inputs.current[index + 1]?.focus()
    }
    if (next.every((d) => d !== "")) {
      submit(next.join(""))
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault()
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH)
    if (!pasted) return
    const next = Array(LENGTH).fill("")
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i]
    setDigits(next)
    inputs.current[Math.min(pasted.length, LENGTH - 1)]?.focus()
    if (pasted.length === LENGTH) submit(pasted)
  }

  return (
    <div className="flex flex-col">
      <AuthHeader>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {"If you're new to Vercel, we sent a code to "}
          <span className="font-semibold text-foreground">{email}</span>.
        </p>
      </AuthHeader>

      <div className="mt-8 flex items-center justify-center gap-2 sm:gap-2.5" onPaste={handlePaste}>
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={1}
            value={digit}
            autoFocus={i === 0}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            aria-label={`Digit ${i + 1}`}
            className="h-12 w-11 rounded-lg border border-border bg-secondary/40 text-center text-lg font-semibold text-foreground caret-v0-blue focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40 sm:h-14 sm:w-12"
          />
        ))}
      </div>

      <Link
        href="/"
        className="mt-8 text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        Use a Different Email
      </Link>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/" className="font-medium text-v0-blue hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  )
}

