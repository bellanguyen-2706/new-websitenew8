import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Building2,
  Heart,
  Lightbulb,
  Mail,
  MapPin,
  Shield,
  Target,
  Users,
  Briefcase,
  TrendingUp,
  CheckCircle,
  Quote,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { NavigationV2 } from "@/components/navigation-v2"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { CTASection } from "@/components/cta-section"
import { BulletListLight } from "@/components/lists"
import { TrustedBy } from "@/components/trusted-by"
import { TrustTrio } from "@/components/trust-trio"
import { testimonials, ctaSectionContent } from "@/lib/testimonials"

const values = [
  {
    icon: Shield,
    title: "Trust & Security",
    description: "SOC 2 Type II certified. Bank-level encryption. Your LP data is never shared or used to train AI.",
  },
  {
    icon: Target,
    title: "Built for Fund Managers",
    description: "Every feature designed specifically for emerging managers raising $10-150M funds.",
  },
  {
    icon: Lightbulb,
    title: "AI That Actually Works",
    description: "LP matching, due diligence, and Q&A powered by AI trained on real fundraising workflows.",
  },
  {
    icon: Heart,
    title: "Your Success = Our Success",
    description: "Average response time under 4 hours. Dedicated support from people who understand fundraising.",
  },
]

const stats = [
  { value: "300+", label: "Fund Managers" },
  { value: "150K+", label: "LP Profiles" },
  { value: "$500M+", label: "Capital Raised" },
  { value: "<4 hrs", label: "Support Response" },
]

// Use all 3 shared testimonials for this page
const pageTestimonials = [
  testimonials.sarahChen,
  testimonials.michaelTorres,
  testimonials.jenniferPark,
]

const erikExperience = {
  companyBuilder: {
    title: "Company Builder",
    items: [
      "Kaizen Platform – COO through IPO ($500M+ peak market cap)",
      "Boost Media – VP BD (Acquired by AdLabs)",
      "Triad Retail – Director (Acquired by WPP for $300M+)",
    ],
  },
  investor: {
    title: "Investor & Operator",
    items: [
      "Renn Global – Founder/CEO – $350M+ invested",
      "Led Japanese JV partnership with $15B partner",
      "Former Raymond James & Wells Fargo (Top 10 wealth teams)",
    ],
  },
}

