import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"
import Link from "next/link"

interface FeatureCardProps {
  /** Card icon (Lucide icon component) */
  icon?: LucideIcon
  /** Card title */
  title: string
  /** Card description */
  description: string
  /** Optional link - makes card clickable */
  href?: string
  /** Custom className */
  className?: string
}

/**
 * Standard feature card with icon, title, and description.
 * Used for feature grids, use cases, etc.
 */
export function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
  className,
}: FeatureCardProps) {
  const content = (
    <>
      {Icon && (
        <div className="mb-4 p-3 rounded-xl bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] w-fit">
          <Icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
        </div>
      )}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">
        {description}
      </p>
    </>
  )

  const cardClasses = cn(
    "p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)]",
    "transition-all duration-200",
    href && "hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg cursor-pointer",
    className
  )

  if (href) {
    return (
      <Link href={href} className={cardClasses}>
        {content}
      </Link>
    )
  }

  return <div className={cardClasses}>{content}</div>
}

interface ResourceCardProps {
  /** Card icon (Lucide icon component) */
  icon?: LucideIcon
  /** Card title */
  title: string
  /** Card description */
  description: string
  /** Link destination */
  href: string
  /** Link text */
  linkText?: string
  /** Custom className */
  className?: string
}

/**
 * Resource/hub card with icon, title, description, and link.
 * Used for resource hubs, content categories, etc.
 */
export function ResourceCard({
  icon: Icon,
  title,
  description,
  href,
  linkText = "Explore",
  className,
}: ResourceCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background",
        "hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all duration-200",
        className
      )}
    >
      {Icon && (
        <div className="mb-4 p-3 rounded-xl bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] w-fit">
          <Icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
        </div>
      )}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed mb-4">
        {description}
      </p>
      <span className="text-sm font-medium text-[var(--cq-button-primary)] group-hover:underline">
        {linkText} &rarr;
      </span>
    </Link>
  )
}

interface StatCardProps {
  /** Stat value (e.g., "150K+") */
  value: string
  /** Stat label */
  label: string
  /** Custom className */
  className?: string
}

/**
 * Statistics card for displaying metrics.
 */
export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="font-serif text-4xl md:text-5xl font-medium text-[var(--cq-text-primary)] mb-2">
        {value}
      </div>
      <div className="text-sm text-[var(--cq-text-secondary)]">{label}</div>
    </div>
  )
}

interface InfoCardProps {
  /** Card title */
  title: string
  /** Card content */
  children: React.ReactNode
  /** Card icon (optional) */
  icon?: LucideIcon
  /** Custom className */
  className?: string
}

/**
 * Information card with optional icon, used for contact info, details, etc.
 */
export function InfoCard({ title, children, icon: Icon, className }: InfoCardProps) {
  return (
    <div
      className={cn(
        "p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30",
        className
      )}
    >
      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
        {Icon && <Icon className="w-5 h-5 text-[var(--cq-button-primary)]" />}
        {title}
      </h3>
      {children}
    </div>
  )
}
