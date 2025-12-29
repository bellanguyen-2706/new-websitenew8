import { Metadata } from "next"
import Link from "next/link"
import {
  Search,
  BookOpen,
  Users,
  CreditCard,
  Settings,
  Shield,
  Zap,
  MessageCircle,
  Mail,
  Phone,
  ChevronRight,
  ArrowRight,
  Database,
  FolderLock,
  FileText,
  HelpCircle,
  ExternalLink,
  Clock,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Help Center | CQ",
  description: "Find answers to your questions about CQ's fundraising platform. Browse help articles, FAQs, and contact our support team.",
}

const categories = [
  {
    icon: Zap,
    title: "Getting Started",
    description: "Set up your account, invite team members, and configure your workspace",
    articles: 12,
    href: "/help/getting-started",
    color: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-600",
  },
  {
    icon: Database,
    title: "LP Database",
    description: "Search investors, save lists, and use AI matching to find the right LPs",
    articles: 18,
    href: "/help/lp-database",
    color: "from-emerald-500/10 to-emerald-600/5",
    iconColor: "text-emerald-600",
  },
  {
    icon: Mail,
    title: "Outreach & Email",
    description: "Create campaigns, personalize messages, and track engagement",
    articles: 15,
    href: "/help/outreach",
    color: "from-violet-500/10 to-violet-600/5",
    iconColor: "text-violet-600",
  },
  {
    icon: FolderLock,
    title: "Data Room",
    description: "Upload documents, set permissions, and share with investors securely",
    articles: 14,
    href: "/help/data-room",
    color: "from-amber-500/10 to-amber-600/5",
    iconColor: "text-amber-600",
  },
  {
    icon: Users,
    title: "Team & Collaboration",
    description: "Manage team roles, permissions, and collaborate on deals",
    articles: 8,
    href: "/help/team",
    color: "from-pink-500/10 to-pink-600/5",
    iconColor: "text-pink-600",
  },
  {
    icon: CreditCard,
    title: "Billing & Plans",
    description: "Manage subscriptions, invoices, and upgrade your plan",
    articles: 10,
    href: "/help/billing",
    color: "from-cyan-500/10 to-cyan-600/5",
    iconColor: "text-cyan-600",
  },
  {
    icon: Shield,
    title: "Security & Privacy",
    description: "Learn about our security practices, SSO, and data protection",
    articles: 9,
    href: "/help/security",
    color: "from-slate-500/10 to-slate-600/5",
    iconColor: "text-slate-600",
  },
  {
    icon: Settings,
    title: "Account Settings",
    description: "Update profile, notifications, integrations, and preferences",
    articles: 11,
    href: "/help/settings",
    color: "from-orange-500/10 to-orange-600/5",
    iconColor: "text-orange-600",
  },
]

const popularArticles = [
  {
    title: "How to import your existing investor list",
    category: "Getting Started",
    readTime: "3 min",
    href: "/help/articles/import-investor-list",
  },
  {
    title: "Setting up your first data room",
    category: "Data Room",
    readTime: "5 min",
    href: "/help/articles/setup-data-room",
  },
  {
    title: "Understanding AI matching scores",
    category: "LP Database",
    readTime: "4 min",
    href: "/help/articles/ai-matching-scores",
  },
  {
    title: "Creating personalized email sequences",
    category: "Outreach",
    readTime: "6 min",
    href: "/help/articles/email-sequences",
  },
  {
    title: "Managing NDA workflows",
    category: "Data Room",
    readTime: "4 min",
    href: "/help/articles/nda-workflows",
  },
  {
    title: "Inviting team members and setting permissions",
    category: "Team",
    readTime: "3 min",
    href: "/help/articles/team-permissions",
  },
]

