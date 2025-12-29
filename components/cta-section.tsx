import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

interface CTASectionProps {
  /** Section title */
  title: string
  /** Section description */
  description?: string
  /** Primary button text */
  primaryText?: string
  /** Primary button link */
  primaryHref?: string
  /** Secondary button text */
  secondaryText?: string
  /** Secondary button link */
  secondaryHref?: string
  /** Background variant */
  variant?: "brand" | "muted" | "default"
  /** Custom className */
  className?: string
}

/**
 * Call-to-action section component.
 * Used for conversion sections throughout the site.
 */
export function CTASection({
  title,
  description,
  primaryText = "Get Started",
  primaryHref = "/contact",
  secondaryText,
  secondaryHref,
  variant = "brand",
  className,
}: CTASectionProps) {
  const isBrand = variant === "brand"

  return (
    <section
      className={cn(
        "py-16 md:py-24",
        variant === "brand" && "bg-[var(--cq-background-brand)] text-white",
        variant === "muted" && "bg-[var(--cq-surface-secondary)]/30",
        variant === "default" && "bg-background",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "text-lg max-w-2xl mx-auto mb-8",
              isBrand ? "text-white/70" : "text-[var(--cq-text-secondary)]"
            )}
          >
            {description}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className={cn(
              "h-12 px-8 text-base",
              isBrand
                ? "bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
                : "bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
            )}
          >
            <Link href={primaryHref}>
              {primaryText}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          {secondaryText && secondaryHref && (
            <Button
              asChild
              size="lg"
              variant="outline"
              className={cn(
                "h-12 px-8 text-base",
                isBrand && "border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white"
              )}
            >
              <Link href={secondaryHref}>{secondaryText}</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

interface SimpleCTAProps {
  /** CTA title */
  title: string
  /** CTA description */
  description?: string
  /** Button text */
  buttonText?: string
  /** Button link */
  buttonHref?: string
  /** Custom className */
  className?: string
}

/**
 * Simple inline CTA block (not full-width section).
 * Used within content areas.
 */
export function SimpleCTA({
  title,
  description,
  buttonText = "Learn more",
  buttonHref = "/contact",
  className,
}: SimpleCTAProps) {
  return (
    <div
      className={cn(
        "p-8 md:p-12 rounded-2xl bg-[var(--cq-background-brand)] text-white text-center",
        className
      )}
    >
      <h3 className="font-serif text-2xl md:text-3xl font-medium mb-3">
        {title}
      </h3>
      {description && (
        <p className="text-white/70 mb-6 max-w-lg mx-auto">{description}</p>
      )}
      <Button
        asChild
        className="bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
      >
        <Link href={buttonHref}>
          {buttonText}
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </Button>
    </div>
  )
}
