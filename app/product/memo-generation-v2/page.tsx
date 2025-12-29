"use client"

import {
  ProductFeatureLayoutV2,
  HowItWorksStep,
  Capability,
} from "@/components/product-feature-layout-v2"
import { FileText, Sparkles, Clock, Target, Layers } from "lucide-react"

const howItWorks: HowItWorksStep[] = [
  {
    step: "1",
    title: "Input deal information",
    description: "Enter basic deal details or upload existing documents. AI extracts and organizes key information.",
  },
  {
    step: "2",
    title: "Select memo type",
    description: "Choose from screening memo, investment committee memo, or custom format.",
  },
  {
    step: "3",
    title: "Generate draft",
    description: "AI creates a first draft based on your inputs and your firm's style.",
  },
  {
    step: "4",
    title: "Refine and export",
    description: "Review, make edits, and export in your preferred format.",
  },
]

const capabilities: Capability[] = [
  {
    title: "AI-powered generation",
    description: "Generate comprehensive investment memos tailored to your firm's style and requirements.",
    icon: Sparkles,
  },
  {
    title: "Save hours of work",
    description: "What used to take 4-6 hours now takes minutes. Focus your time on analysis.",
    icon: Clock,
  },
  {
    title: "Consistent quality",
    description: "Maintain consistent memo quality across your team with AI that learns your standards.",
    icon: Target,
  },
  {
    title: "Multiple formats",
    description: "Generate memos in various formats - from quick one-pagers to detailed deep-dives.",
    icon: Layers,
  },
]

export default function MemoGenerationV2Page() {
  return (
    <ProductFeatureLayoutV2
      badgeIcon={FileText}
      badgeText="Memo Generation"
      title="Generate investment memos in minutes"
      description="Transform hours of memo writing into minutes. AI creates institutional-quality investment memos that match your firm's style."
      heroImage="/memo.png"
      howItWorks={howItWorks}
      capabilities={capabilities}
      ctaTitle="Ready to speed up memo creation?"
      ctaDescription="Start free. Generate your first memo in minutes."
    />
  )
}
