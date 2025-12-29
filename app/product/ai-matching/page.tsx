"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { Target, List, Search, Send, MessageSquare, FolderOpen } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Fit lives in heads", description: "Prioritization depends on one person's memory of mandates and history." },
  { title: "No ranking signal", description: "Lists aren't ordered by probability of fit—so outreach starts blind." },
  { title: "Criteria isn't consistent", description: "Strategy, check size, and geography get applied differently across the team." },
  { title: "Weak 'why now'", description: "You can't quickly articulate why an LP fits this fund and this raise." },
  { title: "Over-emailing happens", description: "Teams spend cycles on LPs that will never clear mandate filters." },
  { title: "Hard to iterate", description: "Lessons from outreach don't feed back into the targeting model." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Define your fund profile", description: "Set strategy, geography, check size, sector exposure, and constraints." },
  { step: "2", title: "Generate match scores", description: "AI ranks LPs against your profile and surfaces top candidates first." },
  { step: "3", title: "Review the 'why'", description: "See what drove the score (mandate alignment, ticket fit, exposure) for internal review." },
  { step: "4", title: "Save and hand off to outreach", description: "Turn top matches into segments with owners and next steps." },
]

const capabilities: Capability[] = [
  { title: "Explainable match scoring", description: "Rank LPs by fit and show what drove the score.", icon: Target },
  { title: "Custom fund criteria", description: "Apply your strategy, check size, geography, and constraints consistently.", icon: List },
  { title: "Shortlists and segments", description: "Save top matches into lists your team can run outreach against.", icon: FolderOpen },
  { title: "Fit notes and feedback loop", description: "Capture outcomes and refine targeting based on what worked.", icon: MessageSquare },
  { title: "Filter + rank controls", description: "Combine hard filters with scoring to keep the list actionable.", icon: Search },
  { title: "Handoff to outreach", description: "Move ranked LPs into pipeline with owners and next steps.", icon: Send },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Build an initial target universe in LP Database (and capture fit constraints).",
  ],
  after: [
    "Launch sequences in Cold Email, track responses, and push interested LPs into Data Room.",
  ],
}

const testimonial: Testimonial = {
  quote: "We stopped debating who to email first. AI Matching gave us a ranked list with clear rationale, and outreach became a repeatable motion.",
  author: "Managing Partner",
  role: "Managing Partner",
  company: "Growth Equity Fund",
  avatarInitial: "M",
}

export default function AIMatchingPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={Target}
      badgeText="AI Matching"
      title="Rank the right LPs with explainable AI matching"
      description="Score and rank LPs by mandate fit, see why they're a match, and move prioritized targets straight into outreach."
      heroImage="/matching.png"
      painPoints={painPoints}
      painPointsDescription="Targeting is manual and inconsistent—so outreach starts blind and doesn't improve over time."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Ready to rank the right LPs?"
      ctaDescription="Generate explainable match scores and move the best-fit LPs into outreach faster."
    />
  )
}
