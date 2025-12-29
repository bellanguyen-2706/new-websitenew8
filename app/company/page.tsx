import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Building2,
  Globe,
  Heart,
  Lightbulb,
  Mail,
  MapPin,
  Shield,
  Target,
  Users,
  Briefcase,
  TrendingUp,
  Award,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { CTASection } from "@/components/cta-section"
import { BulletListLight } from "@/components/lists"

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Every feature we build is designed to help fund managers succeed in their fundraising journey.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "We handle sensitive financial data with the highest standards of security and compliance.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We leverage cutting-edge AI to solve complex problems in new and better ways.",
  },
  {
    icon: Heart,
    title: "Customer Obsession",
    description: "Our customers' success is our success. We listen, adapt, and deliver value.",
  },
]

const stats = [
  { value: "2020", label: "Founded" },
  { value: "150K+", label: "Investor Database" },
  { value: "$1B+", label: "Investment Experience" },
  { value: "$250M+", label: "Successful Outcomes" },
]

const erikExperience = {
  companyBuilder: {
    title: "Company Builder - Multiple Successful Outcomes of $250m+",
    items: [
      "Kaizen Platform – Chief Operating Officer (IPO – $500M+ peak market cap)",
      "Boost Media – VP Business Development (Acquired by AdLabs)",
      "Triad Retail Media – Director of Analytics (Acquired by WPP for $300M+)",
    ],
  },
  investor: {
    title: "Investor - $1B+ in Investment Experience",
    items: [
      "Renn Global – Founder/CEO – $350M+ invested with $15B Japanese JV partner",
      "Old Greenwich Capital – Executive Director – $.5B in annual M&A",
      "Raymond James – Ops Mgr – Top 10 US firm (Welch Financial) – $129M AUM",
      "Wells Fargo Securities – Analyst – Harvard grad top wealth team – $86M AUM",
    ],
  },
  communityBuilder: {
    title: "Community Builder",
    items: [
      "Milken Institute – Young Leaders Circle",
      "Sr Advisor – Concordia",
      "Financial Literacy for Kids Foundation – Former Chairman & co-founder",
      "Mentor to Student Entrepreneurship at Stanford (ASES) program",
    ],
  },
}

