// Master testimonial data - use these exact quotes across all pages
// to ensure consistency (per Gary Tan: "Weave social proof throughout")

export const testimonials = {
  sarahChen: {
    quote:
      "CQ helped us find 40 qualified LPs in our first week. We closed our $35M Fund I in 8 months—half the time we expected.",
    author: "Sarah Chen",
    title: "General Partner",
    company: "Emerge Ventures ($35M Fund I)",
    avatar: "SC",
  },
  michaelTorres: {
    quote:
      "As a solo GP, I needed a platform that could scale with me. CQ's data room and LP portal made us look institutional from day one.",
    author: "Michael Torres",
    title: "Managing Partner",
    company: "Catalyst Capital ($25M Fund I)",
    avatar: "MT",
  },
  jenniferPark: {
    quote:
      "The AI Q&A feature alone has saved me 10+ hours per week. LPs get instant responses grounded in our actual fund docs.",
    author: "Jennifer Park",
    title: "Partner",
    company: "Horizon Fund ($75M Fund II)",
    avatar: "JP",
  },
} as const

// Customer logos for TrustedBy component
export const customerLogos = [
  { name: "Emerge Ventures", initials: "EV" },
  { name: "Catalyst Capital", initials: "CC" },
  { name: "Horizon Fund", initials: "HF" },
  { name: "Apex Partners", initials: "AP" },
  { name: "Northstar VC", initials: "NV" },
] as const

// Standard CTA section props for consistency
export const ctaSectionContent = {
  title: "Ready to raise your next fund?",
  description:
    "Join 300+ fund managers who've streamlined their fundraising with CQ. Start free today.",
  primaryText: "Start free",
  primaryHref: "https://app.capq.ai/home/",
  secondaryText: "Book a demo",
  secondaryHref: "/contact",
} as const
