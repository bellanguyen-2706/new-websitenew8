"use client"

import {
  ProductFeatureLayoutV2,
  HowItWorksStep,
  Capability,
} from "@/components/product-feature-layout-v2"
import { FileSignature, Clock4, RefreshCcw, LockKeyhole } from "lucide-react"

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
]

export default function NDASigningPageV2() {
  return (
    <ProductFeatureLayoutV2
      badgeIcon={FileSignature}
      badgeText="NDA Signing"
      title="Automate NDAs and gate access with confidence"
      description="Send NDAs fast, track status in one view, and open data room access automatically once signatures are in—no more email chasing."
      heroImage="/nda-setting.png"
      howItWorks={howItWorks}
      capabilities={capabilities}
      ctaTitle="Ready to automate NDA workflows?"
      ctaDescription="Start free. Send your first NDA in minutes."
    />
  )
}
