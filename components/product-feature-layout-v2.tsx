"use client"

import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { NavigationV2 } from "@/components/navigation-v2"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { CTASection } from "@/components/cta-section"
import { InfoCard } from "@/components/feature-card"
import { ArrowRight, LucideIcon, Check } from "lucide-react"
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

export interface FAQItem {
  question: string
  answer: string
}

export interface ProductFeatureLayoutV2Props {
  badgeIcon: LucideIcon
  badgeText: string
  title: string
  description: string
  heroImage?: string
  // These props are kept for backwards compatibility but sections are not rendered
  painPoints?: PainPoint[]
  painPointsDescription?: string
  workflowIntegration?: WorkflowIntegration
  testimonial?: Testimonial
  // These are still used
  howItWorks: HowItWorksStep[]
  capabilities?: Capability[]
  ctaTitle?: string
  ctaDescription?: string
  // New props for simplified layout
  trustStrip?: string
  showFullFunnel?: boolean
  // New props for additional sections
  previewSection?: React.ReactNode
  faqItems?: FAQItem[]
}

// Full funnel stages for context section
const fullFunnelStages = [
  "LP Database",
  "AI Matching",
  "Cold Email",
  "Data Room",
  "AI Q&A",
  "NDA Signing",
  "LP Portal",
  "Commitment Tracking",
]

// ============================================================================
// SIMPLIFIED V2 LAYOUT COMPONENT
// ============================================================================

export function ProductFeatureLayoutV2({
  badgeIcon: BadgeIcon,
  badgeText,
  title,
  description,
  heroImage,
  howItWorks,
  capabilities = [],
  ctaTitle,
  ctaDescription,
  trustStrip,
  showFullFunnel = false,
  previewSection,
  faqItems,
}: ProductFeatureLayoutV2Props) {
  // Take first 4 capabilities for cleaner display
  const displayCapabilities = capabilities.slice(0, 4)
  const hasCapabilities = displayCapabilities.length > 0

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavigationV2 currentPage="product" />

      {/* Hero Section - Simple, positive value */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className={cn(
            "grid gap-12 items-center",
            heroImage ? "lg:grid-cols-2" : "max-w-3xl"
          )}>
            {/* Hero content */}
            <div>
              <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
                <BadgeIcon className="w-3 h-3 mr-1.5" />
                {badgeText}
              </Badge>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6 leading-[1.1]">
                {title}
              </h1>

              <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                {description}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex flex-col gap-2">
                  <Button
                    asChild
                    size="lg"
                    className="h-14 px-10 text-lg font-medium bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90 shadow-lg shadow-[var(--cq-button-primary)]/20"
                  >
                    <Link href="https://app.capq.ai/home/">
                      Start free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <span className="text-sm text-[var(--cq-text-secondary)]">
                    No credit card required
                  </span>
                </div>
                <Link
                  href="/contact-v2"
                  className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] underline underline-offset-4"
                >
                  Or book a demo
                </Link>
              </div>

              {/* Trust Strip */}
              {trustStrip && (
                <p className="mt-6 text-sm text-[var(--cq-text-secondary)]">
                  {trustStrip}
                </p>
              )}
            </div>

            {/* Hero media - Screenshot only, no fake video */}
            {heroImage && (
              <div className="relative">
                <div className="relative aspect-[4/3] rounded-2xl border border-[var(--cq-stroke-primary)] overflow-hidden shadow-2xl shadow-black/10 bg-white">
                  <Image
                    src={heroImage}
                    alt={`${badgeText} interface`}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <Section background="muted">
        <SectionHeader
          badge="How it works"
          title="Simple, powerful workflow"
          centered
        />

        <div className="grid md:grid-cols-2 gap-6">
          {howItWorks.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white font-semibold flex-shrink-0">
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
      </Section>

      {/* Key Capabilities Section - Only shown if capabilities provided */}
      {hasCapabilities && (
        <Section>
          <SectionHeader
            badge="Capabilities"
            title={`What you can do with ${badgeText}`}
            centered
          />

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {displayCapabilities.map((cap, i) => {
              const Icon = cap.icon
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
                >
                  <div className="inline-flex p-3 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)] text-[var(--cq-text-primary)] mb-4">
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
        </Section>
      )}

      {/* Full Funnel Context - Only shown if showFullFunnel is true */}
      {showFullFunnel && (
        <Section background="muted">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
              Part of the full funnel
            </Badge>
            <h2 className="font-serif text-2xl sm:text-3xl tracking-tight mb-4">
              {badgeText} connects to everything else
            </h2>
            <p className="text-[var(--cq-text-secondary)] mb-8">
              One workflow from LP discovery to signed commitment.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {fullFunnelStages.map((stage) => (
                <div
                  key={stage}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full border text-sm",
                    stage === badgeText
                      ? "border-[var(--cq-button-primary)] bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] font-medium"
                      : "border-[var(--cq-stroke-primary)] bg-background"
                  )}
                >
                  <Check className={cn(
                    "w-4 h-4",
                    stage === badgeText ? "text-[var(--cq-button-primary)]" : "text-[var(--cq-button-primary)]"
                  )} />
                  {stage}
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Preview Section - Custom content passed as prop */}
      {previewSection && (
        <Section>
          {previewSection}
        </Section>
      )}

      {/* FAQ Section */}
      {faqItems && faqItems.length > 0 && (
        <Section background="muted">
          <SectionHeader
            badge="FAQ"
            title="Common questions"
            centered
          />
          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((item, i) => (
              <InfoCard
                key={i}
                title={item.question}
                className="bg-background"
              >
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  {item.answer}
                </p>
              </InfoCard>
            ))}
          </div>
        </Section>
      )}

      {/* Final CTA */}
      <CTASection
        title={ctaTitle || "Ready to close your fund faster?"}
        description={ctaDescription || "Start free. See LP matches in minutes."}
        primaryText="Start free"
        primaryHref="https://app.capq.ai/home/"
        secondaryText="Book a demo"
        secondaryHref="/contact-v2"
        variant="brand"
        className="py-16 md:py-24"
      />

      <Footer />
    </main>
  )
}