const partnerLogos = [
  { name: "Wells Fargo", src: "/wells-fargo.png" },
  { name: "University of Tampa", src: "/tampa.png" },
  { name: "Boost", src: "/boost.png" },
  { name: "Triad", src: "/triad.png" },
  { name: "Raymond James", src: "/raymond-james.png" },
  { name: "Kaizen Platform", src: "/kaizen-platform.png" },
]

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="about" />

      <PageHero
        badge="About CQ"
        badgeIcon={Building2}
        title="Building the future of fundraising"
        description="We're on a mission to democratize access to capital markets and help fund managers of all sizes raise capital more efficiently."
      />

      {/* Stats */}
      <Section borderBottom className="py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-4xl sm:text-5xl tracking-tight mb-2">{stat.value}</div>
              <div className="text-sm text-[var(--cq-text-territory)] uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Our People Section */}
      <Section background="brand">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-1 h-12 bg-[var(--cq-button-primary)] mb-6" />
            <h2 className="font-serif text-4xl sm:text-5xl mb-6">Our People</h2>
            <div className="space-y-4 text-white/80 leading-relaxed">
              <p>
                CQ is built by a team of financial experts, data scientists, and technologists
                dedicated to transforming the way investment professionals work.
              </p>
              <p>
                We bring together decades of experience in asset management, investment
                banking, and AI-driven analytics to develop a platform that truly meets the
                needs of modern capital markets.
              </p>
              <p>
                Our people are united by a shared passion for innovation, integrity, and impact,
                ensuring that every solution we create drives measurable value for our users.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-black/20">
                <Image src="/people.png" alt="CQ team collaborating" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-transparent" />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-black/20">
                <Image src="/team.png" alt="CQ leadership and advisors" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Erik Ford - Founder Section */}
      <Section background="brand" borderTop className="border-white/10">
        <div className="grid lg:grid-cols-[400px_1fr] gap-12 items-start">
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

          {/* Bio Content */}
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl mb-2">Erik Ford</h2>
            <p className="text-lg text-white/60 mb-8">Founder & CEO</p>

            {/* Company Builder */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-[var(--cq-button-primary)]" />
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  {erikExperience.companyBuilder.title}
                </h3>
              </div>
              <BulletListLight items={erikExperience.companyBuilder.items} />
            </div>

            {/* Investor */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-[var(--cq-button-primary)]" />
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  {erikExperience.investor.title}
                </h3>
              </div>
              <BulletListLight items={erikExperience.investor.items} />
            </div>

            {/* Community Builder */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-[var(--cq-button-primary)]" />
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  {erikExperience.communityBuilder.title}
                </h3>
              </div>
              <BulletListLight items={erikExperience.communityBuilder.items} />
            </div>

            {/* Partner Logos */}
            <div className="flex flex-wrap gap-8 items-center pt-6 border-t border-white/10">
              {partnerLogos.map((logo, i) => (
                <div
                  key={i}
                  className="relative h-8 w-auto opacity-60 hover:opacity-100 transition-opacity"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={120}
                    height={32}
                    className="h-8 w-auto object-contain brightness-0 invert"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section background="muted">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Heart className="w-3 h-3 mr-1.5" />
            Our Values
          </Badge>
          <h2 className="font-serif text-4xl tracking-tight mb-4">What we stand for</h2>
          <p className="text-[var(--cq-text-secondary)] max-w-2xl mx-auto">
            These principles guide everything we do, from product decisions to how we treat our customers.
          </p>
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

      {/* Mission */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Target className="w-3 h-3 mr-1.5" />
              Our Mission
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-6">
              Leveling the playing field
            </h2>
            <div className="space-y-4 text-[var(--cq-text-secondary)] leading-relaxed">
              <p>
                Fundraising has traditionally been a relationship-driven business. Large, established
                funds with deep networks had a significant advantage over emerging managers.
              </p>
              <p>
                We built CQ to change that. By leveraging AI and the most comprehensive investor
                database in the industry, we give every fund manager the tools they need to find
                and connect with the right investors.
              </p>
              <p>
                Our platform has helped hundreds of funds—from first-time managers to established
                firms—raise capital more efficiently. And we&apos;re just getting started.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 flex items-center justify-center">
              <div className="text-center p-8">
                <Globe className="w-24 h-24 mx-auto mb-6 text-[var(--cq-button-primary)]" />
                <p className="font-serif text-2xl text-[var(--cq-text-primary)]">
                  &quot;Every fund deserves a fair shot at raising capital.&quot;
                </p>
                <p className="text-sm text-[var(--cq-text-territory)] mt-4">— CQ Founding Principle</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Office */}
      <Section background="muted">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <MapPin className="w-3 h-3 mr-1.5" />
            Our Location
          </Badge>
          <h2 className="font-serif text-4xl tracking-tight mb-4">Our Office</h2>
          <p className="text-[var(--cq-text-secondary)]">
            Visit us at our headquarters in Boca Raton, Florida.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <div className="inline-flex p-4 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
              <Building2 className="w-8 h-8 text-[var(--cq-button-primary)]" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Renn Labs</h3>
            <p className="text-[var(--cq-button-primary)] mb-4">Headquarters</p>
            <p className="text-[var(--cq-text-secondary)] leading-relaxed">
              Florida Atlantic Blvd<br />
              Boca Raton, FL 33431<br />
              United States
            </p>
          </div>
        </div>
      </Section>

      {/* Careers CTA */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Users className="w-3 h-3 mr-1.5" />
              Careers
            </Badge>
            <h2 className="font-serif text-4xl tracking-tight mb-6">Join our team</h2>
            <p className="text-[var(--cq-text-secondary)] mb-8 leading-relaxed">
              We&apos;re always looking for talented people who are passionate about transforming
              the fundraising industry. Join us and help build something meaningful.
            </p>
            <div className="space-y-4 text-[var(--cq-text-secondary)]">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                Competitive compensation & equity
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                Flexible remote work options
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                Comprehensive health benefits
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[var(--cq-button-primary)]" />
                Unlimited PTO
              </div>
            </div>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/contact">
                  Get in touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)]/10 to-[var(--cq-background-brand)]/10 flex items-center justify-center">
              <div className="text-center p-8">
                <Users className="w-24 h-24 mx-auto mb-6 text-[var(--cq-button-primary)]" />
                <p className="font-serif text-2xl text-[var(--cq-text-primary)]">
                  Build something meaningful
                </p>
                <p className="text-sm text-[var(--cq-text-territory)] mt-4">Join our growing team</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact CTA */}
      <CTASection
        variant="brand"
        title="Let's talk"
        description="Have questions about CQ? Want to learn more about how we can help your fund? We'd love to hear from you."
        primaryText="Contact sales"
        primaryHref="/contact"
        secondaryText="Schedule a demo"
        secondaryHref="/contact"
      />

      <Footer />
    </main>
  )
}
