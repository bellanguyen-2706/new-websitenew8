import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BarChart3,
  Brain,
  Database,
  FileText,
  FolderLock,
  Globe,
  LineChart,
  Mail,
  MessageSquare,
  PieChart,
  Search,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { CTASection } from "@/components/cta-section"

const features = [
  {
    id: "lp-database",
    icon: Database,
    title: "LP Database",
    subtitle: "150K+ investor profiles & mandates",
    description:
      "Find allocators fast with AI-enriched profiles, mandates, and contact-ready data across institutional LPs and family offices.",
    highlights: [
      "Institutional & family office coverage",
      "Mandates, preferences, and activity",
      "Contact-ready details, always fresh",
    ],
    image: "/firms.png",
  },
  {
    id: "ai-matching",
    icon: Target,
    title: "AI Matching",
    subtitle: "Score & rank investor fit",
    description:
      "Score alignment automatically—strategy, ticket size, geography, and sector—so you spend time only on the right LPs.",
    highlights: [
      "Fit scoring across mandate signals",
      "Ranked shortlists by deal criteria",
      "Instant filters for stage & geography",
    ],
    image: "/matching.png",
  },
  {
    id: "cold-email",
    icon: Mail,
    title: "Cold Email",
    subtitle: "Personalized outreach sequences",
    description:
      "Launch personalized cadences to target LPs with AI-written copy tuned to each mandate and stage of your process.",
    highlights: [
      "Sequenced outreach by segment",
      "AI-personalized messaging",
      "Engagement tracking & replies",
    ],
    image: "/contact.jpg",
  },
  {
    id: "data-room",
    icon: FolderLock,
    title: "Data Room",
    subtitle: "Secure document sharing",
    description:
      "Secure, branded rooms with granular permissions, watermarks, and audit trails—ready for diligence-grade sharing.",
    highlights: [
      "Granular access controls",
      "Watermarks & audit trails",
      "Branded LP experience",
    ],
    image: "/data-room.png",
  },
  {
    id: "ai-qa",
    icon: MessageSquare,
    title: "AI Q&A",
    subtitle: "24/7 investor question handling",
    description:
      "Handle investor questions instantly with AI answers grounded in your data room, keeping conversations moving around the clock.",
    highlights: [
      "Context from your documents",
      "Instant responses to LP questions",
      "Searchable Q&A history",
    ],
    image: "/ask-ai.png",
  },
  {
    id: "nda-signing",
    icon: FileText,
    title: "NDA Signing",
    subtitle: "Gate access without manual chasing",
    description:
      "Gate sensitive materials with automated NDA collection and tracking—no more manual chasing before sharing docs.",
    highlights: [
      "Automated NDA requests",
      "Signature tracking",
      "Access gating controls",
    ],
    image: "/nda-setting.png",
  },
  {
    id: "lp-portal",
    icon: Users,
    title: "LP Portal",
    subtitle: "Branded investor experience",
    description:
      "Deliver a polished LP portal with your branding, organized updates, and self-serve access to key materials.",
    highlights: [
      "Branded LP workspace",
      "Updates and notices in one place",
      "Self-serve access for LPs",
    ],
    image: "/my-deal.png",
  },
  {
    id: "commitment-tracking",
    icon: LineChart,
    title: "Commitment Tracking",
    subtitle: "From soft-circle to hard commit",
    description:
      "Track commitments from initial interest through close with clear status, tasks, and team visibility.",
    highlights: [
      "Soft to hard commit pipeline",
      "Tasking and reminders",
      "Team visibility and notes",
    ],
    image: "/deal-management.png",
  },
]

