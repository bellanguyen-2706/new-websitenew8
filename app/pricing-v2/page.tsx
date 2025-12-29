import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, HelpCircle, Sparkles, Star } from "lucide-react"
import Link from "next/link"
import { NavigationV2 } from "@/components/navigation-v2"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section, SectionHeader } from "@/components/section"
import { CTASection } from "@/components/cta-section"
import { CheckList } from "@/components/lists"
import { TrustedBy } from "@/components/trusted-by"
import { TrustTrio } from "@/components/trust-trio"
import { testimonials, ctaSectionContent } from "@/lib/testimonials"

const plans = [
  {
    name: "Free",
    description: "Perfect for exploring CQ with your first deal",
    price: "$0",
    period: "/month",
    highlight: false,
    features: [
      "1 active deal at a time",
      "10 total deals stored",
      "100MB data room (10 documents)",
      "25 LP email reveals",
      "Basic investor database access",
      "2 team members per deal",
      "AI-assisted deal creation",
    ],
    cta: "Start free",
    ctaVariant: "default" as const,
    ctaLink: "https://app.capq.ai/home/",
    microcopy: "No credit card required",
  },
  {
    name: "Full",
    description: "For fund managers actively raising Fund I-III",
    price: "From $500",
    period: "/month",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited active deals",
      "1GB data room (1,000 documents)",
      "Unlimited LP email reveals",
      "Full investor database (150K+ profiles)",
      "AI matching & fit scoring",
      "Unlimited team members",
      "NDA management (200 signatures/mo)",
      "AI due diligence assistant",
      "LP request center",
      "Priority support",
    ],
    cta: "Get started",
    ctaVariant: "default" as const,
    ctaLink: "/contact",
    microcopy: "14-day full access trial",
  },
]

const faqs = [
  {
    question: "What's included in the free plan?",
    answer: "The Free plan gives you full access to core features for one active deal at a time. It's designed to let you experience CQ before committing. You can create deals, access our investor database, and use the data room.",
  },
  {
    question: "How does pricing work for the Full plan?",
    answer: "Full plan pricing starts at $500/month and scales based on your fund size and team. Most Fund I-II managers ($10-75M) pay $500-800/month. Larger funds or those needing additional features may pay more. Contact us for an exact quote.",
  },
  {
    question: "Can I upgrade from Free to Full at any time?",
    answer: "Yes! You can upgrade instantly from your dashboard. Your data and deals transfer seamlessly. We'll even give you a 14-day full access trial on your first upgrade.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use bank-level encryption (AES-256), are SOC 2 Type II certified, and your data is never used to train AI models. We undergo annual penetration testing and maintain strict access controls.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept wire transfers (preferred for funds), all major credit cards, and ACH. Annual billing is available with a 15% discount.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes. No long-term contracts required. You can export all your data at any time. After cancellation, we retain your data for 30 days before permanent deletion.",
  },
]

const comparisonCategories = [
  {
    name: "Deal Syndication",
    features: [
      { name: "Active deals", free: "1", full: "Unlimited" },
      { name: "Total deals", free: "10", full: "Unlimited" },
      { name: "AI-assisted deal creation", free: true, full: true },
      { name: "Deal analytics", free: "Basic", full: "Advanced" },
    ],
  },
  {
    name: "Data Room",
    features: [
      { name: "Storage capacity", free: "100MB", full: "1GB" },
      { name: "Documents", free: "10", full: "1,000" },
      { name: "Watermarks & audit trails", free: true, full: true },
    ],
  },
  {
    name: "Investor Database",
    features: [
      { name: "LP profiles access", free: "Limited", full: "150K+ full access" },
      { name: "Email reveals", free: "25/month", full: "Unlimited" },
      { name: "AI matching & fit scoring", free: false, full: true },
      { name: "Advanced search & filters", free: "Basic", full: "Full" },
    ],
  },
  {
    name: "Team & Collaboration",
    features: [
      { name: "Team members", free: "2 per deal", full: "Unlimited" },
      { name: "LP request management", free: false, full: true },
      { name: "Activity feed", free: true, full: true },
    ],
  },
  {
    name: "AI & Automation",
    features: [
      { name: "AI due diligence assistant", free: false, full: true },
      { name: "NDA management", free: false, full: "200 signatures/mo" },
      { name: "Cold email sequences", free: false, full: true },
    ],
  },
]

// Use shared testimonials for this page (Michael + Jennifer)
const pageTestimonials = [testimonials.michaelTorres, testimonials.jenniferPark]

