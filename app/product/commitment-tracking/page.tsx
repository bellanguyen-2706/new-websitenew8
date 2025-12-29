"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { LineChart, ClipboardList, CalendarClock, ClipboardCheck, LockKeyhole, ShieldCheck } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Soft vs hard is unclear", description: "Teams can't quickly separate signals from signed commitments." },
  { title: "Conditions get lost", description: "Side letters, docs, and approvals aren't tracked consistently by LP." },
  { title: "Forecasting is noisy", description: "Close projections rely on stale rows and subjective updates." },
  { title: "Ownership breaks late", description: "It's unclear who is driving the next step for each allocator." },
  { title: "Timeline slips", description: "Final asks and follow-ups fall through without structured reminders." },
  { title: "History is hard to audit", description: "Post-close, it's hard to reconstruct what was agreed and when." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Set the commitment stages", description: "Define statuses like soft-circled, conditional, verbal, docs out, hard commit." },
  { step: "2", title: "Log commitment details by LP", description: "Capture amount, probability, conditions, and target close date tied to the LP record." },
  { step: "3", title: "Track conditions and next steps", description: "Assign owners, create tasks, and keep a running checklist through close." },
  { step: "4", title: "Close and lock the record", description: "Mark closes, maintain the timeline, and keep supporting docs linked for reporting." },
]

const capabilities: Capability[] = [
  { title: "Commitment stages and status", description: "Track soft-circled, conditional, and hard commits with consistent definitions.", icon: LineChart },
  { title: "Commitment details by LP", description: "Store amount, confidence, close date, and notes tied to the investor record.", icon: ClipboardList },
  { title: "Conditions and requirements", description: "Track side-letter terms, documentation, and approvals without losing context.", icon: ClipboardCheck },
  { title: "Ownership and next steps", description: "Assign owners and tasks so close work doesn't stall late in the cycle.", icon: ShieldCheck },
  { title: "Close forecasting view", description: "Roll up commitments by stage to forecast likely close outcomes.", icon: CalendarClock },
  { title: "Audit-ready history", description: "Maintain a clean timeline of updates, changes, and close status by LP.", icon: LockKeyhole },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Run diligence through Data Room and AI Q&A, then gate access via NDA Signing.",
  ],
  after: [
    "Use LP Portal for post-close updates and keep reporting tied to investor history.",
  ],
}

const testimonial: Testimonial = {
  quote: "We stopped arguing over the spreadsheet. Commitment Tracking made soft-circled vs hard commits clear, and close execution became predictable.",
  author: "Managing Partner",
  role: "Managing Partner",
  company: "Growth Equity Fund",
  avatarInitial: "M",
}

export default function CommitmentTrackingPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={LineChart}
      badgeText="Commitment Tracking"
      title="Make close tracking predictable and auditable"
      description="Track soft-circle to hard commitments with clear owners, conditions, and timelines—so forecasting is accurate and handoffs don't break at the finish."
      heroImage="/deal-management.png"
      painPoints={painPoints}
      painPointsDescription="Commitments, conditions, and timelines get tracked manually, so forecasting is noisy and ownership breaks at the finish line."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Forecast confidently and close without chaos"
      ctaDescription="Track every commitment, condition, and deadline in one place—so soft to hard commits stay clear and auditable."
    />
  )
}
