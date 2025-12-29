import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FolderOpen,
  LineChart,
  Search,
  Shield,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const features = [
  {
    icon: FileSearch,
    title: "Automated Document Analysis",
    description: "Our AI reads and extracts key information from financial statements, legal documents, and data room files automatically.",
  },
  {
    icon: Target,
    title: "Risk Identification",
    description: "Automatically flag potential red flags and areas requiring deeper investigation based on pattern recognition.",
  },
  {
    icon: ClipboardCheck,
    title: "Customizable Checklists",
    description: "Create and manage due diligence checklists tailored to your firm's standards and deal requirements.",
  },
  {
    icon: LineChart,
    title: "Financial Analysis",
    description: "Automated financial modeling and analysis with AI-powered insights on trends, anomalies, and projections.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Assign tasks, track progress, and collaborate with your team in real-time on due diligence workstreams.",
  },
  {
    icon: FolderOpen,
    title: "Organized Workspaces",
    description: "Keep all due diligence materials, notes, and findings organized in one centralized, searchable workspace.",
  },
]

const steps = [
  {
    step: "01",
    title: "Upload your documents",
    description: "Import data room contents, financial statements, legal docs, and any relevant materials for the deal.",
  },
  {
    step: "02",
    title: "AI analyzes everything",
    description: "Our AI reads through all documents, extracts key data points, and identifies areas requiring attention.",
  },
  {
    step: "03",
    title: "Review & act on insights",
    description: "Get a comprehensive due diligence report with findings, risks, and recommended next steps.",
  },
]

const capabilities = [
  {
    title: "Financial Due Diligence",
    items: [
      "Revenue and cost analysis",
      "Working capital assessment",
      "Cash flow modeling",
      "Historical trend analysis",
      "Projection validation",
    ],
  },
  {
    title: "Legal Due Diligence",
    items: [
      "Contract review and extraction",
      "Liability identification",
      "Compliance verification",
      "IP assessment",
      "Employment agreement review",
    ],
  },
  {
    title: "Operational Due Diligence",
    items: [
      "Process documentation",
      "Technology stack analysis",
      "Vendor dependency mapping",
      "Scalability assessment",
      "Integration planning",
    ],
  },
]

const benefits = [
  "Reduce due diligence time by 60%",
  "Never miss critical information",
  "Standardize your DD process",
  "Improve deal team productivity",
  "Make better-informed decisions",
  "Accelerate time to close",
]

export default function DueDiligencePage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="product" />

      {/* Hero */}
      <section className="relative py-24">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
              <Search className="w-3 h-3 mr-1.5" />
              AI Due Diligence
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Streamline due diligence with AI-powered insights
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              Let AI handle the heavy lifting. Analyze documents, identify risks, and complete
              due diligence faster without sacrificing thoroughness.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="h-14 px-10 text-lg bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90">
                Start free trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-10 text-lg">
                Watch demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              <Zap className="w-3 h-3 mr-1.5" />
              Features
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">
              AI-powered due diligence tools
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Everything you need to conduct thorough due diligence efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <div className="inline-flex p-3 rounded-xl bg-[var(--cq-badge-blue)] mb-6">
                  <feature.icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">How It Works</Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">
              From documents to insights in three steps
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Upload, analyze, and act — it&apos;s that simple.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((item, i) => (
              <div key={i} className="relative">
                <div className="font-serif text-7xl text-[var(--cq-stroke-primary)] mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">{item.title}</h3>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4">
              <Shield className="w-3 h-3 mr-1.5" />
              Capabilities
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-4">
              Comprehensive due diligence coverage
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Our AI assists across all major due diligence workstreams.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
              >
                <h3 className="text-lg font-semibold mb-6">{cap.title}</h3>
                <ul className="space-y-3">
                  {cap.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] flex-shrink-0" />
                      <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-lg shadow-black/10">
                <Image
                  src="/duediligence.png"
                  alt="Due diligence dashboard"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-end">
                  <div className="w-full p-6 text-white">
                    <p className="font-semibold text-lg">Due Diligence Dashboard</p>
                    <p className="text-sm text-white/80">AI-assisted reviews and checklists</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <Badge variant="secondary" className="mb-4">
                <Sparkles className="w-3 h-3 mr-1.5" />
                Benefits
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">
                Why leading firms choose CQ for due diligence
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                Join investment professionals who have revolutionized their due diligence
                process with AI-powered automation.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] flex-shrink-0" />
                    <span className="text-[var(--cq-text-secondary)]">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Ready to transform your due diligence process?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Start analyzing deals faster and smarter today. Free trial, no credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
            >
              <Link href="https://app.capq.ai/home/">
                Start free trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">Schedule a demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--cq-stroke-primary)] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Image src="/cq-logo.svg" alt="CQ" width={56} height={56} className="mb-4" />
              <p className="text-sm text-[var(--cq-text-territory)] max-w-xs">
                AI-powered fundraising platform for alternative investments.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: [
                  { label: "Memo Generation", href: "/product/memo-generation" },
                  { label: "Due Diligence", href: "/product/due-diligence" },
                  { label: "Pricing", href: "/pricing" },
                ]
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "/company" },
                  { label: "Contact", href: "/contact" },
                ]
              },
              {
                title: "Resources",
                links: [
                  { label: "Insights", href: "/resources/insights" },
                  { label: "Glossary", href: "/resources/glossary" },
                  { label: "Database", href: "/resources/database" },
                  { label: "Handbook", href: "/resources/handbook" },
                ]
              },
            ].map((col, i) => (
              <div key={i}>
                <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--cq-stroke-secondary)]">
            <p className="text-sm text-[var(--cq-text-territory)]">
              © {new Date().getFullYear()} CQ. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
