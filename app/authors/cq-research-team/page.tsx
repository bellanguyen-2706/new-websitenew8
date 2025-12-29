import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const authorArticles = [
  {
    category: "Technology",
    title: "2025 Guide: How to Choose the Best Fund Management Software",
    description: "A comprehensive guide to selecting the right fund management software for your investment firm's specific needs and workflows.",
    readTime: "12 min read",
    date: "Dec 2024",
    href: "/resources/insights/fund-management-software-guide",
    image: "/blog1.jpg",
  },
  {
    category: "Industry Trends",
    title: "Top-Rated Investment Software in 2025",
    description: "An analysis of the leading investment management platforms and what makes them stand out in today's market.",
    readTime: "10 min read",
    date: "Dec 2024",
    href: "#",
    image: "/blog2.png",
  },
  {
    category: "Private Equity",
    title: "Private Equity Fund Management Software in 2025",
    description: "Exploring the specialized software solutions designed for PE firms to streamline operations and investor relations.",
    readTime: "15 min read",
    date: "Nov 2024",
    href: "#",
    image: "/blog3.png",
  },
  {
    category: "Technology",
    title: "Portfolio Management Software for High-Complexity Funds",
    description: "How sophisticated portfolio management tools help funds navigate complex multi-asset strategies.",
    readTime: "8 min read",
    date: "Nov 2024",
    href: "#",
    image: "/blog4.jpg",
  },
  {
    category: "Cloud Solutions",
    title: "Cloud-Based Investment Software Solutions",
    description: "The benefits and considerations of moving investment operations to cloud-based platforms.",
    readTime: "7 min read",
    date: "Nov 2024",
    href: "#",
    image: "/blog5.webp",
  },
  {
    category: "Alternative Investments",
    title: "Alternative Investment Management Software",
    description: "Specialized software solutions for managing alternative investment portfolios and complex fund structures.",
    readTime: "10 min read",
    date: "Oct 2024",
    href: "#",
    image: "/blog6.webp",
  },
]

const expertise = [
  "Alternative Investments",
  "Fund Management Technology",
  "Private Equity",
  "Venture Capital",
  "Hedge Funds",
  "LP Relations",
  "Fundraising Strategy",
  "Due Diligence",
]

export default function AuthorPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Author Header */}
      <section className="relative py-16 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-2xl bg-[var(--cq-background-brand)] flex items-center justify-center text-white text-4xl font-serif flex-shrink-0">
              CQ
            </div>

            {/* Author Info */}
            <div className="flex-1">
              <Badge variant="secondary" className="mb-3">
                Research Team
              </Badge>
              <h1 className="font-serif text-4xl sm:text-5xl mb-4">
                CQ Research Team
              </h1>
              <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-6 max-w-2xl">
                The CQ Research Team provides in-depth analysis, insights, and best practices
                for fund managers, allocators, and investment professionals navigating the
                alternative investment landscape.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mb-6">
                <div>
                  <div className="font-serif text-3xl text-[var(--cq-button-primary)]">24+</div>
                  <div className="text-sm text-[var(--cq-text-territory)]">Articles Published</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-[var(--cq-button-primary)]">50K+</div>
                  <div className="text-sm text-[var(--cq-text-territory)]">Monthly Readers</div>
                </div>
                <div>
                  <div className="font-serif text-3xl text-[var(--cq-button-primary)]">2020</div>
                  <div className="text-sm text-[var(--cq-text-territory)]">Publishing Since</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                <a
                  href="https://twitter.com/capaboratorio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] hover:bg-[var(--cq-surface-secondary)] transition-colors"
                >
                  <Twitter className="w-5 h-5 text-[var(--cq-text-territory)]" />
                </a>
                <a
                  href="https://linkedin.com/company/capq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] hover:bg-[var(--cq-surface-secondary)] transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-[var(--cq-text-territory)]" />
                </a>
                <a
                  href="mailto:research@capq.ai"
                  className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] hover:bg-[var(--cq-surface-secondary)] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[var(--cq-text-territory)]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          {/* Articles */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-3xl">Articles by CQ Research Team</h2>
              <span className="text-sm text-[var(--cq-text-territory)]">{authorArticles.length} articles</span>
            </div>

            <div className="space-y-6">
              {authorArticles.map((article, i) => (
                <Link
                  key={i}
                  href={article.href}
                  className="group flex gap-6 p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
                >
                  {/* Thumbnail */}
                  <div className="hidden sm:block w-32 h-24 rounded-lg overflow-hidden border border-[var(--cq-stroke-primary)] flex-shrink-0 relative">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {article.category}
                    </Badge>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-1">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[var(--cq-text-secondary)] mb-3 line-clamp-2">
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
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* About */}
            <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
              <h3 className="font-semibold mb-4">About the Team</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                Our research team consists of former fund managers, investment bankers,
                and technology experts dedicated to helping the alternative investment
                community stay ahead of industry trends.
              </p>
              <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed">
                We publish weekly insights on fundraising strategies, technology solutions,
                and market analysis specifically tailored for PE, VC, and hedge fund professionals.
              </p>
            </div>

            {/* Expertise */}
            <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
              <h3 className="font-semibold mb-4">Areas of Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {expertise.map((topic, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Newsletter CTA */}
            <div className="p-6 rounded-xl bg-[var(--cq-background-brand)] text-white">
              <h3 className="font-semibold mb-2">Subscribe to Insights</h3>
              <p className="text-sm text-white/70 mb-4">
                Get the latest research and analysis delivered to your inbox weekly.
              </p>
              <Button size="sm" className="w-full bg-white text-[var(--cq-background-brand)] hover:bg-white/90">
                Subscribe
                <Mail className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* CQ Platform CTA */}
            <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
              <Image src="/cq-logo.svg" alt="CQ" width={40} height={40} className="mb-4" />
              <h3 className="font-semibold mb-2">Try CQ Platform</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-4">
                Access 150K+ investors and AI-powered fundraising tools.
              </p>
              <Button size="sm" className="w-full" asChild>
                <Link href="https://app.capq.ai/home/">
                  Get started free
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </main>
  )
}
