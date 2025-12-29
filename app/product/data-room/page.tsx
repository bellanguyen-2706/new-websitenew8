"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { FolderLock, RefreshCcw, ShieldCheck, Layers, LockKeyhole, Eye, FileCheck2 } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Links get forwarded", description: "You lose control once materials leave the original thread." },
  { title: "Versions drift", description: "LPs see different decks depending on who sent them." },
  { title: "NDA gating is manual", description: "Teams chase signatures before sharing the right folder." },
  { title: "No clean access trail", description: "It's hard to prove what was shared, viewed, and when." },
  { title: "Permissions don't scale", description: "Investor-by-investor access rules are hard to maintain in shared drives." },
  { title: "Diligence gets fragmented", description: "Requests, uploads, and follow-ups scatter across email threads." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Create a fundraising room", description: "Organize materials by stage (teaser, deck, DDQ, financials, legal)." },
  { step: "2", title: "Set LP-level access", description: "Assign permissions by investor, group, or role—down to folders and files." },
  { step: "3", title: "Gate sensitive folders with an NDA", description: "Require signed NDAs before revealing specific documents." },
  { step: "4", title: "Track access and activity", description: "See who viewed what, and keep an audit-ready record tied to the LP timeline." },
]

const capabilities: Capability[] = [
  { title: "Granular permissions", description: "Control access by LP, team member, or role—down to folders and files.", icon: ShieldCheck },
  { title: "NDA-based gating", description: "Require signed NDAs before granting access to sensitive materials.", icon: LockKeyhole },
  { title: "Access history and audit trail", description: "Track views and activity with a record tied to the investor timeline.", icon: Eye },
  { title: "Version control by design", description: "Maintain one controlled set of materials so the right deck stays in circulation.", icon: RefreshCcw },
  { title: "Structured diligence library", description: "Keep DDQs, financials, and legal docs organized for fast, consistent review.", icon: Layers },
  { title: "Investor-specific views", description: "Tailor what each LP sees without duplicating files.", icon: FileCheck2 },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Move qualified LPs from Cold Email into diligence with the right context and owners.",
  ],
  after: [
    "Use AI Q&A to handle document questions, then progress to NDA Signing and Commitment tracking.",
  ],
}

const testimonial: Testimonial = {
  quote: "We finally had control over what each LP saw. The access history reduced back-and-forth and kept diligence clean.",
  author: "Head of Investor Relations",
  role: "Head of Investor Relations",
  company: "Venture Capital Fund",
  avatarInitial: "H",
}

export default function DataRoomPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={FolderLock}
      badgeText="Data Room"
      title="Control access, versions, and NDAs in one secure room"
      description="Branded, secure data rooms with LP-level permissions, NDA gating, and audit trails—so diligence stays clean and controlled."
      heroImage="/data-room.png"
      painPoints={painPoints}
      painPointsDescription="Decks and diligence docs get emailed, duplicated, and forwarded—so control breaks and the access trail disappears."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Keep every deck and doc controlled—end to end"
      ctaDescription="Launch a secure, branded data room with NDA gating, audit trails, and LP-level permissions."
    />
  )
}
