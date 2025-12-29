import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { CTASection } from "@/components/cta-section"

const featuredArticles = [
  {
    category: "Technology",
    title: "2025 Guide: How to Choose the Best Fund Management Software",
    description: "A comprehensive guide to selecting the right fund management software for your investment firm's specific needs and workflows.",
    readTime: "12 min read",
    date: "Dec 2024",
    featured: true,
    href: "/resources/insights/fund-management-software-guide",
    image: "/blog1.jpg",
  },
  {
    category: "Industry Trends",
    title: "Top-Rated Investment Software in 2025",
    description: "An analysis of the leading investment management platforms and what makes them stand out in today's market.",
    readTime: "10 min read",
    date: "Dec 2024",
    featured: true,
    href: "#",
    image: "/blog2.png",
  },
  {
    category: "Private Equity",
    title: "Private Equity Fund Management Software in 2025",
    description: "Exploring the specialized software solutions designed for PE firms to streamline operations and investor relations.",
    readTime: "15 min read",
    date: "Nov 2024",
    featured: true,
    href: "#",
    image: "/blog3.png",
  },
]

const articles = [
  {
    category: "Technology",
    title: "Portfolio Management Software for High-Complexity Funds",
    description: "How sophisticated portfolio management tools help funds navigate complex multi-asset strategies.",
    readTime: "8 min read",
    date: "Nov 2024",
  },
  {
    category: "Cloud Solutions",
    title: "Cloud-Based Investment Software Solutions",
    description: "The benefits and considerations of moving investment operations to cloud-based platforms.",
    readTime: "7 min read",
    date: "Nov 2024",
  },
  {
    category: "Alternative Investments",
    title: "Alternative Investment Management Software",
    description: "Specialized software solutions for managing alternative investment portfolios and complex fund structures.",
    readTime: "10 min read",
    date: "Oct 2024",
  },
  {
    category: "LP Relations",
    title: "LP Reporting and Communication Strategies",
    description: "Best practices for maintaining strong investor relationships through effective reporting and communication.",
    readTime: "9 min read",
    date: "Oct 2024",
  },
  {
    category: "Framework",
    title: "Types of Alternative Investments: A Complete Framework",
    description: "Understanding the different categories of alternative investments and how they fit into portfolio construction.",
    readTime: "14 min read",
    date: "Sep 2024",
  },
  {
    category: "Regional",
    title: "Top Private Equity Firms in California",
    description: "A comprehensive directory of leading PE firms based in California and their investment focus areas.",
    readTime: "11 min read",
    date: "Sep 2024",
  },
]

const categories = [
  { name: "All", count: 24 },
  { name: "Technology", count: 8 },
  { name: "Private Equity", count: 6 },
  { name: "Industry Trends", count: 5 },
  { name: "Regional", count: 5 },
]

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      <PageHero
        badge="Insights"
        badgeIcon={TrendingUp}
        title="Expertise & Trends in Alternative Investing"
        description="Stay informed with the latest insights, analysis, and best practices for fund managers, allocators, and investment professionals."
      />

      {/* Featured Articles */}
      <Section>
        <h2 className="font-serif text-3xl tracking-tight mb-8">Featured</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredArticles.map((article, i) => (
            <Link
              key={i}
              href={article.href}
              className="group rounded-2xl border border-[var(--cq-stroke-primary)] bg-background overflow-hidden hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="object-cover"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="text-xs bg-black/60 text-white border-0">
                    {article.category}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="h-3" />
                <h3 className="text-lg font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed line-clamp-2">
                  {article.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--cq-text-territory)]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* All Articles */}
      <Section background="muted">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="font-serif text-3xl tracking-tight">All Articles</h2>
          <div className="flex flex-wrap gap-2">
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
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <Link
              key={i}
              href="#"
              className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
            >
              <Badge variant="secondary" className="mb-3 text-xs">
                {article.category}
              </Badge>
              <h3 className="font-semibold mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-2">
                {article.title}
              </h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-4 leading-relaxed line-clamp-2">
                {article.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-[var(--cq-text-territory)]">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {article.date}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load more articles
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </Section>

      <CTASection
        variant="brand"
        title="Ready to transform your fundraising?"
        description="Join hundreds of fund managers using CQ to connect with investors and close deals faster."
        primaryText="Get started free"
        primaryHref="https://app.capq.ai/home/"
        secondaryText="Book a demo"
        secondaryHref="/contact"
      />

      <Footer />
    </main>
  )
}
