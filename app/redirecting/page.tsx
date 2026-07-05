import { AuthShell } from "@/components/auth/auth-shell"
import { Redirecting } from "@/components/auth/redirecting"

export default function RedirectingPage() {
  return (
    <AuthShell>
      <Redirecting />
    </AuthShell>
  )
}