const integrations = [
  { name: "Salesforce", icon: Globe },
  { name: "HubSpot", icon: MessageSquare },
  { name: "Gmail", icon: Mail },
  { name: "Outlook", icon: Mail },
  { name: "Slack", icon: MessageSquare },
  { name: "DocuSign", icon: FileText },
]

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="product" />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
              <Sparkles className="w-3 h-3 mr-1.5" />
              Platform Overview
            </Badge>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-6">
              The complete fundraising platform for alternative investments
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              Everything you need to find investors, manage deals, and close faster — powered by AI and built specifically for fund managers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
              >
                <Link href="https://app.capq.ai/home/">
                  Start for free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                <Link href="/contact">Watch demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Navigation */}
      <section className="border-y border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex overflow-x-auto py-4 gap-2 scrollbar-hide">
            {features.map((feature) => (
              <a
                key={feature.id}
                href={`#${feature.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm whitespace-nowrap bg-background border border-[var(--cq-stroke-primary)] hover:border-[var(--cq-button-primary)]/30 hover:bg-[var(--cq-surface-selected)] transition-colors"
              >
                <feature.icon className="w-4 h-4" />
                {feature.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Sections */}
      {features.map((feature, index) => (
        <Section
          key={feature.id}
          id={feature.id}
          background={index % 2 === 1 ? "muted" : "default"}
        >
          <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
            <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
              <div className="inline-flex p-3 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)] text-[var(--cq-text-primary)] mb-6">
                <feature.icon className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-4xl tracking-tight mb-2">{feature.title}</h2>
              <p className="text-[var(--cq-button-primary)] font-medium mb-4">{feature.subtitle}</p>
              <p className="text-lg text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-3 mb-8">
                {feature.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[var(--cq-badge-blue)] flex items-center justify-center">
                      <Zap className="w-3 h-3 text-[var(--cq-button-primary)]" />
                    </div>
                    <span className="text-[var(--cq-text-secondary)]">{highlight}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="group" asChild>
                <Link href={`/product/${feature.id}`}>
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
              {/** Use contain for tall/narrow assets like the LP Portal image to show the full frame. */} 
              <div
                className={`relative aspect-[4/3] rounded-2xl border border-[var(--cq-stroke-primary)] overflow-hidden shadow-lg shadow-black/10 ${
                  feature.id === "lp-portal" || feature.id === "nda-signing" || index === 0
                    ? "bg-white"
                    : "bg-[var(--cq-surface-secondary)]/40"
                }`}
              >
                <Image
                  src={feature.image}
                  alt={`${feature.title} product screenshot`}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className={
                    feature.id === "lp-portal" || feature.id === "nda-signing" || index === 0
                      ? "object-contain"
                      : "object-cover"
                  }
                  priority={index === 0}
                />
                {index !== 0 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent pointer-events-none" />
                )}
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* AI Capabilities */}
      <Section background="brand">
        <SectionHeader
          badge="AI-Powered"
          badgeIcon={<Brain className="w-3 h-3" />}
          title="Intelligence built into every feature"
          description="Our AI doesn't just automate tasks — it provides insights that help you make better decisions."
          centered
          className="text-white [&_p]:text-white/70"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Search,
              title: "Smart Search",
              description: "Natural language queries across your entire database. Find investors by strategy, geography, or recent activity.",
            },
            {
              icon: BarChart3,
              title: "Predictive Analytics",
              description: "AI-powered scoring predicts which investors are most likely to engage with your specific opportunity.",
            },
            {
              icon: PieChart,
              title: "Portfolio Analysis",
              description: "Understand investor portfolios and identify gaps where your fund could be a perfect fit.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10">
              <div className="inline-flex p-3 rounded-xl bg-white/10 mb-6">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-white/60 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Integrations */}
      <Section>
        <SectionHeader
          badge="Integrations"
          title="Works with your existing tools"
          description="CQ integrates seamlessly with the tools you already use, so you can get started without disrupting your workflow."
          centered
        />

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {integrations.map((integration, i) => (
            <div
              key={i}
              className="aspect-square rounded-2xl border border-[var(--cq-stroke-primary)] bg-background flex flex-col items-center justify-center gap-3 hover:border-[var(--cq-button-primary)]/30 hover:bg-[var(--cq-surface-secondary)] transition-colors"
            >
              <integration.icon className="w-8 h-8 text-[var(--cq-text-territory)]" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{integration.name}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* AI-Powered Due Diligence */}
      <Section background="muted">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Brain className="w-3 h-3 mr-1.5" />
              AI-Powered Due Diligence
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
              Ask AI anything about your documents
            </h2>
            <p className="text-lg text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              Upload your deal documents and let AI instantly answer questions, extract key insights, and accelerate due diligence. No more manual document review.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Ask AI Chatbot",
                "Smart Extraction",
                "Activity Tracking",
                "Secure Sharing",
                "NDA Management",
                "Audit Trails",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[var(--cq-text-secondary)]">
                  <Sparkles className="w-4 h-4 text-[var(--cq-button-primary)]" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-lg shadow-black/10 bg-[var(--cq-surface-secondary)]">
            <Image
              src="/duediligence.png"
              alt="AI-powered due diligence"
              width={600}
              height={450}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>
      </Section>

      {/* CTA */}
      <CTASection
        variant="default"
        title="Ready to transform your fundraising?"
        description="Join hundreds of fund managers who are closing deals faster with CQ."
        primaryText="Get started for free"
        primaryHref="https://app.capq.ai/home/"
        secondaryText="Talk to sales"
        secondaryHref="/contact"
      />

      <Footer />
    </main>
  )
}
