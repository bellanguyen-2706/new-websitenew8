import { cn } from "@/lib/utils"
import { Check, CheckCircle2 } from "lucide-react"

interface CheckListProps {
  /** List items */
  items: string[]
  /** Icon variant */
  variant?: "check" | "circle"
  /** Icon color */
  iconColor?: "green" | "primary"
  /** Custom className for the list */
  className?: string
  /** Custom className for items */
  itemClassName?: string
}

/**
 * Checkmark list for features, benefits, etc.
 */
export function CheckList({
  items,
  variant = "check",
  iconColor = "green",
  className,
  itemClassName,
}: CheckListProps) {
  const Icon = variant === "circle" ? CheckCircle2 : Check

  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, index) => (
        <li
          key={index}
          className={cn("flex items-start gap-3", itemClassName)}
        >
          <Icon
            className={cn(
              "w-4 h-4 mt-0.5 flex-shrink-0",
              iconColor === "green" && "text-green-500",
              iconColor === "primary" && "text-[var(--cq-button-primary)]"
            )}
          />
          <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
        </li>
      ))}
    </ul>
  )
}

interface BulletListProps {
  /** List items */
  items: string[]
  /** Bullet style */
  variant?: "dot" | "dash"
  /** Custom className for the list */
  className?: string
  /** Custom className for items */
  itemClassName?: string
}

/**
 * Bullet point list for general content.
 */
export function BulletList({
  items,
  variant = "dot",
  className,
  itemClassName,
}: BulletListProps) {
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item, index) => (
        <li
          key={index}
          className={cn(
            "flex items-start gap-3 text-[var(--cq-text-secondary)]",
            itemClassName
          )}
        >
          {variant === "dot" ? (
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-territory)] mt-2 flex-shrink-0" />
          ) : (
            <span className="text-[var(--cq-text-territory)] mt-0 flex-shrink-0">
              &ndash;
            </span>
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

interface NumberedListProps {
  /** List items */
  items: string[]
  /** Custom className for the list */
  className?: string
  /** Custom className for items */
  itemClassName?: string
}

/**
 * Numbered list for ordered steps or processes.
 */
export function NumberedList({
  items,
  className,
  itemClassName,
}: NumberedListProps) {
  return (
    <ol className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <li
          key={index}
          className={cn("flex items-start gap-4", itemClassName)}
        >
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--cq-button-primary)] text-white text-sm font-medium flex items-center justify-center">
            {index + 1}
          </span>
          <span className="text-[var(--cq-text-secondary)] pt-1">{item}</span>
        </li>
      ))}
    </ol>
  )
}

interface IconListProps {
  /** List items with icons */
  items: {
    icon: React.ReactNode
    text: string
  }[]
  /** Custom className for the list */
  className?: string
  /** Custom className for items */
  itemClassName?: string
}

/**
 * List with custom icons per item.
 */
export function IconList({
  items,
  className,
  itemClassName,
}: IconListProps) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, index) => (
        <li
          key={index}
          className={cn("flex items-start gap-3", itemClassName)}
        >
          <span className="flex-shrink-0 mt-0.5">{item.icon}</span>
          <span className="text-sm text-[var(--cq-text-secondary)]">
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Variant of BulletList for dark/branded backgrounds
 */
interface BulletListLightProps {
  /** List items */
  items: string[]
  /** Custom className for the list */
  className?: string
}

export function BulletListLight({ items, className }: BulletListLightProps) {
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-white/70"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/40 mt-2 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