export default function CompanyPageV2() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavigationV2 currentPage="about" />

      {/* Hero - ICP-focused */}
      <PageHero
        badge="Built for Emerging Managers"
        badgeIcon={Building2}
        title="Built by fund managers, for fund managers"
        description="We've raised capital. We know the pain of cold outreach, LP tracking, and data room chaos. CQ is the platform we wish we had."
      >
        <TrustTrio />
      </PageHero>

      {/* Customer Proof - Lead with testimonials */}
      <Section borderBottom className="py-16">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <Quote className="w-3 h-3 mr-1.5" />
            What Fund Managers Say
          </Badge>
          <h2 className="font-serif text-3xl tracking-tight">Trusted by 300+ emerging fund managers</h2>
        </div>

        <TrustedBy showLabel={false} className="mb-12" />

        <div className="grid md:grid-cols-3 gap-8">
          {pageTestimonials.map((testimonial, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
            >
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">{testimonial.title}</p>
                  <p className="text-sm text-[var(--cq-button-primary)]">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed">&quot;{testimonial.quote}&quot;</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats - Customer-focused metrics */}
      <Section background="muted" className="py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-4xl sm:text-5xl tracking-tight mb-2 text-[var(--cq-button-primary)]">{stat.value}</div>
              <div className="text-sm text-[var(--cq-text-territory)] uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* The Problem We Solve */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Target className="w-3 h-3 mr-1.5" />
              Our Mission
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-6">
              Fundraising shouldn&apos;t require a Rolodex
            </h2>
            <div className="space-y-4 text-[var(--cq-text-secondary)] leading-relaxed">
              <p>
                Large funds with established networks close in months. First-time managers spend 18+ months
                cold-emailing LPs who will never respond.
              </p>
              <p>
                <strong className="text-[var(--cq-text-primary)]">We built CQ to level the playing field.</strong> Our
                150K+ LP database, AI matching, and integrated workflow tools give emerging managers the same
                advantages that mega-funds take for granted.
              </p>
              <p>
                The result? Our customers find qualified LPs in days, not months. They close funds faster
                and spend their time on what matters: building great portfolios.
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden border border-[var(--cq-stroke-primary)] shadow-lg">
            <Image
              src="/firms.png"
              alt="CQ LP Database interface"
              width={600}
              height={450}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      {/* Founder Section - Streamlined */}
      <Section background="brand">
        <div className="grid lg:grid-cols-[350px_1fr] gap-12 items-start">
          {/* Photo */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a3a5c] to-[#0d1f33]">
              <Image
                src="/Erik-Ford.png"
                alt="Erik Ford - Founder & CEO"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Bio Content - Condensed */}
          <div>
            <Badge variant="secondary" className="mb-4 bg-white/10 text-white border-0">
              <Users className="w-3 h-3 mr-1.5" />
              Our Founder
            </Badge>
            <h2 className="font-serif text-4xl sm:text-5xl mb-2">Erik Ford</h2>
            <p className="text-lg text-white/60 mb-6">Founder & CEO</p>

            <div className="text-white/80 leading-relaxed mb-8">
              <p className="mb-4">
                Erik has been on both sides of the table—as a fund manager who raised $350M+ and as an
                operator who built three companies to successful exits totaling $800M+.
              </p>
              <p>
                He built CQ because he watched first-time managers struggle with the same LP outreach
                and data room challenges that shouldn&apos;t be barriers to raising capital.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Company Builder */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Briefcase className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold">{erikExperience.companyBuilder.title}</h3>
                </div>
                <BulletListLight items={erikExperience.companyBuilder.items} />
              </div>

              {/* Investor */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  <h3 className="font-semibold">{erikExperience.investor.title}</h3>
                </div>
                <BulletListLight items={erikExperience.investor.items} />
              </div>
            </div>

            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
              <a href="https://linkedin.com/in/erikford" target="_blank" rel="noopener noreferrer">
                Connect on LinkedIn
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </Section>

      {/* Values - Reordered by ICP priority */}
      <Section background="muted">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Heart className="w-3 h-3 mr-1.5" />
            What We Stand For
          </Badge>
          <h2 className="font-serif text-4xl tracking-tight mb-4">Our commitments to you</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
            >
              <div className="inline-flex p-3 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
                <value.icon className="w-6 h-6 text-[var(--cq-button-primary)]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Security Callout */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex p-4 rounded-2xl bg-[var(--cq-badge-blue)] mb-6">
            <Shield className="w-8 h-8 text-[var(--cq-button-primary)]" />
          </div>
          <h2 className="font-serif text-3xl tracking-tight mb-4">Enterprise-grade security</h2>
          <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
            Fund managers trust us with their most sensitive data. We take that responsibility seriously.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[var(--cq-button-primary)]" />
              SOC 2 Type II Certified
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[var(--cq-button-primary)]" />
              AES-256 Encryption
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[var(--cq-button-primary)]" />
              Annual Penetration Testing
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[var(--cq-button-primary)]" />
              Data Never Used for AI Training
            </div>
          </div>
        </div>
      </Section>

      {/* Contact Info - Minimal */}
      <Section background="muted">
        <div className="max-w-xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4">
            <MapPin className="w-3 h-3 mr-1.5" />
            Get in Touch
          </Badge>
          <h2 className="font-serif text-3xl tracking-tight mb-4">Let&apos;s talk</h2>
          <p className="text-[var(--cq-text-secondary)] mb-6">
            Remote-first team, headquartered in Florida. We respond within 4 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:hello@capq.ai"
              className="flex items-center gap-2 text-[var(--cq-button-primary)] hover:underline"
            >
              <Mail className="w-4 h-4" />
              hello@capq.ai
            </a>
            <span className="text-[var(--cq-text-territory)] hidden sm:block">•</span>
            <span className="text-[var(--cq-text-secondary)]">Boca Raton, FL</span>
          </div>
        </div>
      </Section>

      {/* CTA */}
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
