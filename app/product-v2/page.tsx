import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BarChart3,
  Brain,
  Database,
  FileText,
  FolderLock,
  LineChart,
  Mail,
  MessageSquare,
  Play,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { NavigationV2 } from "@/components/navigation-v2"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { CTASection } from "@/components/cta-section"
import { TrustedBy } from "@/components/trusted-by"
import { TrustTrio } from "@/components/trust-trio"
import { testimonials, ctaSectionContent } from "@/lib/testimonials"

// Group features into 3 workflows (not 8 flat features)
const workflows = [
  {
    id: "find-lps",
    badge: "Discovery",
    title: "Find the right LPs",
    description:
      "Stop cold-emailing into the void. Search 150K+ verified LP profiles, get AI-scored matches, and reach out with personalized sequences.",
    features: [
      {
        icon: Database,
        title: "LP Database",
        description: "150K+ institutional LPs and family offices with verified contact data, mandates, and investment history.",
      },
      {
        icon: Target,
        title: "AI Matching",
        description: "Get ranked lists of LPs who actually invest in funds like yours—by stage, check size, sector, and geography.",
      },
      {
        icon: Mail,
        title: "Cold Email",
        description: "Launch personalized outreach sequences with AI-written copy tuned to each LP's mandate.",
      },
    ],
    image: "/firms.png",
    stats: [
      { value: "150K+", label: "LP profiles" },
      { value: "85%", label: "match accuracy" },
      { value: "3x", label: "faster than manual" },
    ],
  },
  {
    id: "manage-deals",
    badge: "Execution",
    title: "Manage your process",
    description:
      "Replace scattered spreadsheets with one platform. Track every LP from first touch to commitment, with full team visibility.",
    features: [
      {
        icon: LineChart,
        title: "Pipeline Tracking",
        description: "See every deal from soft circle to hard commit. Clear status, tasks, and notes in one view.",
      },
      {
        icon: FolderLock,
        title: "Data Room",
        description: "Secure, branded rooms with granular permissions, watermarks, and audit trails.",
      },
      {
        icon: Users,
        title: "LP Portal",
        description: "Give LPs a polished, self-serve experience with your branding, updates, and documents.",
      },
    ],
    image: "/deal-management.png",
    stats: [
      { value: "100%", label: "visibility" },
      { value: "40%", label: "less admin time" },
      { value: "0", label: "lost follow-ups" },
    ],
  },
  {
    id: "close-faster",
    badge: "Closing",
    title: "Close faster with AI",
    description:
      "Let AI handle LP questions 24/7, automate NDA collection, and surface insights that help you close. Focus on building relationships.",
    features: [
      {
        icon: MessageSquare,
        title: "AI Q&A",
        description: "LPs get instant, accurate answers from your fund docs. You review before sending.",
      },
      {
        icon: FileText,
        title: "NDA Signing",
        description: "Gate sensitive materials automatically. No more manual chasing before sharing docs.",
      },
      {
        icon: Brain,
        title: "Due Diligence AI",
        description: "Extract insights from documents, answer complex questions, and accelerate LP reviews.",
      },
    ],
    image: "/ask-ai.png",
    stats: [
      { value: "24/7", label: "LP support" },
      { value: "10hrs", label: "saved weekly" },
      { value: "2x", label: "faster closes" },
    ],
  },
]

// Use shared testimonial for this page
const testimonial = testimonials.sarahChen

