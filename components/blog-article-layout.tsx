"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Copy,
  List,
  Share2,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useEffect, useRef, ReactNode } from "react"

// ============================================================================
// TYPES
// ============================================================================

export interface TOCItem {
  id: string
  title: string
  level: 1 | 2
}

export interface Author {
  name: string
  role: string
  href?: string
  /** Avatar initials (e.g., "CQ") or image URL */
  avatar?: string
}

export interface RelatedArticle {
  title: string
  category: string
  readTime: string
  href: string
  image?: string
}

export interface BlogArticleLayoutProps {
  /** Article title displayed in hero */
  title: string
  /** Article description/subtitle */
  description: string
  /** Category badge text */
  category: string
  /** Publication date (e.g., "December 2024") */
  publishDate: string
  /** Estimated read time (e.g., "12 min read") */
  readTime: string
  /** Author information */
  author: Author
  /** Table of contents items */
  tableOfContents: TOCItem[]
  /** Related articles to show at bottom */
  relatedArticles?: RelatedArticle[]
  /** Breadcrumb category (shown after Insights) */
  breadcrumbCategory?: string
  /** Main article content */
  children: ReactNode
}

// ============================================================================
// MAIN LAYOUT COMPONENT
// ============================================================================

/**
 * Blog Article Layout
 *
 * A consistent layout template for all blog/insight article pages.
 * Features:
 * - Left sidebar with sticky "Rundown" TOC
 * - Article header with breadcrumb, author, and meta
 * - Share functionality
 * - Related articles section
 * - Sidebar fades out when approaching related articles
 */
export function BlogArticleLayout({
  title,
  description,
  category,
  publishDate,
  readTime,
  author,
  tableOfContents,
  relatedArticles = [],
  breadcrumbCategory,
  children,
}: BlogArticleLayoutProps) {
  const [activeSection, setActiveSection] = useState(tableOfContents[0]?.id || "")
  const [copied, setCopied] = useState(false)
  const [hideSidebar, setHideSidebar] = useState(false)
  const [sidebarOpacity, setSidebarOpacity] = useState(1)
  const [heroVisible, setHeroVisible] = useState(true)
  const articleRef = useRef<HTMLDivElement>(null)
  const relatedRef = useRef<HTMLElement>(null)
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
      { rootMargin: "-20% 0px -80% 0px" }
    )

    tableOfContents.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [tableOfContents])

  // Hide sidebar when related articles come into view
  useEffect(() => {
    const handleScroll = () => {
      const related = relatedRef.current
      if (!related) return
      const rect = related.getBoundingClientRect()
      const start = window.innerHeight * 0.8
      const end = window.innerHeight * 0.5
      const t = Math.min(1, Math.max(0, (start - rect.top) / (start - end)))
      setSidebarOpacity(1 - t)
      setHideSidebar(rect.top <= end)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Track hero visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHeroVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.2 }
    )
    const target = heroRef.current
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Article Header */}
      <header ref={heroRef} className="relative pt-12 pb-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-8">
            <Link href="/resources" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Resources
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/resources/insights" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-secondary)]">{breadcrumbCategory || category}</span>
          </nav>

          <div className="max-w-4xl">
            <Badge variant="secondary" className="mb-6">
              {category}
            </Badge>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-6 leading-[1.1]">
              {title}
            </h1>

            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-8">
              {description}
            </p>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-[var(--cq-stroke-primary)]">
              <Link href={author.href || "#"} className="flex items-center gap-3 group">
                {author.avatar?.startsWith("/") || author.avatar?.startsWith("http") ? (
                  <Image
                    src={author.avatar}
                    alt={author.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[var(--cq-background-brand)] flex items-center justify-center text-white font-medium">
                    {author.avatar || author.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                )}
                <div>
                  <div className="font-medium group-hover:text-[var(--cq-button-primary)] transition-colors">{author.name}</div>
                  <div className="text-sm text-[var(--cq-text-territory)]">{author.role}</div>
                </div>
              </Link>

              <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{publishDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area with Sidebar */}
      <div ref={articleRef} className="relative mx-auto max-w-6xl px-6 py-16">
        <div className="lg:flex lg:gap-12">
          {/* Sidebar - Left side, sticky */}
          <aside className="hidden lg:block w-[240px] flex-shrink-0">
            <div
              className={`w-[240px] transition-opacity duration-300 ${
                hideSidebar ? "opacity-0" : "opacity-100"
              } ${heroVisible ? "relative" : "fixed top-24 left-[calc((100vw-1152px)/2)]"}`}
              style={{
                opacity: sidebarOpacity,
                pointerEvents: sidebarOpacity < 0.05 ? "none" : "auto",
              }}
            >
              <div className="space-y-6">
                {/* Table of Contents */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <List className="w-4 h-4 text-[var(--cq-text-territory)]" />
                    <h3 className="font-semibold text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                      Rundown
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
            </div>
          </aside>

          {/* Article Content */}
          <div className="flex-1 min-w-0">
            <article className="prose prose-lg max-w-none">
              {children}

              {/* Share */}
              <div className="flex items-center justify-between py-8 border-t border-b border-[var(--cq-stroke-primary)] not-prose">
                <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)]">
                  <Share2 className="w-4 h-4" />
                  <span>Share this article:</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="https://twitter.com/intent/tweet?url="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                  >
                    <svg className="w-5 h-5 text-[var(--cq-text-territory)]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/sharing/share-offsite/?url="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                  >
                    <svg className="w-5 h-5 text-[var(--cq-text-territory)]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  <button
                    onClick={copyLink}
                    className="p-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                  >
                    <Copy className="w-5 h-5 text-[var(--cq-text-territory)]" />
                  </button>
                  {copied && (
                    <span className="text-sm text-green-600">Copied!</span>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section ref={relatedRef} className="py-16 bg-[var(--cq-surface-secondary)]/30 border-t border-[var(--cq-stroke-primary)]">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-3xl">Related Articles</h2>
              <Link
                href="/resources/insights"
                className="text-sm text-[var(--cq-button-primary)] hover:underline flex items-center gap-1"
              >
                View all insights
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((article, i) => (
                <Link
                  key={i}
                  href={article.href}
                  className="group p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
                >
                  <Badge variant="secondary" className="mb-3 text-xs">
                    {article.category}
                  </Badge>
                  <h3 className="font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[var(--cq-text-territory)]">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back to Insights */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link
          href="/resources/insights"
          className="inline-flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-button-primary)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>
      </div>

      <Footer />
    </main>
  )
}

// ============================================================================
// CONTENT COMPONENTS - Use these for consistent styling
// ============================================================================

/** Section wrapper with proper scroll margin */
export function ArticleSection({
  id,
  children,
  className = ""
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`scroll-mt-24 mb-12 ${className}`}>
      {children}
    </section>
  )
}

/** Heading 2 - Main section title with bottom border */
export function ArticleH2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-serif text-3xl mb-6 pb-3 border-b border-[var(--cq-stroke-primary)]">
      {children}
    </h2>
  )
}

