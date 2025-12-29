"use client"

import {
  ProductFeatureLayoutV2,
  HowItWorksStep,
  FAQItem,
} from "@/components/product-feature-layout-v2"
import { SectionHeader } from "@/components/section"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Database, Building2, MapPin, Mail, Briefcase, ArrowRight, Download, Send } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const howItWorks: HowItWorksStep[] = [
  {
    step: "1",
    title: "Filter by fit",
    description: "Search by mandate, strategy, geography, check size. Find firms and people.",
  },
  {
    step: "2",
    title: "Get verified contacts",
    description: "See LP profiles with emails you can actually use.",
  },
  {
    step: "3",
    title: "Reach out",
    description: "Export or push to outreach with context intact.",
  },
]

const faqItems: FAQItem[] = [
  {
    question: "How many profiles are in the database?",
    answer: "150K+ profiles across capital allocators (family offices, pension funds, endowments, sovereign wealth funds), asset managers (VC, PE, hedge funds, real estate), and ecosystem partners (placement agents, fund admin, legal advisors).",
  },
  {
    question: "Where does the data come from?",
    answer: "Our AI continuously scans multiple sources to build and update profiles. Every email is verified before it's added to the database.",
  },
  {
    question: "How often is the data updated?",
    answer: "Continuously. Unlike annual database updates, our AI scans and verifies data on an ongoing basis so you're always working with fresh information.",
  },
  {
    question: "How is CQ different from other databases?",
    answer: "Built by fund managers who use it for our own raises. Verified emails that actually work. Updated continuously, not annually. Covers the full ecosystem—not just LPs.",
  },
]

// Founder Credibility Section
function FounderCredibility() {
  return (
    <div className="max-w-2xl mx-auto text-center py-12">
      <p className="text-sm text-[var(--cq-text-secondary)] mb-4">
        Built by investors who use this daily
      </p>
      <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-6">
        <div>
          <p className="text-3xl md:text-4xl font-serif tracking-tight">$1B+</p>
          <p className="text-sm text-[var(--cq-text-secondary)]">deal flow processed</p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-serif tracking-tight">$455M+</p>
          <p className="text-sm text-[var(--cq-text-secondary)]">invested across private markets</p>
        </div>
        <div>
          <p className="text-3xl md:text-4xl font-serif tracking-tight">800+</p>
          <p className="text-sm text-[var(--cq-text-secondary)]">institutional relationships</p>
        </div>
      </div>
      <p className="text-[var(--cq-text-secondary)] italic">
        "We built CQ because we needed it ourselves."
      </p>
    </div>
  )
}

// Sample LP Preview Component
function SampleLPPreview() {
  return (
    <div className="max-w-4xl mx-auto">
      <SectionHeader
        badge="Sample profile"
        title="See what's inside"
        description="Every profile includes verified contacts and investment details"
        centered
        className="mb-8"
      />

      <Card className="border-[var(--cq-stroke-primary)] shadow-none">
        <CardHeader className="border-b border-[var(--cq-stroke-primary)]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[var(--cq-surface-secondary)] flex items-center justify-center">
              <Building2 className="w-6 h-6 text-[var(--cq-text-secondary)]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg font-semibold">Horizon Capital Partners</span>
                <Badge variant="outline" className="text-xs">Multi-Family Office</Badge>
              </div>
              <p className="text-sm text-[var(--cq-text-secondary)]">
                Growth-focused family office investing in technology and healthcare
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-[var(--cq-text-secondary)]" />
                <div>
                  <p className="text-xs text-[var(--cq-text-secondary)]">Investment Focus</p>
                  <p className="text-sm font-medium">Venture Capital, Growth Equity</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[var(--cq-text-secondary)]" />
                <div>
                  <p className="text-xs text-[var(--cq-text-secondary)]">Location</p>
                  <p className="text-sm font-medium">New York, United States</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 text-center text-[var(--cq-text-secondary)] text-xs font-medium">$</span>
                <div>
                  <p className="text-xs text-[var(--cq-text-secondary)]">Check Size</p>
                  <p className="text-sm font-medium">$5M - $25M</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--cq-button-primary)]" />
                <div>
                  <p className="text-xs text-[var(--cq-text-secondary)]">Verified Contacts</p>
                  <p className="text-sm font-medium text-[var(--cq-button-primary)]">3 contacts with emails</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Workflow Outcome Section - shows what happens after finding LPs
function WorkflowOutcome() {
  return (
    <div className="max-w-3xl mx-auto pt-16">
      <SectionHeader
        badge="What's next"
        title="From match to meeting"
        description="Once you find the right LPs, take action immediately"
        centered
        className="mb-8"
      />

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
        {/* Step 1: Found */}
        <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
          <div className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center">
            <Database className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium">234 matches</p>
            <p className="text-xs text-[var(--cq-text-secondary)]">Found in 30 seconds</p>
          </div>
        </div>

        <ArrowRight className="w-5 h-5 text-[var(--cq-text-secondary)] hidden sm:block" />
        <div className="h-5 w-px bg-[var(--cq-stroke-primary)] sm:hidden" />

        {/* Step 2: Export */}
        <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
          <div className="w-8 h-8 rounded-full bg-[var(--cq-surface-secondary)] flex items-center justify-center">
            <Download className="w-4 h-4 text-[var(--cq-text-primary)]" />
          </div>
          <div>
            <p className="text-sm font-medium">Export to CSV</p>
            <p className="text-xs text-[var(--cq-text-secondary)]">Or sync to your CRM</p>
          </div>
        </div>

        <ArrowRight className="w-5 h-5 text-[var(--cq-text-secondary)] hidden sm:block" />
        <div className="h-5 w-px bg-[var(--cq-stroke-primary)] sm:hidden" />

        {/* Step 3: Outreach */}
        <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[var(--cq-button-primary)] bg-[var(--cq-badge-blue)]">
          <div className="w-8 h-8 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center">
            <Send className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--cq-button-primary)]">Start outreach</p>
            <p className="text-xs text-[var(--cq-text-secondary)]">With context intact</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LPDatabaseV2Page() {
  return (
    <ProductFeatureLayoutV2
      badgeIcon={Database}
      badgeText="LP Database"
      title="150K+ LPs. Verified emails. Always fresh."
      description="Find investors who match your mandate, strategy, and check size—then reach out directly. Built by fund managers who use this for our own raises."
      heroImage="/firms.png"
      howItWorks={howItWorks}
      trustStrip="150K+ profiles • 95%+ email accuracy • 2,000+ added weekly"
      previewSection={
        <>
          <SampleLPPreview />
          <WorkflowOutcome />
          <FounderCredibility />
        </>
      }
      faqItems={faqItems}
      ctaTitle="Start finding LPs today"
    />
  )
}
