"use client"

import {
  ProductFeatureLayoutV2,
  HowItWorksStep,
  Capability,
} from "@/components/product-feature-layout-v2"
import { Search, FileSearch, Target, ClipboardCheck, LineChart } from "lucide-react"

const howItWorks: HowItWorksStep[] = [
  {
    step: "1",
    title: "Upload your documents",
    description: "Import data room contents, financial statements, legal docs, and any relevant materials.",
  },
  {
    step: "2",
    title: "AI analyzes everything",
    description: "Our AI reads through documents, extracts key data points, and identifies areas requiring attention.",
  },
  {
    step: "3",
    title: "Review flagged items",
    description: "See potential risks and areas needing deeper investigation, organized by category.",
  },
  {
    step: "4",
    title: "Export findings",
    description: "Get a comprehensive report with findings and recommended next steps.",
  },
]

const capabilities: Capability[] = [
  {
    title: "Automated document analysis",
    description: "AI reads and extracts key information from financial statements, legal documents, and data room files.",
    icon: FileSearch,
  },
  {
    title: "Risk identification",
    description: "Automatically flag potential red flags and areas requiring deeper investigation.",
    icon: Target,
  },
  {
    title: "Customizable checklists",
    description: "Create and manage due diligence checklists tailored to your firm's standards.",
    icon: ClipboardCheck,
  },
  {
    title: "Financial analysis",
    description: "Automated financial modeling with AI-powered insights on trends and anomalies.",
    icon: LineChart,
  },
]

export default function DueDiligenceV2Page() {
  return (
    <ProductFeatureLayoutV2
      badgeIcon={Search}
      badgeText="Due Diligence"
      title="AI-powered due diligence insights"
      description="Let AI handle the heavy lifting. Analyze documents, identify risks, and complete due diligence faster."
      heroImage="/duediligence.png"
      howItWorks={howItWorks}
      capabilities={capabilities}
      ctaTitle="Ready to streamline due diligence?"
      ctaDescription="Start free. Upload your first documents in minutes."
    />
  )
}
