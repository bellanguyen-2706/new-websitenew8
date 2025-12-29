import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface PageHeroProps {
  /** Badge text displayed above the title */
  badge?: string
  /** Badge icon (Lucide icon component) */
  badgeIcon?: LucideIcon
  /** Main heading text */
  title: string
  /** Description paragraph below the title */
  description?: string
  /** Additional content (buttons, search, etc.) rendered below description */
  children?: React.ReactNode
  /** Center align all content (default: false for left-aligned) */
  centered?: boolean
  /** Show decorative background pattern */
  showPattern?: boolean
  /** Custom className for the section */
  className?: string
}

export function PageHero({
  badge,
  badgeIcon: BadgeIcon,
  title,
  description,
  children,
  centered = false,
  showPattern = false,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative py-16 md:py-24 bg-[var(--cq-surface-secondary)]/30",
        className
      )}
    >
      {/* Optional decorative background pattern */}
      {showPattern && (
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      )}

      <div className="relative mx-auto max-w-6xl px-6">
        <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
          {/* Badge */}
          {badge && (
            <Badge
              variant="secondary"
              className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0 font-medium"
            >
              {BadgeIcon && <BadgeIcon className="w-3 h-3 mr-1.5" />}
              {badge}
            </Badge>
          )}

          {/* Title */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6">
            {title}
          </h1>

          {/* Description */}
          {description && (
            <p className="text-lg sm:text-xl text-[var(--cq-text-secondary)] leading-relaxed">
              {description}
            </p>
          )}

          {/* Additional content (buttons, search, etc.) */}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}

/**
 * Variant for dark/branded hero backgrounds
 */
interface BrandedHeroProps {
  /** Tagline text above the main heading */
  tagline?: string
  /** Main heading text */
  title: string
  /** Description paragraph */
  description?: string
  /** Additional content (buttons, etc.) */
  children?: React.ReactNode
  /** Custom className */
  className?: string
}

export function BrandedHero({
  tagline,
  title,
  description,
  children,
  className,
}: BrandedHeroProps) {
  return (
    <section
      className={cn(
        "relative py-16 md:py-24 bg-[var(--cq-background-brand)] text-white overflow-hidden",
        className
      )}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-white rounded-full blur-[150px] opacity-[0.07]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          {tagline && (
            <p className="text-white/70 text-lg mb-2">{tagline}</p>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6">
            {title}
          </h1>
          {description && (
            <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}
