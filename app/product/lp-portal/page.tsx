"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { Users, ShieldCheck, Share, FileSearch, History, LayoutDashboard, Eye } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Materials get stale", description: "LPs ask for decks already shared because there's no single destination." },
  { title: "Links scattered across threads", description: "Each update triggers new emails instead of a central hub." },
  { title: "Access is inconsistent", description: "Some LPs see too much, others too little—permissions drift over time." },
  { title: "Engagement is invisible", description: "You don't know what LPs actually viewed or when." },
  { title: "Updates are hard to track", description: "Teams can't see what was shared with which LP and when." },
  { title: "Branding is inconsistent", description: "Materials are shared via email attachments instead of a polished experience." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Create the portal experience", description: "Set the core materials and the update structure you want LPs to see." },
  { step: "2", title: "Control access by LP", description: "Grant portal access based on investor status, stage, or NDA rules." },
  { step: "3", title: "Publish updates and share materials", description: "Post updates and attach the right documents without re-sending links each time." },
  { step: "4", title: "Track engagement and history", description: "Keep a record of what was shared and accessed, tied to the LP timeline." },
]

const capabilities: Capability[] = [
  { title: "LP-facing destination", description: "Give LPs a single place to find updates, materials, and the latest narrative.", icon: LayoutDashboard },
  { title: "Controlled access by investor", description: "Manage who sees what based on stage, NDA status, or permissions.", icon: ShieldCheck },
  { title: "Update publishing", description: "Post updates without rebuilding emails or re-sharing links across threads.", icon: Share },
  { title: "Materials tied to the Data Room", description: "Keep portal documents governed under the same control and version set.", icon: FileSearch },
  { title: "History by LP", description: "Maintain a clean record of updates sent and materials shared per investor.", icon: History },
  { title: "Engagement visibility", description: "See which updates and materials were accessed to guide follow-ups.", icon: Eye },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Gate access through NDA Signing and share diligence materials in the Data Room.",
  ],
  after: [
    "Track progression to Commitment and keep post-close communications structured.",
  ],
}

const testimonial: Testimonial = {
  quote: "LPs stopped asking for the latest deck. The portal kept materials current, and our team had a clean history of what was shared.",
  author: "Head of Investor Relations",
  role: "Head of Investor Relations",
  company: "Multi-Strategy Fund",
  avatarInitial: "H",
}

export default function LPPortalPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={Users}
      badgeText="LP Portal"
      title="Deliver a branded, controlled experience for every LP"
      description="Share updates, control access, and keep a clean record of what each LP sees—without chasing threads or resending links."
      heroImage="/my-deal.png"
      painPoints={painPoints}
      painPointsDescription="Materials get shared across threads with no central destination—so updates are inconsistent and visibility is lost."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Give LPs a clean, branded destination for every raise"
      ctaDescription="Control what each LP sees, keep updates current, and track engagement without email threads."
    />
  )
}
