"use client"

import { useState, useEffect, useRef, ReactNode } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ChevronRight,
  ChevronDown,
  BookOpen,
  List,
  ArrowRight,
  Clock,
  Share2,
  Bookmark,
  Copy,
} from "lucide-react"

// ============================================================================
// TYPES
// ============================================================================

export interface TOCItem {
  id: string
  title: string
  level: 1 | 2
}

export interface RelatedTerm {
  title: string
  slug: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface GlossaryTermLayoutProps {
  /** Term title */
  term: string
  /** Term definition/description shown in hero */
  definition: string
  /** Estimated read time (e.g., "5 min read") */
  readTime: string
  /** Table of contents items */
  tableOfContents: TOCItem[]
  /** Related glossary terms */
  relatedTerms?: RelatedTerm[]
  /** Main article content */
  children: ReactNode
}

// ============================================================================
// MAIN LAYOUT COMPONENT
// ============================================================================

/**
 * Glossary Term Layout
 *
 * A consistent layout template for all glossary term pages.
 * Features:
 * - Left sidebar with sticky "On this page" TOC
 * - Term header with badge, title, and definition
 * - Share/save functionality
 * - Related terms section
 * - CTA section
 */
export function GlossaryTermLayout({
  term,
  definition,
  readTime,
  tableOfContents,
  relatedTerms = [],
  children,
}: GlossaryTermLayoutProps) {
  const [activeSection, setActiveSection] = useState(tableOfContents[0]?.id || "")
  const [showSidebar, setShowSidebar] = useState(true)
  const [heroVisible, setHeroVisible] = useState(true)
  const [copied, setCopied] = useState(false)
  const articleRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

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

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareOnTwitter = () => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(`${term} - ${definition}`)
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank")
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero Section */}
      <header ref={heroRef} className="relative py-12 md:py-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-8">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/glossary" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Glossary
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">{term}</span>
          </nav>

          {/* Term Header */}
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
              <BookOpen className="w-3 h-3 mr-1.5" />
              Glossary Term
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6">
              {term}
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-6">
              {definition}
            </p>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--cq-text-territory)]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{readTime}</span>
              </div>
              <button
                onClick={shareOnTwitter}
                className="flex items-center gap-2 hover:text-[var(--cq-text-primary)] transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              <button
                onClick={copyLink}
                className="flex items-center gap-2 hover:text-[var(--cq-text-primary)] transition-colors"
              >
                {copied ? (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="text-green-600">Copied!</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>Save</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div ref={articleRef} className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="lg:flex lg:gap-12">
          {/* Left Sidebar - Table of Contents */}
          <aside className={`hidden lg:block w-[220px] flex-shrink-0 transition-opacity duration-300 ${showSidebar ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <div className={`w-[220px] ${heroVisible ? "relative" : "fixed top-24 left-[max(1.5rem,calc(50%-36rem))]"}`}>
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
              </div>
            </div>
          </aside>

          {/* Main Article Content */}
          <div className="flex-1 min-w-0 lg:pl-8">
            <article className="prose prose-lg max-w-none">
              {children}
            </article>
          </div>
        </div>
      </div>

      {/* Related Terms Section */}
      {relatedTerms.length > 0 && (
        <section className="py-16 bg-[var(--cq-surface-secondary)]/30 border-t border-[var(--cq-stroke-primary)]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-3xl">Related Terms</h2>
              <Link
                href="/resources/glossary"
                className="text-sm text-[var(--cq-button-primary)] hover:underline flex items-center gap-1"
              >
                View all terms
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedTerms.map((relatedTerm) => (
                <Link
                  key={relatedTerm.slug}
                  href={`/resources/glossary/${relatedTerm.slug}`}
                  className="group p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
                >
                  <h3 className="font-semibold text-[var(--cq-text-primary)] mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                    {relatedTerm.title}
                  </h3>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    {relatedTerm.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Ready to find the right investors?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Access our database of 150,000+ investors and find LPs aligned with your fund strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
              <Link href="https://app.capq.ai/home/">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/resources/database">
                Explore Database
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

// ============================================================================
// CONTENT COMPONENTS - Use these for consistent styling
// ============================================================================

/** Section wrapper with proper scroll margin */
export function GlossarySection({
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
export function GlossaryH2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-serif text-3xl mb-6 text-[var(--cq-text-primary)]">
      {children}
    </h2>
  )
}

/** Heading 3 - Subsection title */
export function GlossaryH3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-semibold text-xl mb-4 text-[var(--cq-text-primary)]">
      {children}
    </h3>
  )
}

/** Paragraph text */
export function GlossaryParagraph({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[var(--cq-text-secondary)] leading-relaxed mb-6 ${className}`}>
      {children}
    </p>
  )
}

