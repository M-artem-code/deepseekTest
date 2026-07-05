import { cn } from "@/lib/utils"

/**
 * A geometric recreation of the v0 wordmark: an angled "v" chevron
 * paired with a rounded "0". Uses currentColor so it inherits text color.
 */
export function V0Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="v0"
      className={cn("h-6 w-auto", className)}
    >
      {/* v */}
      <path
        d="M2.5 4.5 L11 19.5 L19.5 4.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 0 */}
      <rect
        x="26.5"
        y="4.5"
        width="17"
        height="15"
        rx="7.5"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        d="M28.5 18 L41.5 6"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

