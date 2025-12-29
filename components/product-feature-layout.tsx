"use client"

import { ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, LucideIcon, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

// ============================================================================
// TYPES
// ============================================================================

export interface PainPoint {
  title: string
  description: string
}

export interface HowItWorksStep {
  step: string
  title: string
  description: string
}

export interface Capability {
  title: string
  description: string
  icon: LucideIcon
}

export interface WorkflowIntegration {
  before: string[]
  after: string[]
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
  avatarInitial?: string
}

export interface ProductFeatureLayoutProps {
  /** Badge icon component */
  badgeIcon: LucideIcon
  /** Badge text (feature name) */
  badgeText: string
  /** Hero title */
  title: string
  /** Hero description */
  description: string
  /** Optional hero image path */
  heroImage?: string
  /** Pain points section - "Without CQ" */
  painPoints: PainPoint[]
  /** Pain points section description */
  painPointsDescription?: string
  /** How it works steps */
  howItWorks: HowItWorksStep[]
  /** Key capabilities */
  capabilities: Capability[]
  /** Workflow integration before/after */
  workflowIntegration: WorkflowIntegration
  /** Customer testimonial */
  testimonial: Testimonial
  /** CTA section title */
  ctaTitle: string
  /** CTA section description */
  ctaDescription: string
}

// ============================================================================
// MAIN LAYOUT COMPONENT
// ============================================================================

export function ProductFeatureLayout({
  badgeIcon: BadgeIcon,
  badgeText,
  title,
  description,
  heroImage,
  painPoints,
  painPointsDescription,
  howItWorks,
  capabilities,
  workflowIntegration,
  testimonial,
  ctaTitle,
  ctaDescription,
}: ProductFeatureLayoutProps) {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="product" />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className={cn(
            "grid gap-12 items-center",
            heroImage ? "lg:grid-cols-2" : "max-w-3xl"
          )}>
            {/* Hero content */}
            <div className="animate-fade-up">
              <Badge variant="secondary" className="mb-6 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
                <BadgeIcon className="w-3 h-3 mr-1.5" />
                {badgeText}
              </Badge>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6 leading-[1.1]">
                {title}
              </h1>
              <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                {description}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-8 bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
                >
                  <Link href="https://app.capq.ai/home/">
                    Start free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                  <Link href="/contact">Talk to sales</Link>
                </Button>
              </div>
            </div>

            {/* Hero image */}
            {heroImage && (
              <div className="relative animate-fade-up delay-200">
                <div className="relative aspect-[4/3] rounded-2xl border border-[var(--cq-stroke-primary)] overflow-hidden shadow-2xl shadow-black/10 bg-white">
                  <Image
                    src={heroImage}
                    alt={`${badgeText} product screenshot`}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-contain"
                    priority
                  />
                </div>
                {/* Decorative gradient overlay */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[var(--cq-button-primary)]/5 via-transparent to-[var(--cq-badge-blue)]/10 rounded-3xl -z-10 blur-xl" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pain Points Section - "Without CQ" */}
      <section className="py-16 md:py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="p-8 md:p-10 rounded-3xl border border-[var(--cq-stroke-primary)] bg-background">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
              <Badge variant="secondary" className="w-fit bg-[var(--cq-badge-gray)] text-[var(--cq-text-primary)]">
                Without CQ
              </Badge>
              {painPointsDescription && (
                <p className="text-[var(--cq-text-secondary)] max-w-2xl md:text-right">
                  {painPointsDescription}
                </p>
              )}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {painPoints.map((item, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 hover:border-[var(--cq-stroke-primary)]/80 transition-colors"
                >
                  <h3 className="font-semibold text-lg mb-2 text-[var(--cq-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--cq-text-territory)] mb-3 uppercase">
              How it works
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
              Simple, powerful workflow
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {howItWorks.map((step, i) => (
              <div
                key={step.step}
                className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg hover:shadow-[var(--cq-button-primary)]/5 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)] flex items-center justify-center text-[var(--cq-text-primary)] font-semibold flex-shrink-0 group-hover:bg-[var(--cq-button-primary)] group-hover:text-white group-hover:border-[var(--cq-button-primary)] transition-all">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Capabilities Section */}
      <section className="py-16 md:py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--cq-text-territory)] mb-3 uppercase">
              Key capabilities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
              Everything you need
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon
              return (
                <div
                  key={i}
                  className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex p-3 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)] text-[var(--cq-text-primary)] mb-4 group-hover:bg-[var(--cq-button-primary)] group-hover:text-white group-hover:border-[var(--cq-button-primary)] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cap.title}</h3>
                  <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Workflow Integration Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="p-8 md:p-10 rounded-3xl border border-[var(--cq-stroke-primary)] bg-gradient-to-br from-[var(--cq-surface-secondary)]/50 to-transparent">
            <div className="mb-10">
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--cq-text-territory)] mb-3 uppercase">
                Workflow integration
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
                Fits into your process
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Before */}
              <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-text-territory)]" />
                  <h4 className="font-semibold text-[var(--cq-text-territory)]">Before this step</h4>
                </div>
                <ul className="space-y-3">
                  {workflowIntegration.before.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                      <ArrowRight className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--cq-text-territory)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div className="p-6 rounded-2xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]/30">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                  <h4 className="font-semibold text-[var(--cq-button-primary)]">After this step</h4>
                </div>
                <ul className="space-y-3">
                  {workflowIntegration.after.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                      <Zap className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--cq-button-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 md:py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative p-8 md:p-12 rounded-3xl border border-[var(--cq-stroke-primary)] bg-background overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--cq-badge-blue)] rounded-full blur-[100px] opacity-30" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[var(--cq-button-primary)] rounded-full blur-[80px] opacity-10" />

            <div className="relative">
              <p className="text-xs font-semibold tracking-[0.2em] text-[var(--cq-text-territory)] mb-6 uppercase">
                What our customers say
              </p>
              <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed mb-8 text-[var(--cq-text-primary)]">
                "{testimonial.quote}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white font-semibold">
                  {testimonial.avatarInitial || testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-[var(--cq-text-primary)]">{testimonial.author}</p>
                  <p className="text-sm text-[var(--cq-text-territory)]">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight mb-6">
            {ctaTitle}
          </h2>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            {ctaDescription}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-12 px-8 bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
            >
              <Link href="https://app.capq.ai/home/">
                Start free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 px-8 border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">Talk to sales</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