/** Bullet list */
export function GlossaryBulletList({
  items,
  color = "default"
}: {
  items: ReactNode[]
  color?: "default" | "green" | "amber" | "white"
}) {
  const bulletColors = {
    default: "bg-[var(--cq-text-primary)]",
    green: "bg-green-600",
    amber: "bg-amber-600",
    white: "bg-white",
  }

  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-[var(--cq-text-secondary)]">
          <div className={`w-1.5 h-1.5 rounded-full ${bulletColors[color]} mt-2 flex-shrink-0`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Key insight callout box */
export function GlossaryKeyInsight({
  title = "Key Insight",
  children
}: {
  title?: string
  children: ReactNode
}) {
  return (
    <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
      <div className="flex gap-4">
        <div className="flex-shrink-0 w-1 bg-[var(--cq-button-primary)] rounded-full" />
        <div>
          <p className="font-semibold text-[var(--cq-text-primary)] mb-1">{title}</p>
          <p className="text-[var(--cq-text-secondary)] text-sm">{children}</p>
        </div>
      </div>
    </div>
  )
}

/** Two-column comparison cards */
export function GlossaryComparisonGrid({
  items
}: {
  items: { title: string; description: string }[]
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-4 mb-6">
      {items.map((item, i) => (
        <div key={i} className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
          <h4 className="font-semibold mb-2 text-[var(--cq-text-primary)]">{item.title}</h4>
          <p className="text-sm text-[var(--cq-text-secondary)]">{item.description}</p>
        </div>
      ))}
    </div>
  )
}

/** Pros/advantages card */
export function GlossaryAdvantagesCard({
  title = "Advantages",
  items
}: {
  title?: string
  items: string[]
}) {
  return (
    <div className="p-6 rounded-xl border border-green-200 bg-green-50/50 dark:bg-green-950/20 dark:border-green-800">
      <h4 className="font-semibold mb-4 text-green-800 dark:text-green-200">{title}</h4>
      <GlossaryBulletList items={items} color="green" />
    </div>
  )
}

/** Cons/criticisms card */
export function GlossaryCriticismsCard({
  title = "Criticisms",
  items
}: {
  title?: string
  items: string[]
}) {
  return (
    <div className="p-6 rounded-xl border border-amber-200 bg-amber-50/50 dark:bg-amber-950/20 dark:border-amber-800">
      <h4 className="font-semibold mb-4 text-amber-800 dark:text-amber-200">{title}</h4>
      <GlossaryBulletList items={items} color="amber" />
    </div>
  )
}

/** Pros and Cons side by side */
export function GlossaryProsConsGrid({
  advantages,
  criticisms,
  advantagesTitle = "Advantages",
  criticismsTitle = "Criticisms"
}: {
  advantages: string[]
  criticisms: string[]
  advantagesTitle?: string
  criticismsTitle?: string
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-6 mb-6">
      <GlossaryAdvantagesCard title={advantagesTitle} items={advantages} />
      <GlossaryCriticismsCard title={criticismsTitle} items={criticisms} />
    </div>
  )
}

/** Content card with border */
export function GlossaryContentCard({
  title,
  children,
  className = ""
}: {
  title?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6 ${className}`}>
      {title && <h4 className="font-semibold mb-4 text-[var(--cq-text-primary)]">{title}</h4>}
      {children}
    </div>
  )
}

/** Stat/variation cards in a grid */
export function GlossaryStatsGrid({
  items
}: {
  items: { value: string; label: string }[]
}) {
  const cols = items.length === 2 ? "sm:grid-cols-2" : items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"
  return (
    <div className={`grid ${cols} gap-4`}>
      {items.map((item, i) => (
        <div key={i} className="text-center p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
          <div className="font-serif text-2xl text-[var(--cq-button-primary)] mb-1">{item.value}</div>
          <div className="text-xs text-[var(--cq-text-territory)]">{item.label}</div>
        </div>
      ))}
    </div>
  )
}

/** FAQ accordion */
export function GlossaryFAQ({ items }: { items: FAQItem[] }) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={index}
          className="border border-[var(--cq-stroke-primary)] rounded-xl overflow-hidden bg-background"
        >
          <button
            onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[var(--cq-surface-secondary)]/50 transition-colors"
          >
            <span className="font-medium text-[var(--cq-text-primary)] pr-4">
              {item.question}
            </span>
            <ChevronDown
              className={`w-5 h-5 text-[var(--cq-text-territory)] flex-shrink-0 transition-transform duration-200 ${
                expandedFaq === index ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-200 ${
              expandedFaq === index ? "max-h-96" : "max-h-0"
            }`}
          >
            <div className="px-6 pb-4 text-[var(--cq-text-secondary)] leading-relaxed">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Key takeaways summary box (brand colored) */
export function GlossaryKeyTakeaways({
  title = "Key Takeaways",
  items
}: {
  title?: string
  items: string[]
}) {
  return (
    <div className="p-6 rounded-xl bg-[var(--cq-background-brand)] text-white">
      <h4 className="font-semibold mb-3">{title}</h4>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-white/80">
            <div className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