export default function PricingPageV2() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavigationV2 currentPage="pricing" />

      {/* Hero - ICP-specific, outcome-focused */}
      <PageHero
        badge="Pricing for Emerging Funds"
        badgeIcon={Sparkles}
        title="Find LPs and close your fund faster"
        description="Pricing built for emerging fund managers. Start free, upgrade when you're ready to scale your fundraise."
      >
        <TrustTrio />
      </PageHero>

      {/* Pricing Plans - Clear hierarchy */}
      <Section>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl border p-6 md:p-8 ${
                plan.highlight
                  ? "border-[var(--cq-button-primary)] ring-1 ring-[var(--cq-button-primary)]/20"
                  : "border-[var(--cq-stroke-primary)] bg-background"
              }`}
            >
              {plan.badge && (
                <Badge
                  className="absolute -top-3 left-6 bg-[var(--cq-button-primary)] text-white border-0"
                >
                  <Star className="w-3 h-3 mr-1" />
                  {plan.badge}
                </Badge>
              )}

              <div className="mb-2 mt-2">
                <span className="text-lg font-medium text-[var(--cq-text-secondary)]">{plan.name}</span>
              </div>

              <div className="mb-2">
                <span className="font-serif text-4xl">{plan.price}</span>
                {plan.period && (
                  <span className="text-[var(--cq-text-territory)]">{plan.period}</span>
                )}
              </div>

              <p className="text-sm text-[var(--cq-text-territory)] mb-6">{plan.description}</p>

              <Button
                className={`w-full mb-2 ${
                  plan.highlight || i === 0
                    ? "bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90"
                    : "bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
                }`}
                size="lg"
                asChild
              >
                <Link href={plan.ctaLink}>{plan.cta}</Link>
              </Button>

              {plan.microcopy && (
                <p className="text-xs text-center text-[var(--cq-text-territory)] mb-6">{plan.microcopy}</p>
              )}

              <CheckList items={plan.features} />
            </div>
          ))}
        </div>
      </Section>

      {/* Social Proof - Logos + Testimonials */}
      <Section background="muted">
        <SectionHeader
          title="Trusted by emerging fund managers"
          description="Join 300+ fund managers using CQ to close their next raise."
          centered
        />

        <TrustedBy showLabel={false} className="mb-12" />

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pageTestimonials.map((testimonial, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background"
            >
              <div className="flex gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">{testimonial.title}</p>
                  <p className="text-sm text-[var(--cq-button-primary)]">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-[var(--cq-text-secondary)] italic">&quot;{testimonial.quote}&quot;</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Detailed Feature Comparison */}
      <Section>
        <SectionHeader
          title="Compare plans"
          description="See exactly what's included in each plan."
          centered
        />

        <div className="overflow-x-auto max-w-4xl mx-auto">
          <table className="w-full border border-[var(--cq-stroke-primary)] rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-background">
                <th className="text-left py-4 px-6 font-medium border-b border-[var(--cq-stroke-primary)]"></th>
                <th className="text-center py-4 px-6 font-medium border-b border-[var(--cq-stroke-primary)]">
                  <div>Free</div>
                  <div className="text-sm font-normal text-[var(--cq-text-territory)]">$0/month</div>
                </th>
                <th className="text-center py-4 px-6 font-medium border-b border-[var(--cq-stroke-primary)] bg-[var(--cq-badge-blue)]">
                  <div>Full</div>
                  <div className="text-sm font-normal text-[var(--cq-button-primary)]">From $500/mo</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonCategories.map((category, catIndex) => (
                <>
                  <tr key={`cat-${catIndex}`} className="bg-[var(--cq-surface-secondary)]">
                    <td colSpan={3} className="py-3 px-6 font-semibold text-sm border-b border-[var(--cq-stroke-primary)]">
                      {category.name}
                    </td>
                  </tr>
                  {category.features.map((feature, featIndex) => (
                    <tr key={`feat-${catIndex}-${featIndex}`} className="bg-background">
                      <td className="py-3 px-6 text-sm text-[var(--cq-text-secondary)] border-b border-[var(--cq-stroke-secondary)]">
                        {feature.name}
                      </td>
                      <td className="py-3 px-6 text-center text-sm border-b border-[var(--cq-stroke-secondary)]">
                        {typeof feature.free === "boolean" ? (
                          feature.free ? (
                            <Check className="w-4 h-4 mx-auto text-[var(--cq-text-primary)]" />
                          ) : (
                            <span className="text-[var(--cq-text-territory)]">–</span>
                          )
                        ) : (
                          <span className="text-[var(--cq-text-territory)]">{feature.free}</span>
                        )}
                      </td>
                      <td className="py-3 px-6 text-center text-sm border-b border-[var(--cq-stroke-secondary)]">
                        {typeof feature.full === "boolean" ? (
                          feature.full ? (
                            <Check className="w-4 h-4 mx-auto text-[var(--cq-button-primary)]" />
                          ) : (
                            <span className="text-[var(--cq-text-territory)]">–</span>
                          )
                        ) : (
                          <span className="text-[var(--cq-text-secondary)] font-medium">{feature.full}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* FAQ */}
      <Section background="muted">
        <SectionHeader
          badge="FAQ"
          badgeIcon={<HelpCircle className="w-3 h-3" />}
          title="Common questions"
          description={
            <>
              Need more details?{" "}
              <Link href="/contact" className="text-[var(--cq-button-primary)] hover:underline">
                Talk to our team
              </Link>
            </>
          }
          centered
        />

        <div className="grid gap-6 max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
              <h3 className="font-semibold mb-2">{faq.question}</h3>
              <p className="text-[var(--cq-text-secondary)] leading-relaxed">{faq.answer}</p>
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