const faqs = [
  {
    question: "How do I get started with CQ?",
    answer: "Getting started is easy! Sign up for a free account, complete your profile, and you'll have immediate access to our LP database. Our onboarding wizard will guide you through setting up your first campaign and data room.",
  },
  {
    question: "What's included in the free plan?",
    answer: "The free plan includes access to the LP database with limited searches, basic data room functionality, and email outreach tools. You can upgrade anytime to unlock unlimited searches, AI matching, advanced analytics, and more.",
  },
  {
    question: "How does AI matching work?",
    answer: "Our AI analyzes your fund's characteristics, strategy, and track record, then scores investors based on their historical investment patterns, mandates, and preferences. Higher scores indicate stronger alignment with your fund.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. CQ is SOC 2 Type II certified and uses bank-level encryption for all data. Your data room documents are encrypted at rest and in transit. We never share your data with third parties.",
  },
  {
    question: "Can I import my existing investor contacts?",
    answer: "Yes! You can import contacts via CSV, connect your CRM (Salesforce, HubSpot), or add them manually. Our system will enrich your contacts with additional data from our database.",
  },
  {
    question: "How do I cancel my subscription?",
    answer: "You can cancel anytime from Settings > Billing > Manage Subscription. Your access continues until the end of your billing period. We also offer a 30-day money-back guarantee for annual plans.",
  },
]

