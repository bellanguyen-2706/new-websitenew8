import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BookOpen,
  Clock,
  Database,
  FileSignature,
  FileText,
  FolderLock,
  LineChart,
  Mail,
  MessageSquare,
  Quote,
  Shield,
  Sparkles,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Section, SectionHeader } from "@/components/section"
import { FeatureCard } from "@/components/feature-card"

const testimonials = [
  {
    quote: "We stopped rebuilding target lists every quarter. The LP Database keeps fit notes and segmentation clean, so outreach stays focused.",
    author: "Jenna Wells",
    role: "Partner",
    company: "Northwind Capital",
    avatarInitial: "J",
  },
  {
    quote: "AI Matching gave us a ranked list with clear rationale, and outreach became a repeatable motion. We closed our fund 3 months ahead of schedule.",
    author: "Michael Chen",
    role: "Managing Partner",
    company: "Summit Growth Equity",
    avatarInitial: "M",
  },
  {
    quote: "The data room changed how we run diligence. LPs get answers instantly, and we finally have visibility into what they actually reviewed.",
    author: "Sarah Thompson",
    role: "Head of Investor Relations",
    company: "Horizon Ventures",
    avatarInitial: "S",
  },
]

const latestInsights = [
  {
    category: "Technology",
    title: "2025 Guide: How to Choose the Best Fund Management Software",
    description: "A comprehensive guide to selecting the right fund management software for your investment firm's specific needs.",
    readTime: "12 min read",
    href: "/resources/insights/fund-management-software-guide",
    image: "/blog1.jpg",
  },
  {
    category: "Industry Trends",
    title: "Top-Rated Investment Software in 2025",
    description: "An analysis of the leading investment management platforms and what makes them stand out.",
    readTime: "10 min read",
    href: "/resources/insights",
    image: "/blog2.png",
  },
  {
    category: "Private Equity",
    title: "Private Equity Fund Management Software in 2025",
    description: "Exploring specialized software solutions designed for PE firms to streamline operations.",
    readTime: "15 min read",
    href: "/resources/insights",
    image: "/blog3.png",
  },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="home" />

      {/* Hero Section */}
      <section className="relative">
        {/* Background grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-40" />

        {/* Gradient orb */}
        <div className="absolute top-20 right-1/4 w-[600px] h-[600px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.07]" />

        <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-4xl space-y-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 animate-fade-up">
              <Badge
                variant="secondary"
                className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0 font-medium"
              >
                <Sparkles className="w-3 h-3 mr-1.5" />
                AI-Powered Platform
              </Badge>
              <span className="text-[var(--cq-text-territory)] text-sm">
                Free to start
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.1] animate-fade-up delay-100">
              Close deals{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[var(--cq-button-primary)]">10x faster</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-[var(--cq-badge-blue)] -z-0" />
              </span>
              <br />
              with AI-driven fundraising
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-[var(--cq-text-secondary)] max-w-2xl leading-relaxed animate-fade-up delay-200">
              Access 150,000+ curated investor profiles, generate investment memos instantly,
              and streamline your entire deal workflow — all in one platform built for alternative investments.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-4 animate-fade-up delay-300">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 text-base font-medium bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
              >
                <Link href="https://app.capq.ai/home/">
                  Start for free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 px-8 text-base font-medium border-[var(--cq-stroke-primary)]"
              >
                <Link href="/contact">Book a demo</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 pt-6 text-sm text-[var(--cq-text-territory)] animate-fade-up delay-400">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>150K+ Investors</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                <span>AI-Powered Matching</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Section background="brand" className="py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: "150K+", label: "Investor Profiles", icon: Database },
            { value: "10x", label: "Faster Deal Closing", icon: Zap },
            { value: "$50B+", label: "Capital Raised", icon: LineChart },
            { value: "500+", label: "Fund Managers", icon: Users },
          ].map((stat, i) => (
            <div key={i} className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-center">
              <div className="inline-flex p-2.5 rounded-xl bg-white/10 mb-4">
                <stat.icon className="w-5 h-5 text-white/80" />
              </div>
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl mb-1">{stat.value}</div>
              <div className="text-white/50 text-xs uppercase tracking-[0.15em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Product Showcase Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--cq-surface-secondary)]/50 via-transparent to-[var(--cq-surface-secondary)]/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[var(--cq-button-primary)] rounded-full blur-[200px] opacity-[0.03]" />

        <div className="relative mx-auto max-w-6xl px-6">
          {/* Section header */}
          <div className="text-center mb-12 md:mb-16">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--cq-text-territory)] mb-3 uppercase">
              The Platform
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight mb-4">
              Your complete fundraising command center
            </h2>
            <p className="text-lg text-[var(--cq-text-secondary)] max-w-2xl mx-auto">
              Manage deals, track investor engagement, and close faster — all from one unified dashboard designed for fund managers.
            </p>
          </div>

          {/* Product image with browser frame */}
          <div className="relative group">
            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--cq-button-primary)]/10 via-[var(--cq-badge-blue)]/20 to-[var(--cq-button-primary)]/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Browser chrome */}
            <div className="relative rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-primary)] shadow-2xl shadow-black/10 overflow-hidden">
              {/* Browser header */}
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
                <div className="w-[52px]" /> {/* Spacer for symmetry */}
              </div>

              {/* Screenshot */}
              <div className="relative aspect-[16/10] bg-white">
                <Image
                  src="/my-deal.png"
                  alt="CQ Platform - Deal Management Dashboard"
                  fill
                  sizes="(min-width: 1024px) 1152px, 100vw"
                  className="object-contain object-top"
                  priority
                />
              </div>
            </div>

            {/* Floating feature badges */}
            <div className="hidden lg:flex absolute -left-4 top-1/4 flex-col gap-3 animate-fade-up">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-[var(--cq-stroke-primary)] shadow-lg text-sm">
                <Zap className="w-4 h-4 text-[var(--cq-button-primary)]" />
                <span>Real-time updates</span>
              </div>
            </div>

            <div className="hidden lg:flex absolute -right-4 top-1/3 flex-col gap-3 animate-fade-up delay-200">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-[var(--cq-stroke-primary)] shadow-lg text-sm">
                <Target className="w-4 h-4 text-[var(--cq-button-primary)]" />
                <span>Smart matching</span>
              </div>
            </div>

            <div className="hidden lg:flex absolute -right-4 bottom-1/4 flex-col gap-3 animate-fade-up delay-300">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-[var(--cq-stroke-primary)] shadow-lg text-sm">
                <LineChart className="w-4 h-4 text-[var(--cq-button-primary)]" />
                <span>Pipeline analytics</span>
              </div>
            </div>
          </div>

          {/* CTA below image */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Button
              asChild
              size="lg"
              className="h-12 px-8 bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
            >
              <Link href="https://app.capq.ai/home/">
                Try it free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8" asChild>
              <Link href="/product">See all features</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Section>
        <SectionHeader
          badge="Platform Features"
          title="Everything you need to raise capital"
          description="Purpose-built tools for fund managers, asset managers, and placement agents working across private equity, hedge funds, and real estate."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Database,
              title: "LP Database",
              description: "Access 150K+ investor profiles with AI-enriched mandates, preferences, and contact-ready data.",
              href: "/product/lp-database",
              highlight: true,
            },
            {
              icon: Target,
              title: "AI Matching",
              description: "Score and rank investor fit automatically by strategy, ticket size, geography, and sector.",
              href: "/product/ai-matching",
            },
            {
              icon: Mail,
              title: "Cold Email",
              description: "Launch personalized outreach sequences with AI-written copy tuned to each LP's mandate.",
              href: "/product/cold-email",
            },
            {
              icon: FolderLock,
              title: "Data Room",
              description: "Secure, branded rooms with granular permissions, watermarks, and full audit trails.",
              href: "/product/data-room",
            },
            {
              icon: MessageSquare,
              title: "AI Q&A",
              description: "Handle investor questions instantly with AI answers grounded in your data room documents.",
              href: "/product/ai-qa",
            },
            {
              icon: FileSignature,
              title: "NDA Signing",
              description: "Automate NDA collection and gate sensitive materials until signatures are in.",
              href: "/product/nda-signing",
            },
            {
              icon: Users,
              title: "LP Portal",
              description: "Deliver a polished, branded portal with organized updates and self-serve LP access.",
              href: "/product/lp-portal",
            },
            {
              icon: LineChart,
              title: "Commitment Tracking",
              description: "Track soft-circle to hard commits with clear status, conditions, and team visibility.",
              href: "/product/commitment-tracking",
            },
          ].map((feature, i) => (
            <Link
              key={i}
              href={feature.href}
              className={`group relative p-6 rounded-2xl border bg-background transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                feature.highlight
                  ? "border-[var(--cq-button-primary)]/30 shadow-lg shadow-[var(--cq-button-primary)]/5"
                  : "border-[var(--cq-stroke-primary)] hover:border-[var(--cq-button-primary)]/30 hover:shadow-[var(--cq-button-primary)]/5"
              }`}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--cq-badge-blue)]/0 to-[var(--cq-button-primary)]/0 group-hover:from-[var(--cq-badge-blue)]/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />

              <div className="relative">
                <div className={`inline-flex p-3 rounded-xl mb-4 border transition-all duration-300 ${
                  feature.highlight
                    ? "bg-[var(--cq-button-primary)] text-white border-[var(--cq-button-primary)]"
                    : "bg-[var(--cq-surface-secondary)] border-[var(--cq-stroke-primary)] group-hover:bg-[var(--cq-button-primary)] group-hover:text-white group-hover:border-[var(--cq-button-primary)]"
                }`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2 tracking-tight group-hover:text-[var(--cq-button-primary)] transition-colors">{feature.title}</h3>
                <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed mb-4">{feature.description}</p>
                <span className="inline-flex items-center text-sm font-medium text-[var(--cq-button-primary)] opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Learn more
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>

              {feature.highlight && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0 text-[10px] font-semibold tracking-wide">
                    POPULAR
                  </Badge>
                </div>
              )}
            </Link>
          ))}
        </div>
      </Section>

      {/* How it Works Section */}
      <Section background="muted">
        <SectionHeader
          badge="How It Works"
          title="From signup to funded in 3 steps"
          description="Get started in minutes. No credit card required."
          centered
        />

        {/* Timeline-style layout */}
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden md:block absolute top-[72px] left-[calc(16.67%-12px)] right-[calc(16.67%-12px)] h-[2px] bg-gradient-to-r from-[var(--cq-button-primary)]/20 via-[var(--cq-button-primary)]/40 to-[var(--cq-button-primary)]/20" />

          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            {[
              {
                step: "01",
                title: "Find Investors",
                description: "Access 150K+ LP profiles with AI-enriched mandates. Score and rank investor fit by strategy, geography, and sector.",
                features: ["LP Database", "AI Matching"],
                icon: Database,
              },
              {
                step: "02",
                title: "Reach & Engage",
                description: "Launch personalized outreach, share materials securely, and handle investor questions 24/7 with AI-powered tools.",
                features: ["Cold Email", "Data Room", "AI Q&A"],
                icon: Mail,
              },
              {
                step: "03",
                title: "Close Deals",
                description: "Automate NDAs, deliver a branded LP portal, and track commitments from soft-circle to final close.",
                features: ["NDA Signing", "LP Portal", "Commitment Tracking"],
                icon: LineChart,
              },
            ].map((item, i) => (
              <div key={i} className="group relative">
                {/* Card */}
                <div className="relative p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl hover:shadow-[var(--cq-button-primary)]/5 transition-all duration-300">
                  {/* Step indicator with icon */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      {/* Outer ring */}
                      <div className="w-14 h-14 rounded-full border-2 border-[var(--cq-button-black)]/20 flex items-center justify-center bg-background group-hover:border-[var(--cq-button-black)]/40 transition-colors">
                        {/* Inner circle with icon */}
                        <div className="w-10 h-10 rounded-full bg-[var(--cq-button-black)] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                          <item.icon className="w-5 h-5" />
                        </div>
                      </div>
                      {/* Step number badge */}
                      <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--cq-background-brand)] text-white text-[10px] font-bold flex items-center justify-center">
                        {item.step.replace("0", "")}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.15em] text-[var(--cq-text-territory)] uppercase mb-0.5">Step {item.step}</p>
                      <h3 className="text-xl font-semibold tracking-tight group-hover:text-[var(--cq-button-primary)] transition-colors">{item.title}</h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-5">{item.description}</p>

                  {/* Feature tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.features.map((feature, j) => (
                      <span
                        key={j}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] text-[var(--cq-text-primary)] group-hover:bg-[var(--cq-badge-blue)] group-hover:border-[var(--cq-button-primary)]/20 group-hover:text-[var(--cq-button-primary)] transition-colors"
                      >
                        <Zap className="w-3 h-3" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow connector - mobile only */}
                {i < 2 && (
                  <div className="flex md:hidden justify-center py-4">
                    <ArrowRight className="w-5 h-5 text-[var(--cq-button-primary)]/40 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA below steps */}
        <div className="flex justify-center mt-12">
          <Button
            asChild
            size="lg"
            className="h-12 px-8 bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
          >
            <Link href="https://app.capq.ai/home/">
              Start your free trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Trusted By Section */}
      <Section background="brand">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/60 mb-3 uppercase">
            Trusted By
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-tight text-white">
            Trusted by leading financial institutions
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: "Goldman Sachs", logo: "/goldman.svg" },
            { name: "Merrill Lynch", logo: "/merrill.svg" },
            { name: "Morgan Stanley", logo: "/morgan.svg" },
            { name: "Raymond James", logo: "/raymond-james-homepage.svg" },
          ].map((company, i) => (
            <div
              key={i}
              className="group relative flex items-center justify-center p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <Image
                src={company.logo}
                alt={company.name}
                width={160}
                height={48}
                className="h-7 md:h-9 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section background="muted">
        <SectionHeader
          badge="Testimonials"
          title="Hear from fund managers like you"
          description="See how leading investment professionals use CQ to streamline fundraising and close deals faster."
          centered
        />

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="group relative p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl hover:shadow-[var(--cq-button-primary)]/5 transition-all duration-300"
            >
              {/* Decorative gradient on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--cq-badge-blue)]/0 to-[var(--cq-button-primary)]/0 group-hover:from-[var(--cq-badge-blue)]/5 group-hover:to-[var(--cq-button-primary)]/5 transition-all duration-300 pointer-events-none" />

              {/* Quote icon - decorative */}
              <div className="absolute top-6 right-6">
                <div className="w-10 h-10 rounded-full bg-[var(--cq-badge-blue)] flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all">
                  <Quote className="w-4 h-4 text-[var(--cq-button-primary)]" />
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="relative text-[var(--cq-text-primary)] leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-[var(--cq-stroke-primary)]">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--cq-button-primary)] to-[var(--cq-background-brand)] flex items-center justify-center text-white font-semibold text-sm">
                    {testimonial.avatarInitial}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-green-500 border-2 border-background" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--cq-text-primary)]">{testimonial.author}</p>
                  <p className="text-sm text-[var(--cq-text-territory)]">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* AI Data Room Section */}
      <Section background="brand" className="relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-white/10 text-white border-0">AI-Powered Data Room</Badge>
            <h2 className="font-serif text-4xl sm:text-5xl mb-6">
              Ask AI anything about your documents
            </h2>
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Upload your deal documents and let AI instantly answer questions, extract key insights,
              and accelerate due diligence. No more manual document review.
            </p>
            <Button asChild size="lg" variant="secondary" className="h-12 px-8 bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
              <Link href="/product">
                Explore data rooms
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "Ask AI Chatbot", desc: "Get instant answers from your documents" },
              { title: "Smart Extraction", desc: "Auto-extract key terms and metrics" },
              { title: "Activity Tracking", desc: "See who viewed what and when" },
              { title: "Secure Sharing", desc: "Granular permissions & NDA tracking" },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Latest Insights Section */}
      <Section background="muted">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--cq-text-territory)] mb-3 uppercase">
              Latest Insights
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
              Resources to help you raise
            </h2>
          </div>
          <Link
            href="/resources/insights"
            className="group flex items-center gap-2 text-sm font-medium text-[var(--cq-button-primary)] hover:underline underline-offset-4"
          >
            View all insights
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {latestInsights.map((article, i) => (
            <Link
              key={i}
              href={article.href}
              className="group relative rounded-2xl border border-[var(--cq-stroke-primary)] bg-background overflow-hidden hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                <Badge
                  variant="secondary"
                  className="absolute top-4 left-4 text-xs bg-white/90 text-[var(--cq-text-primary)] border-0 backdrop-blur-sm"
                >
                  {article.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 leading-snug group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed line-clamp-2">
                  {article.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-[var(--cq-text-territory)]">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1 text-sm font-medium text-[var(--cq-button-primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                    Read more
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--cq-badge-blue)]/5 to-transparent" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[var(--cq-button-primary)] rounded-full blur-[250px] opacity-[0.07]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20 text-sm text-[var(--cq-button-primary)] font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Free to get started
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
            Ready to transform your fundraising?
          </h2>
          <p className="text-xl text-[var(--cq-text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 500+ fund managers who are closing deals faster with CQ.
            Start free today — no credit card required.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Button
              asChild
              size="lg"
              className="h-14 px-10 text-lg font-medium bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90 shadow-lg shadow-[var(--cq-button-primary)]/20"
            >
              <Link href="https://app.capq.ai/home/">
                Get started for free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg font-medium border-[var(--cq-stroke-primary)] hover:bg-[var(--cq-surface-secondary)]"
            >
              <Link href="/contact">Talk to sales</Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>SOC 2 Compliant</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-[var(--cq-stroke-primary)]" />
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Setup in minutes</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-[var(--cq-stroke-primary)]" />
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
