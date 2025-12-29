"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  ChevronRight,
  ChevronDown,
  Clock,
  List,
  X,
} from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useEffect, useRef, ReactNode } from "react"

// All handbook chapters - shared across all chapter pages
export const handbookChapters = [
  { number: "01", title: "Defining Your Investment Thesis", href: "/resources/handbook/investment-thesis" },
  { number: "02", title: "Building Your Sourcing Edge", href: "/resources/handbook/sourcing-edge" },
  { number: "03", title: "Fund Structure: 506(b), AIFMD & ELTIF", href: "/resources/handbook/fund-structure" },
  { number: "04", title: "US Marketing Rules & SEC Compliance", href: "/resources/handbook/us-marketing-compliance" },
  { number: "05", title: "EU Fundraising Routes", href: "/resources/handbook/eu-fundraising-routes" },
  { number: "06", title: "Building Your LP Data Room & DDQ", href: "/resources/handbook/data-room-preparation" },
  { number: "07", title: "LP Targeting: Family Offices to FoFs", href: "/resources/handbook/lp-targeting" },
  { number: "08", title: "Running Your Fundraising Process", href: "/resources/handbook/fundraising-process" },
  { number: "09", title: "First Close: Funnel & Metrics", href: "/resources/handbook/first-close-metrics" },
  { number: "10", title: "The Final Close Checklist", href: "/resources/handbook/final-close" },
  { number: "11", title: "LP Reporting & Communication", href: "/resources/handbook/lp-reporting" },
  { number: "12", title: "Secondaries & Continuation Funds", href: "/resources/handbook/secondaries-liquidity" },
]

// Types
export interface TOCItem {
  id: string
  title: string
  level: 1 | 2
}

export interface HandbookChapterLayoutProps {
  /** Current chapter index (0-11) */
  chapterIndex: number
  /** Chapter title displayed in hero */
  title: string
  /** Chapter description/subtitle */
  description: string
  /** Estimated read time (e.g., "15 min read") */
  readTime: string
  /** Table of contents items */
  tableOfContents: TOCItem[]
  /** Main article content */
  children: ReactNode
}

/**
 * Handbook Chapter Layout
 *
 * A consistent layout template for all handbook chapter pages.
 * Features:
 * - Left sidebar with sticky "On this page" TOC
 * - Top sticky chapter navigation bar with dropdown
 * - Prev/Next chapter navigation
 * - Active section tracking
 * - CTA card in sidebar
 */
