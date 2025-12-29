import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next"
import { Footer } from "@/components/footer"
import {
  Building2,
  ChevronRight,
  ArrowRight,
  Globe,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ExternalLink,
  Briefcase,
  Target,
  Calendar,
  Users,
  TrendingUp,
  Shield,
  Award,
  BookOpen,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import {
  getAllCompanySlugs,
  getCompanyBySlug,
  getSimilarCompanies,
  type Company,
} from "@/lib/companies"

interface PageProps {
  params: Promise<{ slug: string }>
}

// Generate static params for all companies
export async function generateStaticParams() {
  const slugs = getAllCompanySlugs()
  return slugs.map((slug) => ({ slug }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const company = getCompanyBySlug(slug)

  if (!company) {
    return {
      title: "Company Not Found | CQ Database",
    }
  }

  return {
    title: `${company.name} | CQ Investor Database`,
    description: company.description.slice(0, 160),
    openGraph: {
      title: `${company.name} | CQ Investor Database`,
      description: company.description.slice(0, 160),
      type: "website",
    },
  }
}

export default async function CompanyProfilePage({ params }: PageProps) {
  const { slug } = await params
  const company = getCompanyBySlug(slug)

  if (!company) {
    notFound()
  }

  const similarCompanies = getSimilarCompanies(company.similar_firms)

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Breadcrumb Bar */}
      <div className="border-b border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)]">
            <Link href="/" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/resources/database" className="hover:text-[var(--cq-text-primary)] transition-colors">
              LP Database
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[var(--cq-text-primary)] font-medium">{company.name}</span>
          </nav>
        </div>
      </div>

      {/* Company Header */}
      <section className="py-8 md:py-12 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            {/* Company Identity */}
            <div className="flex items-start gap-5">
              {/* Logo */}
              <div className="flex-shrink-0">
                {company.logo_url ? (
                  <Image
                    src={company.logo_url}
                    alt={company.name}
                    width={80}
                    height={80}
                    className="rounded-2xl border border-[var(--cq-stroke-primary)] bg-white"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--cq-button-primary)] to-[var(--cq-background-brand)] flex items-center justify-center">
                    <Building2 className="w-10 h-10 text-white" />
                  </div>
                )}
              </div>

              {/* Name & Tags */}
              <div>
                <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl font-medium mb-3">{company.name}</h1>
                <div className="flex flex-wrap gap-2">
                  {company.firm_types.map((type, i) => (
                    <Badge
                      key={i}
                      className="bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0 text-xs font-medium"
                    >
                      {type}
                    </Badge>
                  ))}
                  {company.investment_roles.slice(0, 2).map((role, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              {company.contact_information.website && (
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a
                    href={company.contact_information.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="w-4 h-4" />
                    Website
                  </a>
                </Button>
              )}
              {company.contact_information.linkedin && (
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a
                    href={company.contact_information.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </Button>
              )}
              <Button
                size="sm"
                className="gap-2 bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90"
              >
                <Mail className="w-4 h-4" />
                Contact
              </Button>
            </div>
          </div>

          {/* Description */}
          <p className="mt-6 text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl text-lg">
            {company.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {company.establishment_year && (
                  <QuickStat
                    icon={Calendar}
                    label="Founded"
                    value={company.establishment_year}
                  />
                )}
                {company.overview.ownership && (
                  <QuickStat
                    icon={Building2}
                    label="Ownership"
                    value={company.overview.ownership}
                  />
                )}
                {company.overview.risk_tolerance && (
                  <QuickStat
                    icon={TrendingUp}
                    label="Risk Profile"
                    value={company.overview.risk_tolerance}
                  />
                )}
                {company.investment_roles.length > 0 && (
                  <QuickStat
                    icon={Briefcase}
                    label="Primary Role"
                    value={company.investment_roles[0]}
                  />
                )}
              </div>

              {/* Overview Card */}
              <ContentCard title="About" icon={BookOpen}>
                <div className="space-y-5">
                  {company.mission && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Mission</h4>
                      <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.mission}</p>
                    </div>
                  )}
                  {company.overview.values && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Values</h4>
                      <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.overview.values}</p>
                    </div>
                  )}
                  {company.overview.demographics && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Participant Demographics</h4>
                      <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.overview.demographics}</p>
                    </div>
                  )}
                </div>
              </ContentCard>

              {/* Investment Philosophy */}
              {company.investment_philosophy && (
                <ContentCard title="Investment Philosophy" icon={Target}>
                  <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.investment_philosophy}</p>
                </ContentCard>
              )}

              {/* Investment Strategies */}
              {company.investment_strategies.length > 0 && (
                <ContentCard title="Investment Strategies" icon={TrendingUp}>
                  <div className="flex flex-wrap gap-2">
                    {company.investment_strategies.map((strategy, i) => (
                      <span
                        key={i}
                        className="inline-flex px-4 py-2 rounded-lg text-sm font-medium bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] text-[var(--cq-text-primary)]"
                      >
                        {strategy}
                      </span>
                    ))}
                  </div>
                </ContentCard>
              )}

              {/* Track Record */}
              {(company.track_record.team_experience || company.track_record.notable_achievements || company.track_record.project_track_record) && (
                <ContentCard title="Track Record" icon={Award}>
                  <div className="space-y-5">
                    {company.track_record.team_experience && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Team Experience</h4>
                        <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.track_record.team_experience}</p>
                      </div>
                    )}
                    {company.track_record.notable_achievements && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Notable Achievements</h4>
                        <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.track_record.notable_achievements}</p>
                      </div>
                    )}
                    {company.track_record.project_track_record && (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Project Track Record</h4>
                        <p className="text-[var(--cq-text-primary)] leading-relaxed">{company.track_record.project_track_record}</p>
                      </div>
                    )}
                  </div>
                </ContentCard>
              )}

              {/* FAQ Section */}
              {company.faq.length > 0 && (
                <ContentCard title="Frequently Asked Questions" icon={BookOpen}>
                  <div className="divide-y divide-[var(--cq-stroke-primary)]">
                    {company.faq.map((item, i) => (
                      <div key={i} className={`${i > 0 ? 'pt-5' : ''} ${i < company.faq.length - 1 ? 'pb-5' : ''}`}>
                        <h4 className="font-semibold text-[var(--cq-text-primary)] mb-2">
                          {item.question}
                        </h4>
                        <p className="text-[var(--cq-text-secondary)] text-sm leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </ContentCard>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Get Full Access Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[var(--cq-background-brand)] to-[#1a365d] text-white">
                <h3 className="font-semibold text-lg mb-2">Get Full Profile</h3>
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  Access complete investment history, team details, portfolio companies, and direct contact information.
                </p>
                <Button
                  asChild
                  size="sm"
                  className="w-full bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
                >
                  <Link href="https://app.capq.ai/home/">
                    Unlock Full Access
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>

              {/* Contact Information */}
              <SidebarCard title="Contact Information">
                <div className="space-y-4">
                  {company.contact_information.email && (
                    <ContactItem
                      icon={Mail}
                      label="Email"
                      value={company.contact_information.email}
                      href={`mailto:${company.contact_information.email}`}
                    />
                  )}
                  {company.contact_information.phone && (
                    <ContactItem
                      icon={Phone}
                      label="Phone"
                      value={company.contact_information.phone}
                      href={`tel:${company.contact_information.phone}`}
                    />
                  )}
                  {company.contact_information.website && (
                    <ContactItem
                      icon={Globe}
                      label="Website"
                      value={new URL(company.contact_information.website).hostname}
                      href={company.contact_information.website}
                      external
                    />
                  )}
                  {company.contact_information.linkedin && (
                    <ContactItem
                      icon={Linkedin}
                      label="LinkedIn"
                      value="Company Profile"
                      href={company.contact_information.linkedin}
                      external
                    />
                  )}
                </div>
              </SidebarCard>

              {/* Address */}
              {company.contact_information.address && (
                <SidebarCard title="Headquarters">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[var(--cq-text-territory)] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-[var(--cq-text-primary)] leading-relaxed">
                      {company.contact_information.address}
                    </p>
                  </div>
                </SidebarCard>
              )}

              {/* Legal & Compliance */}
              {company.legal_and_compliance.registration && (
                <SidebarCard title="Legal & Compliance">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Shield className="w-4 h-4 text-[var(--cq-text-territory)] flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-[var(--cq-text-primary)] leading-relaxed">
                        {company.legal_and_compliance.registration}
                      </p>
                    </div>
                    {company.legal_and_compliance.compliance_notes && (
                      <p className="text-xs text-[var(--cq-text-territory)] pl-7">
                        {company.legal_and_compliance.compliance_notes}
                      </p>
                    )}
                  </div>
                </SidebarCard>
              )}

              {/* Similar Firms */}
              {(similarCompanies.length > 0 || company.similar_firms.length > 0) && (
                <SidebarCard title="Similar Firms">
                  <ul className="space-y-2">
                    {similarCompanies.length > 0 ? (
                      similarCompanies.slice(0, 5).map((firm) => (
                        <li key={firm.id}>
                          <Link
                            href={`/resources/database/${firm.slug}`}
                            className="group flex items-center justify-between p-2 -mx-2 rounded-lg hover:bg-[var(--cq-surface-secondary)] transition-colors"
                          >
                            <span className="text-sm text-[var(--cq-text-primary)] group-hover:text-[var(--cq-button-primary)] transition-colors">
                              {firm.name}
                            </span>
                            <ChevronRight className="w-4 h-4 text-[var(--cq-text-territory)] opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Link>
                        </li>
                      ))
                    ) : (
                      company.similar_firms.slice(0, 5).map((firmName, i) => (
                        <li key={i} className="text-sm text-[var(--cq-text-secondary)] py-1">
                          {firmName}
                        </li>
                      ))
                    )}
                  </ul>
                  <Link
                    href="/resources/database"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--cq-button-primary)] hover:underline"
                  >
                    Browse all firms
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </SidebarCard>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Single CTA Section */}
      <section className="py-16 md:py-20 bg-[var(--cq-surface-secondary)]/50 border-t border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left - Text */}
            <div>
              <Badge className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
                <Users className="w-3 h-3 mr-1.5" />
                LP Database
              </Badge>
              <h2 className="font-serif text-3xl md:text-4xl font-medium mb-4">
                Access 150,000+ investor profiles
              </h2>
              <p className="text-[var(--cq-text-secondary)] text-lg leading-relaxed mb-6">
                Get complete access to our database of investment firms with detailed profiles, contact information, investment preferences, and AI-powered matching.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90"
                >
                  <Link href="https://app.capq.ai/home/">
                    Start free trial
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/contact">Book a demo</Link>
                </Button>
              </div>
            </div>

            {/* Right - Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "150K+", label: "Investor Profiles" },
                { value: "40K+", label: "Investment Firms" },
                { value: "10x", label: "Faster Fundraising" },
                { value: "500+", label: "Fund Managers" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-background border border-[var(--cq-stroke-primary)]"
                >
                  <div className="font-serif text-2xl md:text-3xl text-[var(--cq-button-primary)] mb-1">{stat.value}</div>
                  <div className="text-xs text-[var(--cq-text-territory)] uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

function QuickStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <div className="p-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
      <div className="flex items-center gap-2 text-[var(--cq-text-territory)] mb-1">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <p className="font-medium text-[var(--cq-text-primary)] truncate">{value}</p>
    </div>
  )
}

function ContentCard({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <div className="p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)]">
          <Icon className="w-5 h-5 text-[var(--cq-text-primary)]" />
        </div>
        <h2 className="font-serif text-xl md:text-2xl font-medium">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function SidebarCard({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="p-5 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
      <h3 className="font-semibold text-sm mb-4">{title}</h3>
      {children}
    </div>
  )
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  href: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-start gap-3 hover:text-[var(--cq-button-primary)] transition-colors"
    >
      <Icon className="w-4 h-4 text-[var(--cq-text-territory)] flex-shrink-0 mt-0.5 group-hover:text-[var(--cq-button-primary)] transition-colors" />
      <div className="min-w-0">
        <p className="text-xs text-[var(--cq-text-territory)]">{label}</p>
        <p className="text-sm text-[var(--cq-text-primary)] group-hover:text-[var(--cq-button-primary)] transition-colors truncate">
          {value}
          {external && <ExternalLink className="inline w-3 h-3 ml-1 opacity-50" />}
        </p>
      </div>
    </a>
  )
}
