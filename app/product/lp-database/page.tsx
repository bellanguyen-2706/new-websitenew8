"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { Database, Search, ListChecks, Tag, Bookmark, FolderOpen, Share } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Lists go stale", description: "LP data lives in spreadsheets that don't stay current across raises." },
  { title: "Fit is hard to prove", description: "Mandate notes and 'why this LP' context get lost in personal docs and threads." },
  { title: "Segmentation breaks", description: "Fund I vs Fund II targeting, check size bands, and geo splits require manual rebuilds." },
  { title: "Outreach hits the wrong LPs", description: "Teams waste cycles emailing allocators who will never be a mandate fit." },
  { title: "Ownership isn't clear", description: "Relationship history, warm paths, and who owns follow-ups aren't tracked consistently." },
  { title: "No clean handoff", description: "Targets don't flow cleanly into outreach and pipeline—so execution slows before it starts." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Define your ICP filters", description: "Set mandate, strategy, geography, check size, and investor type." },
  { step: "2", title: "Review profiles and capture fit notes", description: "Log why an LP is a fit, what to avoid, and who owns the relationship." },
  { step: "3", title: "Build and save target lists", description: "Create segments for Fund I vs Fund II, region splits, or ticket ranges." },
  { step: "4", title: "Hand off to outreach", description: "Push targets into your pipeline with owners and next steps." },
]

const capabilities: Capability[] = [
  { title: "Mandate-fit filtering", description: "Filter LPs by strategy, geography, investor type, and check size to match your fund's mandate.", icon: Search },
  { title: "Structured LP profiles", description: "Capture fit signals, constraints, notes, and relationship context in a consistent profile format.", icon: ListChecks },
  { title: "Tags and segmentation", description: "Tag LPs and build segments for prioritization and repeatable targeting across raises.", icon: Tag },
  { title: "Ownership and activity history", description: "Track who owns the relationship and keep touchpoints tied to the LP record.", icon: Bookmark },
  { title: "Saved target lists", description: "Save lists for Fund I vs Fund II, regions, or ticket bands—ready to reuse and refine.", icon: FolderOpen },
  { title: "Handoff to outreach", description: "Move targets into outreach with owners and next steps, without reformatting spreadsheets.", icon: Share },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Managers send materials via email → lost context.",
    "Diligence notes live in separate docs → no single truth.",
    "Approvals happen in Slack → no compliance trail.",
  ],
  after: [
    "All manager data sits in one structured record.",
    "Diligence Q&A + tasks are centralized and accountable.",
    "Approvals and outputs are exportable + audit-friendly.",
  ],
}

const testimonial: Testimonial = {
  quote: "We stopped rebuilding target lists every quarter. The LP Database keeps fit notes and segmentation clean, so outreach stays focused.",
  author: "Jenna Wells",
  role: "Partner",
  company: "Northwind Capital",
  avatarInitial: "J",
}

export default function LPDatabasePage() {
  return (
    <ProductFeatureLayout
      badgeIcon={Database}
      badgeText="LP Database"
      title="Find the right LPs and keep them conversion-ready"
      description="A live, structured LP database with mandate-fit scoring, segments, and handoff to outreach—built to keep your lists fresh and focused."
      heroImage="/firms.png"
      painPoints={painPoints}
      painPointsDescription="Fundraising and diligence live across inboxes, spreadsheets, and disconnected tools—slowing execution and increasing risk."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Ready to level up your LP targeting?"
      ctaDescription="Keep mandates fresh, segments clean, and outreach focused with CQ's LP Database."
    />
  )
}