export function HandbookChapterLayout({
  chapterIndex,
  title,
  description,
  readTime,
  tableOfContents,
  children,
}: HandbookChapterLayoutProps) {
  const [activeSection, setActiveSection] = useState(tableOfContents[0]?.id || "")
  const [showSidebar, setShowSidebar] = useState(true)
  const [chaptersOpen, setChaptersOpen] = useState(false)
  const articleRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const [heroVisible, setHeroVisible] = useState(true)

  const currentChapter = handbookChapters[chapterIndex]
  const prevChapter = handbookChapters[chapterIndex - 1] || null
  const nextChapter = handbookChapters[chapterIndex + 1] || null

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -66% 0px" }
    )

    tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [tableOfContents])

  // Track hero visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHeroVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1 }
    )
    const target = heroRef.current
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  // Hide sidebar when scrolling past article
  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return
      const rect = articleRef.current.getBoundingClientRect()
      const sidebarHeight = 500
      const navHeight = 64
      const articleEnded = rect.bottom <= sidebarHeight + navHeight
      setShowSidebar(!articleEnded)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <header ref={heroRef} className="relative py-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-6">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/handbook" className="hover:text-[var(--cq-text-primary)] transition-colors">
              The Fund One Handbook
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">Chapter {chapterIndex + 1}</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter {currentChapter?.number}
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            {title}
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            {description}
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>{tableOfContents.length} sections</span>
            </div>
          </div>
        </div>
      </header>

      {/* Chapter Navigation Bar */}
      <div className="sticky top-16 z-20 bg-background/95 backdrop-blur-sm border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between py-3">
            {/* Chapter Selector */}
            <div className="relative">
              <button
                onClick={() => setChaptersOpen(!chaptersOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--cq-stroke-primary)] bg-background hover:bg-[var(--cq-surface-secondary)]/50 transition-colors"
              >
                <span className="text-sm font-medium">
                  <span className="text-[var(--cq-text-territory)]">Chapter {currentChapter?.number}:</span>{" "}
                  {title.length > 30 ? title.slice(0, 30) + "..." : title}
                </span>
                <ChevronDown className={`w-4 h-4 text-[var(--cq-text-territory)] transition-transform ${chaptersOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Chapters Dropdown */}
              {chaptersOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setChaptersOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-[400px] max-h-[70vh] overflow-y-auto rounded-xl border border-[var(--cq-stroke-primary)] bg-background shadow-xl z-20">
                    <div className="p-4 border-b border-[var(--cq-stroke-primary)] flex items-center justify-between">
                      <h3 className="font-semibold text-sm">All Chapters</h3>
                      <button
                        onClick={() => setChaptersOpen(false)}
                        className="p-1 rounded hover:bg-[var(--cq-surface-secondary)] transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <nav className="p-2">
                      {handbookChapters.map((chapter, i) => (
                        <Link
                          key={i}
                          href={chapter.href}
                          onClick={() => setChaptersOpen(false)}
                          className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                            i === chapterIndex
                              ? "bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]"
                              : "hover:bg-[var(--cq-surface-secondary)]/50"
                          }`}
                        >
                          <span className={`text-xs font-mono mt-0.5 ${
                            i === chapterIndex
                              ? "text-[var(--cq-button-primary)]"
                              : "text-[var(--cq-text-territory)]"
                          }`}>
                            {chapter.number}
                          </span>
                          <span className={`text-sm ${
                            i === chapterIndex ? "font-medium" : ""
                          }`}>
                            {chapter.title}
                          </span>
                        </Link>
                      ))}
                    </nav>
                  </div>
                </>
              )}
            </div>

            {/* Prev/Next Navigation */}
            <div className="flex items-center gap-2">
              {prevChapter ? (
                <Link
                  href={prevChapter.href}
                  className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] hover:bg-[var(--cq-surface-secondary)]/50 transition-colors"
                  title={`Previous: ${prevChapter.title}`}
                >
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              ) : (
                <div className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] opacity-30 cursor-not-allowed">
                  <ArrowLeft className="w-4 h-4" />
                </div>
              )}
              {nextChapter ? (
                <Link
                  href={nextChapter.href}
                  className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] hover:bg-[var(--cq-surface-secondary)]/50 transition-colors"
                  title={`Next: ${nextChapter.title}`}
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <div className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] opacity-30 cursor-not-allowed">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div ref={articleRef} className="mx-auto max-w-6xl px-6 py-12">
        <div className="lg:flex lg:gap-12">
          {/* Left Sidebar - Table of Contents */}
          <aside className={`hidden lg:block w-[220px] flex-shrink-0 transition-opacity duration-300 ${showSidebar ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <div className={`w-[220px] ${heroVisible ? "relative" : "fixed top-32 left-[max(1.5rem,calc(50%-36rem))]"}`}>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <List className="w-4 h-4 text-[var(--cq-text-territory)]" />
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                    On this page
                  </h3>
                </div>
                <nav className="space-y-0.5 border-l-2 border-[var(--cq-stroke-primary)]">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block py-1.5 text-sm transition-all -ml-[2px] border-l-2 ${
                        item.level === 2 ? "pl-6" : "pl-4"
                      } ${
                        activeSection === item.id
                          ? "border-[var(--cq-button-primary)] text-[var(--cq-text-primary)] font-medium"
                          : "border-transparent text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] hover:border-[var(--cq-text-territory)]"
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>

                {/* CTA Card */}
                <div className="mt-8 p-4 rounded-xl bg-[var(--cq-background-brand)] text-white">
                  <h4 className="font-semibold text-sm mb-2">Need help?</h4>
                  <p className="text-xs text-white/70 mb-3">
                    CQ helps you refine your strategy and connect with LPs.
                  </p>
                  <Button size="sm" className="w-full bg-white text-[var(--cq-background-brand)] hover:bg-white/90 text-xs h-8" asChild>
                    <Link href="https://app.capq.ai/home/">
                      Get started free
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0 lg:pl-8">
            <article className="prose prose-lg max-w-none">
              {children}

              {/* Chapter Navigation */}
              <nav className="flex items-center justify-between pt-8 border-t border-[var(--cq-stroke-primary)] not-prose">
                <div>
                  {prevChapter && (
                    <Link
                      href={prevChapter.href}
                      className="group flex items-center gap-2 text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      <span className="text-sm">Previous: {prevChapter.title}</span>
                    </Link>
                  )}
                </div>
                <div>
                  {nextChapter && (
                    <Link
                      href={nextChapter.href}
                      className="group flex items-center gap-2 text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                    >
                      <span className="text-sm">Next: {nextChapter.title}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  )}
                </div>
              </nav>
            </article>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

// ============================================================================
// CONTENT COMPONENTS - Use these for consistent styling
// ============================================================================

/** Section wrapper with proper scroll margin */
export function Section({
  id,
  children,
  className = ""
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`scroll-mt-32 mb-16 ${className}`}>
      {children}
    </section>
  )
}

/** Heading 2 - Main section title */
export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-serif text-3xl mb-6">
      {children}
    </h2>
  )
}

/** Heading 3 - Subsection title */
export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-semibold text-xl mb-4">
      {children}
    </h3>
  )
}

/** Paragraph text */
export function Paragraph({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[var(--cq-text-secondary)] mb-6 ${className}`}>
      {children}
    </p>
  )
}

