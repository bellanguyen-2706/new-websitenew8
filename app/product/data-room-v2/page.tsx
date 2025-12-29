"use client"

import {
  ProductFeatureLayoutV2,
  HowItWorksStep,
  Capability,
} from "@/components/product-feature-layout-v2"
import { FolderLock, RefreshCcw, ShieldCheck, LockKeyhole, Eye } from "lucide-react"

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
]

export default function DataRoomPageV2() {
  return (
    <ProductFeatureLayoutV2
      badgeIcon={FolderLock}
      badgeText="Data Room"
      title="Control access, versions, and NDAs in one secure room"
      description="Secure data rooms with LP-level permissions, NDA gating, and audit trails—so diligence stays clean and controlled."
      heroImage="/data-room.png"
      howItWorks={howItWorks}
      capabilities={capabilities}
      ctaTitle="Ready to secure your data room?"
      ctaDescription="Start free. Set up your first room in minutes."
    />
  )
}
