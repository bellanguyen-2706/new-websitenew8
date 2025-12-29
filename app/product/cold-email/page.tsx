"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { Mail, Send, MessageSquare, ClipboardList, Filter, List, FolderOpen } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Personalization doesn't scale", description: "Teams default to generic copy because research and writing take too long." },
  { title: "Follow-ups slip", description: "'Next step' tracking lives in spreadsheets and calendar reminders." },
  { title: "Messaging drifts", description: "Different people send different claims, decks, and positioning." },
  { title: "No clean stage movement", description: "Replies don't reliably update pipeline stages and ownership." },
  { title: "Context gets lost", description: "Fit notes and prior touches aren't visible when you write." },
  { title: "Hard to learn", description: "Outcomes aren't tied back to segments, so targeting doesn't improve." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Start from a ranked target list", description: "Select a segment from LP Database / AI Matching with owners assigned." },
  { step: "2", title: "Build a sequence", description: "Choose a multi-step cadence and define what triggers follow-ups." },
  { step: "3", title: "Personalize at scale", description: "Generate LP-specific first drafts using fit signals and notes—then approve before sending." },
  { step: "4", title: "Track replies and move pipeline", description: "Log touchpoints, set next steps, and move LPs through stages as they engage." },
]

const capabilities: Capability[] = [
  { title: "Sequence builder", description: "Create multi-step cadences with clear timing and ownership.", icon: List },
  { title: "Personalization from LP context", description: "Use fit signals, tags, and notes to tailor messaging without rewriting from scratch.", icon: MessageSquare },
  { title: "Approval-ready drafts", description: "Review and edit before sending to keep tone, claims, and positioning consistent.", icon: ClipboardList },
  { title: "Reply and touchpoint tracking", description: "Keep outreach history tied to the LP record for clean handoffs and continuity.", icon: FolderOpen },
  { title: "Pipeline stage updates", description: "Move LPs through stages with clear next steps and accountability.", icon: Filter },
  { title: "Segments and performance by list", description: "See what works by segment so targeting and messaging improve over time.", icon: Send },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Build your universe in LP Database and prioritize in AI Matching.",
  ],
  after: [
    "Share materials via Data Room, handle diligence with AI Q&A, then move to NDA Signing and Commitment tracking.",
  ],
}

const testimonial: Testimonial = {
  quote: "We run outreach from one system now. Personalization is faster, follow-ups don't slip, and the pipeline stays clean.",
  author: "Head of Investor Relations",
  role: "Head of Investor Relations",
  company: "Private Equity Fund",
  avatarInitial: "H",
}

export default function ColdEmailPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={Mail}
      badgeText="Cold Email"
      title="Launch targeted outreach with explainable AI"
      description="Build sequences, personalize from LP context, and keep replies tied to pipeline stages—so outreach scales without losing control."
      heroImage="/contact.jpg"
      painPoints={painPoints}
      painPointsDescription="Sequences live in inboxes and spreadsheets—so messaging drifts, follow-ups slip, and pipeline hygiene breaks."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Launch outreach your team can repeat each raise"
      ctaDescription="Try Cold Email free, then keep what you need on Free or see the full platform."
    />
  )
}