/** Heading 3 - Subsection title */
export function ArticleH3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-serif text-2xl mb-4">
      {children}
    </h3>
  )
}

/** Heading 4 - Minor heading */
export function ArticleH4({ children }: { children: ReactNode }) {
  return (
    <h4 className="font-semibold mb-2">
      {children}
    </h4>
  )
}

/** Paragraph text */
export function ArticleParagraph({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[var(--cq-text-secondary)] leading-relaxed mb-6 ${className}`}>
      {children}
    </p>
  )
}

/** Lead/intro paragraph (larger text) */
export function ArticleLeadParagraph({ children }: { children: ReactNode }) {
  return (
    <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-6">
      {children}
    </p>
  )
}

/** Bullet list */
export function ArticleBulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5 mb-6">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Content box with background */
export function ArticleContentBox({
  title,
  children,
  variant = "default"
}: {
  title?: string
  children: ReactNode
  variant?: "default" | "brand" | "highlight"
}) {
  const variantClasses = {
    default: "bg-[var(--cq-surface-secondary)]/50 border-[var(--cq-stroke-primary)]",
    brand: "bg-[var(--cq-background-brand)] text-white border-transparent",
    highlight: "bg-[var(--cq-badge-blue)] border-[var(--cq-button-primary)]/20",
  }

  return (
    <div className={`rounded-xl p-6 mb-6 border ${variantClasses[variant]}`}>
      {title && <h4 className="font-semibold mb-4">{title}</h4>}
      {children}
    </div>
  )
}

/** Feature grid (2 columns) */
export function ArticleFeatureGrid({
  items
}: {
  items: { title: string; description: string }[]
}) {
  return (
    <div className="grid sm:grid-cols-2 gap-4 mb-6">
      {items.map((item, i) => (
        <div key={i} className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
          <h5 className="font-semibold mb-1">{item.title}</h5>
          <p className="text-sm text-[var(--cq-text-secondary)]">{item.description}</p>
        </div>
      ))}
    </div>
  )
}

/** Numbered list */
export function ArticleNumberedList({
  items
}: {
  items: { title: string; description: string }[]
}) {
  return (
    <div className="space-y-6 mb-6">
      {items.map((item, i) => (
        <div key={i} className="flex gap-4">
          <span className="text-sm font-semibold text-[var(--cq-text-primary)] flex-shrink-0 mt-0.5">
            {i + 1}.
          </span>
          <div>
            <h4 className="font-semibold mb-1">{item.title}</h4>
            <p className="text-[var(--cq-text-secondary)]">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Phase/step cards */
export function ArticlePhaseCards({
  phases
}: {
  phases: { title: string; items: string[] }[]
}) {
  return (
    <div className="space-y-4 mb-6">
      {phases.map((phase, i) => (
        <div key={i} className="border border-[var(--cq-stroke-primary)] rounded-xl p-5">
          <h4 className="font-semibold mb-3">{phase.title}</h4>
          <div className="flex flex-wrap gap-2">
            {phase.items.map((item, j) => (
              <span key={j} className="text-sm px-3 py-1 rounded-full bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Data table */
export function ArticleTable({
  headers,
  rows,
  importanceBadges = false
}: {
  headers: string[]
  rows: (string | { text: string; badge?: "Critical" | "High" | "Medium" | "Emerging" })[][]
  importanceBadges?: boolean
}) {
  const getBadgeClass = (importance: string) => {
    switch (importance) {
      case "Critical": return "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300"
      case "High": return "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
      case "Emerging": return "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  return (
    <div className="border border-[var(--cq-stroke-primary)] rounded-xl overflow-hidden mb-6">
      <table className="w-full">
        <thead className="bg-[var(--cq-surface-secondary)]">
          <tr>
            {headers.map((header, i) => (
              <th key={i} className="text-left px-4 py-3 font-semibold">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--cq-stroke-primary)]">
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-[var(--cq-text-secondary)]">
                  {typeof cell === "object" && cell.badge ? (
                    <Badge variant="secondary" className={getBadgeClass(cell.badge)}>
                      {cell.text || cell.badge}
                    </Badge>
                  ) : (
                    typeof cell === "string" ? cell : (cell as { text: string }).text
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Product highlight card */
export function ArticleProductCard({
  logo,
  name,
  tagline,
  description,
  features
}: {
  logo?: string
  name: string
  tagline: string
  description: string
  features: string[]
}) {
  return (
    <div className="bg-[var(--cq-surface-secondary)]/30 rounded-xl p-6 border border-[var(--cq-stroke-primary)] mb-6">
      <div className="flex items-center gap-3 mb-4">
        {logo && <Image src={logo} alt={name} width={40} height={40} />}
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p className="text-sm text-[var(--cq-text-territory)]">{tagline}</p>
        </div>
      </div>
      <p className="text-[var(--cq-text-secondary)] mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {features.map((feature, i) => (
          <Badge key={i} variant="secondary" className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">
            {feature}
          </Badge>
        ))}
      </div>
    </div>
  )
}

/** CTA card with gradient */
export function ArticleCTACard({
  title,
  description,
  primaryText,
  primaryHref,
  secondaryText,
  secondaryHref
}: {
  title: string
  description: string
  primaryText: string
  primaryHref: string
  secondaryText?: string
  secondaryHref?: string
}) {
  return (
    <div className="bg-gradient-to-r from-[var(--cq-button-primary)] to-[var(--cq-background-brand)] rounded-xl p-8 text-white mb-6">
      <h3 className="font-serif text-2xl mb-3">{title}</h3>
      <p className="text-white/80 mb-6">{description}</p>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" className="bg-white text-[var(--cq-button-primary)] hover:bg-white/90" asChild>
          <Link href={primaryHref}>
            {primaryText}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        {secondaryText && secondaryHref && (
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white bg-transparent hover:bg-white/10 hover:text-white"
            asChild
          >
            <Link href={secondaryHref}>
              {secondaryText}
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}

/** Note/disclaimer text */
export function ArticleNote({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-[var(--cq-text-territory)] italic mb-6">
      {children}
    </p>
  )
}

/** Subsection with ID (for nested TOC items) */
export function ArticleSubsection({
  id,
  children,
  className = ""
}: {
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <div id={id} className={`scroll-mt-24 mb-10 ${className}`}>
      {children}
    </div>
  )
}
