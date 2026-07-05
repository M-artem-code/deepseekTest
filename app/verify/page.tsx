import { Suspense } from "react"
import { AuthShell } from "@/components/auth/auth-shell"
import { OtpForm } from "@/components/auth/otp-form"

export default function VerifyPage() {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <OtpForm />
      </Suspense>
    </AuthShell>
  )
}

