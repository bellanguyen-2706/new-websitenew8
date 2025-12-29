"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { FileSignature, Clock4, RefreshCcw, LockKeyhole, FolderLock, ShieldCheck } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Manual chasing", description: "Teams follow up across threads to get signatures back." },
  { title: "Status is unclear", description: "No single view of pending, signed, and expired NDAs by LP." },
  { title: "Premature sharing risk", description: "Sensitive docs get sent before the NDA is executed." },
  { title: "Wrong version risk", description: "Different NDA templates circulate across contacts and cycles." },
  { title: "Weak audit trail", description: "It's hard to prove who signed what, and when." },
  { title: "Poor handoff internally", description: "Ops, IR, and deal teams can't see the same NDA state in real time." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Choose the NDA template", description: "Select the right template for the raise or investor type." },
  { step: "2", title: "Send for signature to the right contacts", description: "Route the NDA to the LP contact(s) tied to the investor record." },
  { step: "3", title: "Track status and follow-ups", description: "See pending vs signed at a glance, with reminders tied to ownership." },
  { step: "4", title: "Gate document access automatically", description: "Unlock Data Room folders only after the NDA is signed." },
]

const capabilities: Capability[] = [
  { title: "NDA requests tied to LP records", description: "Keep every request linked to the investor, contacts, and timeline.", icon: FileSignature },
  { title: "Status tracking in one view", description: "See pending, signed, and completed NDAs without searching inbox threads.", icon: Clock4 },
  { title: "Template consistency", description: "Standardize which NDA version is used for a given raise or workflow.", icon: RefreshCcw },
  { title: "Access gating rules", description: "Control when sensitive folders and files become visible based on signature status.", icon: LockKeyhole },
  { title: "Signed NDA storage", description: "Store executed NDAs alongside the deal record for fast retrieval.", icon: FolderLock },
  { title: "Audit-ready history", description: "Maintain a clear record of who signed, when, and what changed.", icon: ShieldCheck },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Share initial materials through Data Room and run AI Q&A for early diligence questions.",
  ],
  after: [
    "Expand access to deeper diligence folders, then move to LP Portal and Commitment tracking.",
  ],
}

const testimonial: Testimonial = {
  quote: "NDA status used to live in email. Now it's tied to the LP record, and the data room access rules keep us consistent.",
  author: "COO",
  role: "COO",
  company: "Real Estate Fund",
  avatarInitial: "C",
}

export default function NDASigningPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={FileSignature}
      badgeText="NDA Signing"
      title="Automate NDAs and gate access with confidence"
      description="Send NDAs fast, track status in one view, and open data room access automatically once signatures are in—no more email chasing."
      heroImage="/nda-setting.png"
      painPoints={painPoints}
      painPointsDescription="Signing happens in email threads—so status is unclear, docs get shared too early, and the record is hard to audit."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Stop chasing NDAs and unlock access automatically"
      ctaDescription="Collect signatures fast, track status in one view, and gate your data room with confidence."
    />
  )
}
