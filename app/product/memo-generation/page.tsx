import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  PenTool,
  Sparkles,
  Target,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Our advanced AI analyzes your deal data and generates comprehensive investment memos tailored to your firm's style and requirements.",
  },
  {
    icon: Clock,
    title: "Save Hours of Work",
    description: "What used to take 4-6 hours now takes minutes. Generate first drafts instantly and focus your time on analysis and refinement.",
  },
  {
    icon: Target,
    title: "Consistent Quality",
    description: "Maintain consistent memo quality across your team with AI that learns your firm's standards and best practices.",
  },
  {
    icon: Layers,
    title: "Multiple Formats",
    description: "Generate memos in various formats - from quick one-pagers to detailed deep-dives, depending on your audience and stage.",
  },
  {
    icon: PenTool,
    title: "Easy Customization",
    description: "Edit and customize generated memos with our intuitive editor. Add your insights, adjust tone, and personalize content.",
  },
  {
    icon: FileText,
    title: "Template Library",
    description: "Access a library of proven memo templates used by top PE and VC firms, or create your own custom templates.",
  },
]

const steps = [
  {
    step: "01",
    title: "Input deal information",
    description: "Enter basic deal details or upload existing documents. Our AI extracts and organizes key information automatically.",
  },
  {
    step: "02",
    title: "Select memo type",
    description: "Choose from screening memo, investment committee memo, or custom format based on your needs.",
  },
  {
    step: "03",
    title: "Generate & refine",
    description: "Review the AI-generated memo, make edits, and export in your preferred format ready for distribution.",
  },
]

const benefits = [
  "Reduce memo preparation time by 80%",
  "Ensure consistent quality across deals",
  "Focus analyst time on value-add analysis",
  "Standardize investment documentation",
  "Accelerate deal review process",
  "Improve LP reporting quality",
]

export default function MemoGenerationPage() {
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
              <FileText className="w-3 h-3 mr-1.5" />
              AI Investment Memo Generation
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Generate professional investment memos in seconds
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              Transform hours of memo writing into minutes. Our AI creates institutional-quality
              investment memos that match your firm&apos;s style and standards.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="h-14 px-10 text-lg bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90">
                Try it free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-10 text-lg">
                See examples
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
              Everything you need to create compelling memos
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              Powerful AI capabilities combined with flexible customization options.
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
              Three simple steps to your memo
            </h2>
            <p className="text-[var(--cq-text-secondary)]">
              From deal data to polished memo in minutes.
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

      {/* Benefits */}
      <section className="py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Target className="w-3 h-3 mr-1.5" />
                Benefits
              </Badge>
              <h2 className="font-serif text-4xl tracking-tight mb-6">
                Why top funds use CQ for memo generation
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
                Join hundreds of investment professionals who have transformed their workflow
                with AI-powered memo generation.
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

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-lg shadow-black/10">
                <Image
                  src="/memo.png"
                  alt="Memo generation"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-end">
                  <div className="w-full p-6 text-white">
                    <p className="font-semibold text-lg">Memo Preview</p>
                    <p className="text-sm text-white/80">AI-crafted investment memos in seconds</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Ready to transform your memo workflow?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Start generating professional investment memos today. Free trial, no credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
              Start free trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
            >
              Schedule a demo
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
