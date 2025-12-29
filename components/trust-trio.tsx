import { CheckCircle } from "lucide-react"

interface TrustTrioProps {
  className?: string
}

export function TrustTrio({ className = "" }: TrustTrioProps) {
  return (
    <div className={`flex flex-wrap items-center gap-6 text-sm text-[var(--cq-text-secondary)] ${className}`}>
      <div className="flex items-center gap-2">
        <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
        No credit card required
      </div>
      <div className="flex items-center gap-2">
        <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
        150K+ LP profiles
      </div>
      <div className="flex items-center gap-2">
        <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
        $200M+ capital managed
      </div>
    </div>
  )
}
