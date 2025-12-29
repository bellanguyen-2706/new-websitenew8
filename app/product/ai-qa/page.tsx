"use client"

import {
  ProductFeatureLayout,
  PainPoint,
  HowItWorksStep,
  Capability,
  WorkflowIntegration,
  Testimonial,
} from "@/components/product-feature-layout"
import { MessageCircle, FileSearch, FolderLock, History, Share, RefreshCcw, ShieldCheck } from "lucide-react"

const painPoints: PainPoint[] = [
  { title: "Repeated questions", description: "The same 'where is this?' comes up across LPs and cycles." },
  { title: "Answers aren't source-linked", description: "Responses live in email, not tied to the underlying document." },
  { title: "Knowledge isn't reusable", description: "Q&A doesn't compound—teams re-explain the same points every raise." },
  { title: "Response time stalls momentum", description: "Delays push meetings out and slow stage progression." },
  { title: "Context gets lost", description: "New team members can't see what was asked, answered, and accepted." },
  { title: "Hard to stay controlled", description: "Sharing answers can accidentally expose the wrong material or version." },
]

const howItWorks: HowItWorksStep[] = [
  { step: "1", title: "Connect Q&A to your Data Room", description: "Point AI Q&A at the exact folders and documents you want it to use." },
  { step: "2", title: "Ask a diligence question", description: "Get a direct answer with citations back to specific documents and sections." },
  { step: "3", title: "Package the response for sharing", description: "Share an answer (and its sources) with the right LP—without forwarding raw threads." },
  { step: "4", title: "Keep an audit-ready record", description: "Track what was asked, what was answered, and what sources were referenced." },
]

const capabilities: Capability[] = [
  { title: "Source-linked answers", description: "Every response references the underlying documents so teams can verify fast.", icon: FileSearch },
  { title: "Scoped access by room and folder", description: "Limit Q&A to approved materials to keep answers aligned with what's been shared.", icon: FolderLock },
  { title: "Reusable Q&A history", description: "Keep prior questions and answers tied to the deal and LP timeline for repeatability.", icon: History },
  { title: "Shareable responses", description: "Send answers in a controlled format—without copy/pasting across email threads.", icon: Share },
  { title: "Version-aware clarity", description: "Keep answers aligned to the current document set to reduce version confusion.", icon: RefreshCcw },
  { title: "Permission-aligned delivery", description: "Ensure LPs only see answers based on materials they're allowed to access.", icon: ShieldCheck },
]

const workflowIntegration: WorkflowIntegration = {
  before: [
    "Share materials through Data Room, with the right permissions and NDA gating.",
  ],
  after: [
    "Move qualified LPs into NDA Signing, then track Commitment and follow through in LP Portal.",
  ],
}

const testimonial: Testimonial = {
  quote: "AI Q&A cut the back-and-forth during diligence. The citations made answers easy to trust, and our team stayed consistent across LPs.",
  author: "Head of Investor Relations",
  role: "Head of Investor Relations",
  company: "Infrastructure Fund",
  avatarInitial: "H",
}

export default function AIQAPage() {
  return (
    <ProductFeatureLayout
      badgeIcon={MessageCircle}
      badgeText="AI Q&A"
      title="Answer diligence questions instantly—with citations"
      description="Ground every response in your data room, keep answers controlled, and stop repeating the same threads across LPs."
      heroImage="/ask-ai.png"
      painPoints={painPoints}
      painPointsDescription="The same questions get answered in different threads, with no source trail—and response time becomes a bottleneck."
      howItWorks={howItWorks}
      capabilities={capabilities}
      workflowIntegration={workflowIntegration}
      testimonial={testimonial}
      ctaTitle="Stop email threads—start trusted answers with citations"
      ctaDescription="Deploy AI Q&A to handle diligence questions fast, with sources and permissions baked in."
    />
  )
}
