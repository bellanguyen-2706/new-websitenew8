import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Database,
  Download,
  GraduationCap,
  Headphones,
  Mail,
  MessageSquare,
  Play,
  Search,
  TrendingUp,
  Video,
} from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section, SectionHeader } from "@/components/section"
import { ResourceCard } from "@/components/feature-card"

const categories = [
  { name: "All", count: 24 },
  { name: "Guides", count: 8 },
  { name: "Tutorials", count: 6 },
  { name: "Webinars", count: 5 },
  { name: "Templates", count: 5 },
]

const featuredResources = [
  {
    type: "Guide",
    icon: BookOpen,
    title: "The Complete Guide to Fund Fundraising in 2025",
    description: "Learn the strategies top fund managers use to raise capital efficiently. From LP targeting to pitch optimization.",
    readTime: "15 min read",
    featured: true,
  },
  {
    type: "Webinar",
    icon: Video,
    title: "How to Build an Investor Pipeline That Converts",
    description: "Watch our experts break down the science of investor outreach and relationship building.",
    readTime: "45 min watch",
    featured: true,
  },
  {
    type: "Template",
    icon: Download,
    title: "Investment Memo Template Pack",
    description: "Download our collection of institutional-quality memo templates used by top PE and VC firms.",
    readTime: "Download",
    featured: true,
  },
]

const resources = [
  {
    type: "Guide",
    icon: BookOpen,
    title: "LP Targeting: Finding the Right Investors for Your Fund",
    description: "A strategic framework for identifying and prioritizing potential investors.",
    readTime: "10 min read",
  },
  {
    type: "Tutorial",
    icon: GraduationCap,
    title: "Getting Started with CQ: A Complete Walkthrough",
    description: "Step-by-step guide to setting up your account and making your first investor search.",
    readTime: "8 min read",
  },
  {
    type: "Webinar",
    icon: Video,
    title: "Mastering the LP Meeting: Tips from Placement Agents",
    description: "Industry veterans share their secrets to successful investor presentations.",
    readTime: "60 min watch",
  },
  {
    type: "Template",
    icon: Download,
    title: "Due Diligence Checklist for Fund Managers",
    description: "Comprehensive checklist to prepare for investor due diligence requests.",
    readTime: "Download",
  },
  {
    type: "Guide",
    icon: BookOpen,
    title: "Data Room Best Practices",
    description: "How to organize your data room for maximum efficiency and investor confidence.",
    readTime: "12 min read",
  },
  {
    type: "Tutorial",
    icon: GraduationCap,
    title: "Using AI to Generate Investment Memos",
    description: "Learn how to leverage CQ's AI memo generator for faster, better documentation.",
    readTime: "6 min read",
  },
  {
    type: "Webinar",
    icon: Video,
    title: "Market Trends: Where LPs Are Allocating in 2025",
    description: "Analysis of current investment trends and what they mean for fund managers.",
    readTime: "45 min watch",
  },
  {
    type: "Template",
    icon: Download,
    title: "Investor Update Email Templates",
    description: "Professional templates for keeping your LPs informed and engaged.",
    readTime: "Download",
  },
  {
    type: "Guide",
    icon: BookOpen,
    title: "Building Long-Term LP Relationships",
    description: "Strategies for nurturing investor relationships beyond the initial commitment.",
    readTime: "8 min read",
  },
]

