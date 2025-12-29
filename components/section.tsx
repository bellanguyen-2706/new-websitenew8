import { cn } from "@/lib/utils"

interface SectionProps {
  /** Section content */
  children: React.ReactNode
  /** Custom className */
  className?: string
  /** Background variant */
  background?: "default" | "muted" | "brand"
  /** Add top border */
  borderTop?: boolean
  /** Add bottom border */
  borderBottom?: boolean
  /** Section ID for anchor links */
  id?: string
}

/**
 * Standard section wrapper with consistent spacing.
 * Uses py-16 md:py-24 as per project guidelines.
 */
export function Section({
  children,
  className,
  background = "default",
  borderTop = false,
  borderBottom = false,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24",
        background === "muted" && "bg-[var(--cq-surface-secondary)]/30",
        background === "brand" && "bg-[var(--cq-background-brand)] text-white",
        borderTop && "border-t border-[var(--cq-stroke-primary)]",
        borderBottom && "border-b border-[var(--cq-stroke-primary)]",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  /** Badge text */
  badge?: string
  /** Badge icon */
  badgeIcon?: React.ReactNode
  /** Section title */
  title: string
  /** Section description */
  description?: React.ReactNode
  /** Center align (default: false) */
  centered?: boolean
  /** Custom className */
  className?: string
}

/**
 * Standard section header with badge, title, and description.
 */
export function SectionHeader({
  badge,
  badgeIcon,
  title,
  description,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        centered && "text-center",
        !centered && "max-w-2xl",
        className
      )}
    >
      {badge && (
        <div
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4",
            "bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]"
          )}
        >
          {badgeIcon}
          {badge}
        </div>
      )}
      <h2 className="font-serif text-3xl sm:text-4xl tracking-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-[var(--cq-text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