/** Lead/intro paragraph (larger text) */
export function LeadParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed">
      {children}
    </p>
  )
}

/** Bullet list */
export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
          <span className="text-[var(--cq-text-secondary)]">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Content card with border */
export function ContentCard({
  id,
  title,
  children,
  variant = "default"
}: {
  id?: string
  title?: string
  children: ReactNode
  variant?: "default" | "filled" | "highlight"
}) {
  const baseClasses = "p-6 rounded-xl border"
  const variantClasses = {
    default: "border-[var(--cq-stroke-primary)] bg-background",
    filled: "border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30",
    highlight: "bg-[var(--cq-badge-blue)] border-[var(--cq-button-primary)]/20",
  }

  return (
    <div id={id} className={`${id ? "scroll-mt-32" : ""} ${baseClasses} ${variantClasses[variant]} mb-6`}>
      {title && <h4 className="font-semibold mb-4">{title}</h4>}
      {children}
    </div>
  )
}

/** Subsection card (for Why You, Why Now, etc.) */
export function SubsectionCard({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <div id={id} className="scroll-mt-32 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
      <H3>{title}</H3>
      {description && (
        <p className="text-[var(--cq-text-secondary)] mb-4">{description}</p>
      )}
      {children}
    </div>
  )
}

/** Grid of cards (2 or 3 columns) */
export function CardGrid({
  children,
  cols = 2
}: {
  children: ReactNode
  cols?: 2 | 3
}) {
  const colsClass = cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
  return (
    <div className={`grid ${colsClass} gap-4`}>
      {children}
    </div>
  )
}

/** Simple card for grids */
export function SimpleCard({
  title,
  description
}: {
  title: string
  description: string
}) {
  return (
    <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-[var(--cq-text-secondary)]">{description}</p>
    </div>
  )
}

/** Warning/caution card */
export function WarningCard({ children }: { children: ReactNode }) {
  return (
    <div className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
      <p className="text-sm text-amber-800 dark:text-amber-200">{children}</p>
    </div>
  )
}

/** Numbered list item card */
export function NumberedCard({
  number,
  title,
  description,
}: {
  number: number
  title: string
  description: string
}) {
  return (
    <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
      <h4 className="font-semibold mb-2">{number}. {title}</h4>
      <p className="text-sm text-[var(--cq-text-secondary)]">{description}</p>
    </div>
  )
}

/** Callout/highlight box */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
      <p className="text-[var(--cq-text-primary)] font-medium">
        {children}
      </p>
    </div>
  )
}