const helpResources = [
  {
    icon: BookOpen,
    title: "Documentation",
    description: "Detailed guides and API reference for all CQ features.",
    link: "#",
    linkText: "Browse docs",
  },
  {
    icon: MessageSquare,
    title: "Community",
    description: "Connect with other fund managers and share best practices.",
    link: "#",
    linkText: "Join community",
  },
  {
    icon: Headphones,
    title: "Support",
    description: "Get help from our team. We typically respond within 2 hours.",
    link: "#",
    linkText: "Contact support",
  },
]

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      <PageHero
        badge="Resources"
        badgeIcon={BookOpen}
        title="Learn, grow, succeed"
        description="Guides, templates, and best practices to help you raise capital more effectively."
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--cq-text-territory)]" />
          <input
            type="text"
            placeholder="Search resources..."
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background focus:outline-none focus:ring-2 focus:ring-[var(--cq-button-primary)]/20 focus:border-[var(--cq-button-primary)]"
          />
        </div>
      </PageHero>

      {/* Resource Hubs */}
      <Section borderBottom>
        <h2 className="font-serif text-2xl mb-8">Explore Our Resources</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ResourceCard
            icon={TrendingUp}
            title="Insights"
            description="Expertise and trends in alternative investing"
            href="/resources/insights"
          />
          <ResourceCard
            icon={BookOpen}
            title="Glossary"
            description="150+ alternative investment terms explained"
            href="/resources/glossary"
          />
          <ResourceCard
            icon={Database}
            title="Database"
            description="55,000+ investors and allocators"
            href="/resources/database"
          />
          <ResourceCard
            icon={BookMarked}
            title="The Fund One Handbook"
            description="Complete guide for first-time fund managers"
            href="/resources/handbook"
          />
        </div>
      </Section>

      {/* Featured Resources */}
      <Section>
        <h2 className="font-serif text-2xl mb-8">Featured</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredResources.map((resource, i) => (
            <Link
              key={i}
              href="#"
              className="group relative p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
            >
              <Badge variant="secondary" className="mb-4">
                <resource.icon className="w-3 h-3 mr-1.5" />
                {resource.type}
              </Badge>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                {resource.title}
              </h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed">
                {resource.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)]">
                {resource.type === "Webinar" ? (
                  <Play className="w-4 h-4" />
                ) : resource.type === "Template" ? (
                  <Download className="w-4 h-4" />
                ) : (
                  <BookOpen className="w-4 h-4" />
                )}
                {resource.readTime}
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* All Resources */}
      <Section background="muted">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                i === 0
                  ? "bg-[var(--cq-button-black)] text-white"
                  : "bg-background border border-[var(--cq-stroke-primary)] hover:border-[var(--cq-button-primary)]/30"
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, i) => (
            <Link
              key={i}
              href="#"
              className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-[var(--cq-surface-secondary)]">
                  <resource.icon className="w-4 h-4 text-[var(--cq-text-territory)]" />
                </div>
                <span className="text-xs text-[var(--cq-text-territory)] uppercase tracking-wider">
                  {resource.type}
                </span>
              </div>
              <h3 className="font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                {resource.title}
              </h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed">
                {resource.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)]">
                {resource.type === "Webinar" ? (
                  <Play className="w-4 h-4" />
                ) : resource.type === "Template" ? (
                  <Download className="w-4 h-4" />
                ) : (
                  <BookOpen className="w-4 h-4" />
                )}
                {resource.readTime}
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load more resources
          </Button>
        </div>
      </Section>

      {/* Newsletter */}
      <Section>
        <div className="rounded-2xl bg-[var(--cq-background-brand)] text-white p-8 md:p-12 lg:p-16">
          <div className="max-w-2xl mx-auto text-center">
            <Badge className="mb-4 bg-white/10 text-white border-0">
              <Mail className="w-3 h-3 mr-1.5" />
              Newsletter
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-tight mb-4">
              Stay ahead of the curve
            </h2>
            <p className="text-white/70 mb-8">
              Get weekly insights on fundraising strategies, market trends, and platform updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Button className="h-12 px-6 bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-white/50 mt-4">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </Section>

      {/* Help Resources */}
      <Section background="muted">
        <SectionHeader
          title="Need more help?"
          description="Get the support you need to succeed with CQ."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8">
          {helpResources.map((resource, i) => (
            <div
              key={i}
              className="p-6 md:p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background text-center"
            >
              <div className="inline-flex p-4 rounded-xl bg-[var(--cq-surface-secondary)] mb-6">
                <resource.icon className="w-8 h-8 text-[var(--cq-text-territory)]" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
              <p className="text-[var(--cq-text-secondary)] mb-6">{resource.description}</p>
              <Button variant="outline" className="group">
                {resource.linkText}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Footer />
    </main>
  )
}
