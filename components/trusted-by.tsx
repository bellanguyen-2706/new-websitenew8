import { customerLogos } from "@/lib/testimonials"

interface TrustedByProps {
  className?: string
  showLabel?: boolean
}

export function TrustedBy({ className = "", showLabel = true }: TrustedByProps) {
  return (
    <div className={className}>
      {showLabel && (
        <div className="text-center mb-8">
          <p className="text-sm text-[var(--cq-text-secondary)]">
            Trusted by 300+ emerging fund managers
          </p>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-8">
        {customerLogos.map((logo, i) => (
          <div
            key={i}
            className="w-16 h-16 rounded-full bg-[var(--cq-surface-secondary)] flex items-center justify-center text-[var(--cq-text-territory)] font-semibold"
            title={logo.name}
          >
            {logo.initials}
          </div>
        ))}
      </div>
    </div>
  )
}