export default function ProductPageV2() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavigationV2 currentPage="product" />

      {/* Hero - ICP-focused with product screenshot */}
      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
                <Sparkles className="w-3 h-3 mr-1.5" />
                For Fund I-III Managers
              </Badge>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-6">
                Find LPs. Close faster. Raise your next fund.
              </h1>
              <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                The fundraising platform built specifically for emerging fund managers. Stop juggling spreadsheets—find qualified LPs, manage your process, and close with AI-powered tools.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-8 bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90"
                >
                  <Link href="https://app.capq.ai/home/">
                    Start free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8" asChild>
                  <Link href="#demo-video">
                    <Play className="mr-2 h-4 w-4" />
                    Watch 2-min demo
                  </Link>
                </Button>
              </div>

              {/* Trust signals */}
              <TrustTrio />
            </div>

            {/* Hero Screenshot */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-2xl shadow-black/20">
                <Image
                  src="/firms.png"
                  alt="CQ LP Database - Search 150K+ investors"
                  width={700}
                  height={500}
                  className="w-full h-auto"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-background border border-[var(--cq-stroke-primary)] rounded-xl px-4 py-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--cq-badge-blue)] flex items-center justify-center">
                    <Database className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  </div>
                  <div>
                    <p className="font-semibold">150K+ LPs</p>
                    <p className="text-xs text-[var(--cq-text-secondary)]">Verified contacts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <Section className="py-12 border-y border-[var(--cq-stroke-primary)]">
        <TrustedBy />
      </Section>

      {/* Workflow Sections - 3 grouped workflows instead of 8 flat features */}
      {workflows.map((workflow, index) => (
        <Section
          key={workflow.id}
          id={workflow.id}
          background={index % 2 === 1 ? "muted" : "default"}
        >
          <div className="mb-12">
            <Badge variant="secondary" className="mb-4">
              {workflow.badge}
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-4">
              {workflow.title}
            </h2>
            <p className="text-xl text-[var(--cq-text-secondary)] max-w-3xl">
              {workflow.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Features */}
            <div className="space-y-6">
              {workflow.features.map((feature, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 transition-colors"
                >
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--cq-badge-blue)] flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                      <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Stats */}
              <div className="flex gap-8 pt-4">
                {workflow.stats.map((stat, i) => (
                  <div key={i}>
                    <div className="font-serif text-2xl text-[var(--cq-button-primary)]">
                      {stat.value}
                    </div>
                    <div className="text-sm text-[var(--cq-text-secondary)]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Screenshot */}
            <div className="relative rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-lg">
              <Image
                src={workflow.image}
                alt={workflow.title}
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </Section>
      ))}

      {/* Demo Video Section */}
      <Section id="demo-video" background="brand">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-white/10 text-white border-0">
            <Play className="w-3 h-3 mr-1.5" />
            See It In Action
          </Badge>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Watch how CQ works
          </h2>
          <p className="text-xl text-white/70 mb-8">
            See how fund managers use CQ to find LPs, manage their process, and close faster.
          </p>

          {/* Video placeholder - replace with actual embed */}
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 bg-black/40">
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                size="lg"
                className="h-16 w-16 rounded-full bg-white text-[var(--cq-button-primary)] hover:bg-white/90"
              >
                <Play className="w-8 h-8 ml-1" />
              </Button>
            </div>
            <Image
              src="/firms.png"
              alt="CQ Demo Video"
              fill
              className="object-cover opacity-50"
            />
          </div>
        </div>
      </Section>

      {/* Testimonial */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white font-semibold text-xl">
              {testimonial.avatar}
            </div>
          </div>
          <blockquote className="font-serif text-2xl sm:text-3xl tracking-tight mb-6 leading-relaxed">
            &quot;{testimonial.quote}&quot;
          </blockquote>
          <div>
            <p className="font-medium">{testimonial.author}</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">{testimonial.title}, {testimonial.company}</p>
          </div>
        </div>
      </Section>

      {/* AI Capabilities - Condensed */}
      <Section background="muted">
        <SectionHeader
          badge="AI-Powered"
          badgeIcon={<Brain className="w-3 h-3" />}
          title="AI that actually saves you time"
          description="Not just buzzwords. Real AI features that help you find LPs, answer questions, and close faster."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              icon: Search,
              title: "Natural Language Search",
              description: "Ask: 'Show me healthcare LPs who invest $5-10M in Fund I managers' and get instant results.",
            },
            {
              icon: BarChart3,
              title: "Fit Scoring",
              description: "Every LP gets a match score based on strategy, geography, check size, and recent activity.",
            },
            {
              icon: MessageSquare,
              title: "24/7 LP Support",
              description: "AI answers LP questions from your docs instantly. You review before sending.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background text-center">
              <div className="inline-flex p-3 rounded-xl bg-[var(--cq-badge-blue)] mb-4">
                <item.icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How It Works - Simple 3-step */}
      <Section>
        <SectionHeader
          title="Get started in 3 steps"
          description="From signup to first LP outreach in under an hour."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              step: "1",
              title: "Tell us about your fund",
              description: "Enter your strategy, target size, and geography. Takes 5 minutes.",
            },
            {
              step: "2",
              title: "Get matched LPs",
              description: "AI finds LPs who invest in funds like yours, ranked by fit.",
            },
            {
              step: "3",
              title: "Launch outreach",
              description: "Start personalized email sequences and track engagement.",
            },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center font-serif text-xl mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--cq-text-secondary)]">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA - Single primary action */}
      <CTASection
        variant="brand"
        title={ctaSectionContent.title}
        description={ctaSectionContent.description}
        primaryText={ctaSectionContent.primaryText}
        primaryHref={ctaSectionContent.primaryHref}
        secondaryText={ctaSectionContent.secondaryText}
        secondaryHref={ctaSectionContent.secondaryHref}
      />

      <Footer />
    </main>
  )
}
