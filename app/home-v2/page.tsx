import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Check,
  Database,
  FileSignature,
  FolderLock,
  LineChart,
  Mail,
  MessageSquare,
  Shield,
  Target,
  Users,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { NavigationV2 } from "@/components/navigation-v2"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { CTASection } from "@/components/cta-section"

// Full-funnel steps - the key differentiator
const fullFunnelSteps = [
  { name: "LP Database", icon: Database, description: "150K+ profiles" },
  { name: "AI Matching", icon: Target, description: "Fit scoring" },
  { name: "Cold Email", icon: Mail, description: "Coming soon" },
  { name: "Data Room", icon: FolderLock, description: "Secure sharing" },
  { name: "AI Q&A", icon: MessageSquare, description: "24/7 answers" },
  { name: "NDA Signing", icon: FileSignature, description: "One-click" },
  { name: "LP Portal", icon: Users, description: "Explore deals" },
  { name: "Commitment", icon: LineChart, description: "Track to close" },
]

// How It Works - streamlined to 3 clear steps
const howItWorksSteps = [
  {
    step: "01",
    title: "Find the right LPs",
    description: "Filter 150K+ LP profiles by check size, sector, stage, and geography. AI ranks matches by fit score.",
    features: ["Verified contact data", "Mandate matching", "Fit scoring"],
    icon: Database,
  },
  {
    step: "02",
    title: "Share and engage",
    description: "Share your data room securely. AI answers LP questions 24/7 from your documents.",
    features: ["Secure data room", "24/7 AI Q&A", "Cold email coming soon"],
    icon: FolderLock,
  },
  {
    step: "03",
    title: "Close with full visibility",
    description: "Automate NDAs. Give LPs a clean portal to explore your deal. Track every commitment from soft-circle to signed.",
    features: ["One-click NDAs", "LP portal", "Pipeline tracking"],
    icon: LineChart,
  },
]

export default function HomeV3Page() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavigationV2 currentPage="home" />

      {/* HERO: Clean, confident, product-forward */}
      <section className="relative">
        <div className="absolute inset-0 grid-pattern opacity-30" />

        <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-8 md:pt-16 md:pb-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div className="space-y-6">
              <Badge
                variant="secondary"
                className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0 font-medium"
              >
                For Capital Raisers
              </Badge>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
                Find investors.
                <br />
                Email them.
                <br />
                <span className="text-[var(--cq-button-primary)]">Close them.</span>
              </h1>

              <p className="text-xl text-[var(--cq-text-secondary)] max-w-xl leading-relaxed">
                The only platform that takes you from LP discovery to signed commitment.
                <span className="text-[var(--cq-text-primary)] font-medium"> Built by fund managers who use it for our own raises.</span>
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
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
                <Link
                  href="/contact-v2"
                  className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] underline underline-offset-4"
                >
                  Or book a demo
                </Link>
              </div>
            </div>

            {/* Right: Product screenshot */}
            <div className="relative">
              <div className="rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)] shadow-2xl shadow-black/10 overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-md bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] text-xs text-[var(--cq-text-territory)]">
                      <Shield className="w-3 h-3" />
                      app.capq.ai
                    </div>
                  </div>
                </div>
                {/* Screenshot */}
                <div className="relative aspect-[4/3] bg-white">
                  <Image
                    src="/my-deal.png"
                    alt="CQ Platform - LP Pipeline Dashboard"
                    fill
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="object-contain object-top"
                    priority
                  />
                </div>
              </div>
              <p className="mt-3 text-sm text-center text-[var(--cq-text-territory)]">
                Your LP pipeline, all in one place
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIATOR: 8-stage funnel - this is the key insight */}
      <Section background="muted" className="py-12 md:py-16">
        <div className="text-center mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl tracking-tight">
            The only platform covering all 8 stages
          </h2>
          <p className="text-[var(--cq-text-secondary)] mt-2">
            Most tools cover 2-3 stages. We cover the full funnel.
          </p>
        </div>

        {/* 8-step funnel visualization */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--cq-button-primary)]/20 via-[var(--cq-button-primary)]/40 to-[var(--cq-button-primary)]/20 -translate-y-1/2" />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {fullFunnelSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 w-12 h-12 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white mb-3">
                  <step.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium mb-0.5">{step.name}</span>
                <span className="text-xs text-[var(--cq-text-territory)]">{step.description}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS: 3 clear steps */}
      <Section>
        <SectionHeader
          badge="How It Works"
          title="From first search to final close"
          centered
        />

        <div className="grid md:grid-cols-3 gap-8">
          {howItWorksSteps.map((item, i) => (
            <div key={i} className="relative p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[var(--cq-text-territory)] uppercase">Step {item.step}</p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-5">{item.description}</p>
              <ul className="space-y-2">
                {item.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-[var(--cq-button-primary)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* SOCIAL PROOF: Real metrics from our own usage */}
      <Section background="muted" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl tracking-tight mb-3">
              We use CQ for our own raises
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Built by an asset manager. Battle-tested on real fundraises.
            </p>
          </div>

          {/* Stats - real metrics */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto">
            {[
              { value: "$200M+", label: "Capital", sublabel: "managed on CQ" },
              { value: "150K+", label: "LP Profiles", sublabel: "in our database" },
              { value: "100s", label: "of LPs", sublabel: "have explored deals" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 sm:p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
                <div className="font-serif text-2xl sm:text-3xl md:text-4xl text-[var(--cq-button-primary)] mb-1">{stat.value}</div>
                <div className="font-medium text-sm mb-0.5">{stat.label}</div>
                <div className="text-xs text-[var(--cq-text-territory)]">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FINAL CTA */}
      <CTASection
        title="Ready to close your fund faster?"
        description="Start free. See LP matches in minutes. No credit card required."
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
