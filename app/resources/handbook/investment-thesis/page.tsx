"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Clock,
  List,
  X,
} from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useEffect, useRef } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "bankable-thesis", title: "The Bankable Thesis Framework", level: 1 },
  { id: "why-you", title: "Why You?", level: 2 },
  { id: "why-now", title: "Why Now?", level: 2 },
  { id: "why-this-strategy", title: "Why This Strategy?", level: 2 },
  { id: "mandate-alignment", title: "Mandate Alignment with LP Priorities", level: 1 },
  { id: "spiky-theses", title: "Spiky vs. Generic Theses", level: 1 },
  { id: "working-session", title: "The 3-Question Working Session", level: 1 },
  { id: "validation", title: "Validation Checklist", level: 1 },
  { id: "common-mistakes", title: "Common Thesis Mistakes", level: 1 },
  { id: "thought-leadership", title: "Thought Leadership as Proof", level: 1 },
  { id: "case-studies", title: "Case Studies", level: 1 },
  { id: "sourcing-audit", title: "Sourcing Advantage Audit", level: 1 },
]

const chapters = [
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

export default function ChapterPage() {
  const [activeSection, setActiveSection] = useState("overview")
  const [showSidebar, setShowSidebar] = useState(true)
  const [chaptersOpen, setChaptersOpen] = useState(false)
  const articleRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const [heroVisible, setHeroVisible] = useState(true)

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
  }, [])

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

  const currentChapterIndex = 0
  const prevChapter = chapters[currentChapterIndex - 1] || null
  const nextChapter = chapters[currentChapterIndex + 1] || null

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
            <span className="text-[var(--cq-text-primary)]">Chapter 1</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <BookMarked className="w-3 h-3 mr-1.5" />
            Chapter 01
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Defining Your Investment Thesis
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            A guide to crafting a &quot;bankable thesis&quot;—a specific, defensible investment strategy aligned with LP expectations that answers why you, why now, and why this strategy.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>15 min read</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>13 sections</span>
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
                  <span className="text-[var(--cq-text-territory)]">Chapter 01:</span>{" "}
                  Investment Thesis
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
                      {chapters.map((chapter, i) => (
                        <Link
                          key={i}
                          href={chapter.href}
                          onClick={() => setChaptersOpen(false)}
                          className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                            i === currentChapterIndex
                              ? "bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]"
                              : "hover:bg-[var(--cq-surface-secondary)]/50"
                          }`}
                        >
                          <span className={`text-xs font-mono mt-0.5 ${
                            i === currentChapterIndex
                              ? "text-[var(--cq-button-primary)]"
                              : "text-[var(--cq-text-territory)]"
                          }`}>
                            {chapter.number}
                          </span>
                          <span className={`text-sm ${
                            i === currentChapterIndex ? "font-medium" : ""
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

                {/* CTA Card - Compact */}
                <div className="mt-8 p-4 rounded-xl bg-[var(--cq-background-brand)] text-white">
                  <h4 className="font-semibold text-sm mb-2">Need help?</h4>
                  <p className="text-xs text-white/70 mb-3">
                    CQ helps you refine your thesis and connect with LPs.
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
              {/* Overview */}
              <section id="overview" className="scroll-mt-32 mb-16">
                <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed">
                  This chapter guides emerging fund managers in crafting a &quot;bankable thesis&quot;—a specific, defensible investment strategy aligned with LP expectations. The framework centers on three core questions: <strong>Why you? Why now? Why this strategy?</strong>
                </p>
              </section>

              {/* The Bankable Thesis Framework */}
              <section id="bankable-thesis" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">The &quot;Bankable Thesis&quot; Framework</h2>
                <p className="text-[var(--cq-text-secondary)] mb-8">
                  A bankable thesis isn&apos;t just about having a good idea—it&apos;s about proving you can execute on it. LPs evaluate managers through a rigorous lens, looking for evidence of competitive advantage, market timing, and strategic focus.
                </p>

                {/* Why You */}
                <div id="why-you" className="scroll-mt-32 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <h3 className="font-semibold text-xl mb-4">
                    Why You?
                  </h3>
                  <p className="text-[var(--cq-text-secondary)] mb-4">
                    Prove your competitive edge through documented access rather than future promises.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Quantify sourcing advantages</strong> by tracking introductions per month, first-meeting conversion rates, and diligence rates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Make attribution legible</strong> by presenting evidence of prior decision-making influence</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Establish clear governance structures</strong> with documented roles and responsibilities</span>
                    </li>
                  </ul>
                </div>

                {/* Why Now */}
                <div id="why-now" className="scroll-mt-32 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <h3 className="font-semibold text-xl mb-4">
                    Why Now?
                  </h3>
                  <p className="text-[var(--cq-text-secondary)] mb-4">
                    Position your thesis within current market realities.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Account for institutional selectivity</strong> and growing private-wealth channel interest</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Tie timing to tangible market catalysts</strong>—regulatory shifts, distribution changes, supply-chain redesigns</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Show your pipeline currently exploits</strong> these market conditions</span>
                    </li>
                  </ul>
                </div>

                {/* Why This Strategy */}
                <div id="why-this-strategy" className="scroll-mt-32 mb-10 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                  <h3 className="font-semibold text-xl mb-4">
                    Why This Strategy?
                  </h3>
                  <p className="text-[var(--cq-text-secondary)] mb-4">
                    Constrain your focus to demonstrate expertise and repeatability.
                  </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Specific stage, geography, and 2-3 subsectors</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Deal sourcing mechanics</strong>—qualification screens and underwriting questions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]"><strong>Portfolio mathematics</strong>—check size, ownership targets, reserves, and velocity expectations</span>
                  </li>
                </ul>
              </div>
              </section>

              {/* Mandate Alignment */}
              <section id="mandate-alignment" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">Mandate Alignment with LP Priorities</h2>
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  Understanding current allocation trends helps you position your thesis effectively:
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Family Offices</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Maintain strong alternatives exposure alongside bonds and equities</p>
                  </div>
                  <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">Institutional LPs</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Emphasize track record, operational discipline, and co-invest capacity</p>
                  </div>
                  <div className="p-5 rounded-xl bg-[var(--cq-surface-secondary)]/50 border border-[var(--cq-stroke-primary)]">
                    <h4 className="font-semibold mb-2">All Investor Types</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Geopolitical resilience and scenario planning matter across the board</p>
                  </div>
                </div>
              </section>

              {/* Spiky vs Generic */}
              <section id="spiky-theses" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">&quot;Spiky&quot; vs. Generic Theses</h2>
                <div className="p-6 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 mb-6">
                  <p className="text-[var(--cq-text-primary)] font-medium">
                    &quot;Spiky&quot; (focused) mandates outperform broad ones. Allocators prefer managers who demonstrate tight constraints and specific mechanics.
                  </p>
                </div>
                <p className="text-[var(--cq-text-secondary)] mb-4">
                  Allocators prefer managers who demonstrate:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Tight stage/geography/subsector constraints</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Specific founder profile targeting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">Transparent mechanics with conversion metrics</span>
                  </li>
                </ul>
              </section>

              {/* Working Session */}
              <section id="working-session" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">
                  The 3-Question Working Session
                </h2>
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  A structured half-day workshop guides partners through identifying key competitive advantages:
                </p>
                <div className="space-y-4">
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">1. Unnatural Access Channels</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Document monthly intro counts and conversion rates from each channel</p>
                  </div>
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">2. Asymmetric Underwriting Capabilities</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Questions answerable in week one that competitors cannot address</p>
                  </div>
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">3. Post-Investment Value-Creation Playbooks</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Assigned owners, hours, and SLAs for portfolio company support</p>
                  </div>
                </div>
              </section>

              {/* Validation Checklist */}
              <section id="validation" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">Validation Checklist</h2>
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  Before launching fundraising, validate these critical elements:
                </p>
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>~80 founder conversations</strong> in your exact focus area (6-9 months)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>30-40% fit rate</strong> within mandate</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Conversion math</strong> supporting proposed fund size</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]"><strong>Third-party validation</strong> and diligence-ready materials</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Common Mistakes */}
              <section id="common-mistakes" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">Common Thesis Mistakes</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Overly broad mandates lacking focus",
                    "Experience misalignment—unproven attribution",
                    "Unsustainable sourcing relying on paid lists",
                    "Missing fund mathematics (check size, ownership, reserves)",
                    "Unsubstantiated impact claims",
                    "Non-standard reporting formats",
                  ].map((mistake, i) => (
                    <div key={i} className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
                      <p className="text-sm text-amber-800 dark:text-amber-200">{mistake}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Thought Leadership */}
              <section id="thought-leadership" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">Thought Leadership as Proof</h2>
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  Publishing demonstrates operating discipline and accelerates LP diligence by showing repeatable process rather than rhetoric.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">Monthly &quot;Seam Memos&quot;</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">1,000-1,500 words explaining specific bottlenecks and opportunities</p>
                  </div>
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">Quarterly Founder Playbooks</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Templates and timelines for common challenges</p>
                  </div>
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">&quot;What We Won&apos;t Do&quot; Posts</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Clarifying mandate boundaries shows discipline</p>
                  </div>
                  <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-2">Content Library</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">Housing content with diligence materials linked</p>
                  </div>
                </div>
              </section>

              {/* Case Studies */}
              <section id="case-studies" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">Case Studies</h2>
                <div className="space-y-4">
                  <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold text-lg mb-2">Raven Indigenous Capital Partners</h4>
                    <p className="text-[var(--cq-text-secondary)]">Indigenous-led access creating defensible sourcing advantage through community relationships and cultural alignment.</p>
                  </div>
                  <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold text-lg mb-2">The51</h4>
                    <p className="text-[var(--cq-text-secondary)]">Regional (Prairie) + gender-lens focus generating proprietary flow by combining geographic specialization with impact mandate.</p>
                  </div>
                  <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold text-lg mb-2">Amplify Capital</h4>
                    <p className="text-[var(--cq-text-secondary)]">Impact measurement integration differentiating sourcing and LP reporting through rigorous ESG frameworks.</p>
                  </div>
                </div>
              </section>

              {/* Sourcing Audit */}
              <section id="sourcing-audit" className="scroll-mt-32 mb-16">
                <h2 className="font-serif text-3xl mb-6">
                  Sourcing Advantage Audit Structure
                </h2>
                <p className="text-[var(--cq-text-secondary)] mb-6">
                  Document in slides and data-room exhibits:
                </p>
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Named sourcing channels with monthly intro volumes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Five-factor qualification screens and hit rates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Actual conversion metrics (intro→meeting→diligence→term sheet)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">Post-investment assets generating next-cycle deal flow</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                      <span className="text-[var(--cq-text-secondary)]">ILPA-aligned governance and reporting samples</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Chapter Navigation */}
              <nav className="flex items-center justify-between pt-8 border-t border-[var(--cq-stroke-primary)]">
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