export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero Section with Search */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-[var(--cq-surface-secondary)]/50 to-transparent overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[var(--cq-button-primary)] rounded-full blur-[150px] opacity-[0.05]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Badge className="mb-6 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
            <HelpCircle className="w-3 h-3 mr-1.5" />
            Help Center
          </Badge>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-6">
            How can we help you?
          </h1>

          <p className="text-xl text-[var(--cq-text-secondary)] mb-10 max-w-2xl mx-auto">
            Search our knowledge base or browse categories below to find answers to your questions.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--cq-text-territory)]" />
              <input
                type="text"
                placeholder="Search for articles, guides, and FAQs..."
                className="w-full h-14 pl-14 pr-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background text-base focus:outline-none focus:ring-2 focus:ring-[var(--cq-button-primary)]/20 focus:border-[var(--cq-button-primary)] shadow-lg shadow-black/5 transition-all"
              />
            </div>
            <p className="mt-3 text-sm text-[var(--cq-text-territory)]">
              Popular: <span className="text-[var(--cq-text-secondary)]">data room setup, AI matching, email templates, billing</span>
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight mb-2">Browse by Category</h2>
            <p className="text-[var(--cq-text-secondary)]">Find help articles organized by topic</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((category, i) => (
              <Link
                key={i}
                href={category.href}
                className="group relative p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative">
                  <div className={`inline-flex p-3 rounded-xl bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] mb-4 group-hover:border-transparent transition-colors ${category.iconColor}`}>
                    <category.icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-semibold text-lg mb-2 group-hover:text-[var(--cq-button-primary)] transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-sm text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--cq-text-territory)]">
                      {category.articles} articles
                    </span>
                    <ChevronRight className="w-4 h-4 text-[var(--cq-text-territory)] group-hover:text-[var(--cq-button-primary)] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-16 md:py-20 bg-[var(--cq-surface-secondary)]/30 border-y border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="secondary" className="mb-3">
                <BookOpen className="w-3 h-3 mr-1.5" />
                Most Helpful
              </Badge>
              <h2 className="font-serif text-2xl md:text-3xl tracking-tight">Popular Articles</h2>
            </div>
            <Link
              href="/help/articles"
              className="group flex items-center gap-2 text-sm font-medium text-[var(--cq-button-primary)] hover:underline"
            >
              View all articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularArticles.map((article, i) => (
              <Link
                key={i}
                href={article.href}
                className="group flex items-start gap-4 p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-lg transition-all"
              >
                <div className="p-2 rounded-lg bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] group-hover:bg-[var(--cq-button-primary)] group-hover:border-[var(--cq-button-primary)] transition-colors flex-shrink-0">
                  <FileText className="w-4 h-4 text-[var(--cq-text-primary)] group-hover:text-white transition-colors" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-[var(--cq-text-primary)] mb-1 group-hover:text-[var(--cq-button-primary)] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-[var(--cq-text-territory)]">
                    <span>{article.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <MessageCircle className="w-3 h-3 mr-1.5" />
              FAQ
            </Badge>
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight mb-3">Frequently Asked Questions</h2>
            <p className="text-[var(--cq-text-secondary)]">Quick answers to common questions</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/20 transition-colors [&[open]]:border-[var(--cq-button-primary)]/30 [&[open]]:shadow-lg"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="font-semibold text-[var(--cq-text-primary)] pr-4 group-open:text-[var(--cq-button-primary)]">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] flex items-center justify-center group-open:bg-[var(--cq-button-primary)] group-open:border-[var(--cq-button-primary)] transition-colors">
                    <ChevronRight className="w-4 h-4 text-[var(--cq-text-territory)] group-open:text-white group-open:rotate-90 transition-all" />
                  </div>
                </summary>
                <p className="mt-4 text-[var(--cq-text-secondary)] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="py-16 md:py-20 bg-[var(--cq-surface-secondary)]/30 border-t border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-2xl md:text-3xl tracking-tight mb-3">Still need help?</h2>
            <p className="text-[var(--cq-text-secondary)]">Our support team is ready to assist you</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Live Chat */}
            <div className="group p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl transition-all text-center">
              <div className="inline-flex p-4 rounded-2xl bg-[var(--cq-badge-blue)] mb-5">
                <MessageCircle className="w-7 h-7 text-[var(--cq-button-primary)]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Live Chat</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-5">
                Chat with our team in real-time. Available Mon-Fri, 9am-6pm ET.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-emerald-600 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                We're online
              </div>
              <Button className="w-full bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90">
                Start Chat
              </Button>
            </div>

            {/* Email Support */}
            <div className="group p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl transition-all text-center">
              <div className="inline-flex p-4 rounded-2xl bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] mb-5">
                <Mail className="w-7 h-7 text-[var(--cq-text-primary)]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Email Support</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-5">
                Send us an email and we'll respond within 24 hours.
              </p>
              <p className="text-sm text-[var(--cq-text-territory)] mb-4">
                support@capq.ai
              </p>
              <Button variant="outline" className="w-full" asChild>
                <a href="mailto:support@capq.ai">
                  Send Email
                </a>
              </Button>
            </div>

            {/* Schedule Call */}
            <div className="group p-8 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:shadow-xl transition-all text-center">
              <div className="inline-flex p-4 rounded-2xl bg-[var(--cq-surface-secondary)] border border-[var(--cq-stroke-primary)] mb-5">
                <Phone className="w-7 h-7 text-[var(--cq-text-primary)]" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Schedule a Call</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-5">
                Book a 15-minute call with our customer success team.
              </p>
              <p className="text-sm text-[var(--cq-text-territory)] mb-4">
                For Enterprise customers
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/contact">
                  Book Call
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Banner */}
      <section className="py-16 md:py-20 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl mb-4">
                Looking for more resources?
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Explore our comprehensive guides, video tutorials, and webinars to get the most out of CQ.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  className="bg-white text-[var(--cq-background-brand)] hover:bg-white/90"
                >
                  <Link href="/resources/handbook">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Fundraising Handbook
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/20 text-white bg-transparent hover:bg-white/10"
                >
                  <Link href="/resources/glossary">
                    Glossary
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BookOpen, label: "50+ Guides", desc: "Step-by-step tutorials" },
                { icon: Users, label: "Webinars", desc: "Live training sessions" },
                { icon: FileText, label: "Templates", desc: "Ready-to-use documents" },
                { icon: MessageCircle, label: "Community", desc: "Connect with peers" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-white/5 border border-white/10"
                >
                  <item.icon className="w-6 h-6 mb-3 text-white/80" />
                  <h3 className="font-semibold mb-1">{item.label}</h3>
                  <p className="text-sm text-white/50">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Status Banner */}
      <section className="py-6 border-b border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-emerald-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">All systems operational</span>
              </div>
              <span className="text-[var(--cq-text-territory)]">•</span>
              <span className="text-sm text-[var(--cq-text-territory)]">Last updated 5 min ago</span>
            </div>
            <a
              href="https://status.capq.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--cq-button-primary)] hover:underline"
            >
              View system status
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
