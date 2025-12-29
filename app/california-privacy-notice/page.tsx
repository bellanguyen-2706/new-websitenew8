"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "personal-information", title: "Personal Information We Collect", level: 1 },
  { id: "use-of-information", title: "How We Use Personal Information", level: 1 },
  { id: "disclosure", title: "Disclosure of Personal Information", level: 1 },
  { id: "sale", title: "Sale of Personal Information", level: 1 },
  { id: "rights", title: "Your Rights Under the CCPA/CPRA", level: 1 },
  { id: "exercise-rights", title: "How to Exercise Your Rights", level: 1 },
  { id: "response", title: "Response Timing and Format", level: 1 },
  { id: "changes", title: "Changes to This Notice", level: 1 },
  { id: "contact", title: "Contact Information", level: 1 },
]

export default function CaliforniaPrivacyNoticePage() {
  const [activeSection, setActiveSection] = useState("overview")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-100px 0px -66% 0px" }
    )

    tableOfContents.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* Hero */}
      <section className="relative py-16 md:py-20 bg-[var(--cq-surface-secondary)]/30 border-b border-[var(--cq-stroke-primary)]">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-6">
            <Link href="/" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/privacy-policy" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Privacy Policy
            </Link>
            <span>/</span>
            <span className="text-[var(--cq-text-primary)]">California Privacy Notice</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            Legal
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">California Privacy Notice</h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl">
            This Notice supplements the Renn Labs Data Privacy Agreement and applies solely to California consumers. It
            outlines how we handle personal information under the CCPA/CPRA and the rights afforded to California
            residents.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_280px] gap-12">
          {/* Main Content */}
          <article className="max-w-none">
            <section id="overview" className="scroll-mt-24 mb-16">
              <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                For purposes of this Notice, “personal information” has the meaning given in the CCPA/CPRA but does not
                include information exempted from the scope of the CCPA/CPRA.
              </p>
            </section>

            <section id="personal-information" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                1. Personal Information We Collect
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-6">
                We have collected the following categories of personal information from consumers within the last twelve
                (12) months:
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "A. Identifiers",
                    desc: "Names, email addresses, postal addresses, phone numbers, unique personal identifiers, online identifiers, and Internet Protocol addresses.",
                  },
                  {
                    label: "B. California Customer Records Categories",
                    desc: "Names, addresses, telephone numbers, credit card numbers, debit card numbers, or other financial information.",
                  },
                  {
                    label: "C. Protected Classification Characteristics",
                    desc: "Not collected by us; includes traits such as age (40+), race, color, ancestry, national origin, citizenship, religion/creed, marital status, medical condition, disability, sex/gender, sexual orientation, veteran or military status, genetic information.",
                  },
                  {
                    label: "D. Commercial Information",
                    desc: "Records of personal property, products or services purchased, obtained, or considered, as well as purchasing or consuming histories or tendencies.",
                  },
                  {
                    label: "E. Biometric Information",
                    desc: "Not collected by us; includes genetic, physiological, behavioral, and biological characteristics (e.g., fingerprints, faceprints, voiceprints, iris/retina scans).",
                  },
                  {
                    label: "F. Internet or Other Similar Network Activity",
                    desc: "Browsing history, search history, and information on a consumer’s interaction with a website, application, or advertisement.",
                  },
                  {
                    label: "G. Geolocation Data",
                    desc: "Physical location or movement data.",
                  },
                  {
                    label: "H. Sensory Data",
                    desc: "Not collected by us; includes audio, electronic, visual, thermal, olfactory, or similar information.",
                  },
                  {
                    label: "I. Professional or Employment-Related Information",
                    desc: "Current or past job history or performance evaluations.",
                  },
                  {
                    label: "J. Non-Public Education Information",
                    desc: "Not collected by us; includes education records directly related to a student maintained by an educational institution or party acting on its behalf.",
                  },
                  {
                    label: "K. Inferences Drawn from Other Personal Information",
                    desc: "Profiles reflecting a person’s preferences, characteristics, psychological trends, predispositions, behavior, attitudes, intelligence, abilities, and aptitudes.",
                  },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <p className="font-semibold mb-1">{item.label}</p>
                    <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="use-of-information" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                2. How We Use Personal Information
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-4">
                We use the personal information we collect for the business purposes disclosed within our Data Privacy
                Agreement. These business purposes include:
              </p>
              <ul className="space-y-3">
                {[
                  "Providing our services",
                  "Customer support and communication",
                  "Marketing and advertising our products and services",
                  "Improving our services and developing new features",
                  "Security and fraud prevention",
                  "Compliance with legal obligations",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="disclosure" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                3. Disclosure of Personal Information
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-4">
                We may disclose your personal information to a third party for a business purpose. In the past twelve
                (12) months, we have disclosed personal information for business purposes to the following categories of
                third parties:
              </p>
              <ul className="space-y-3">
                {["Service providers", "Business partners", "Affiliated companies"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="sale" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                4. Sale of Personal Information
              </h2>
              <p className="text-[var(--cq-text-secondary)]">
                Renn Labs does not sell personal information as defined under the CCPA/CPRA.
              </p>
            </section>

            <section id="rights" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                5. Your Rights Under the CCPA/CPRA
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-4">As a California resident, you have the following rights:</p>
              <ul className="space-y-3">
                {[
                  "Right to Know",
                  "Right to Delete",
                  "Right to Correct",
                  "Right to Opt-Out of Sale/Sharing",
                  "Right to Limit Use and Disclosure of Sensitive Personal Information",
                  "Right to Non-Discrimination",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="exercise-rights" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                6. How to Exercise Your Rights
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-4">
                To exercise your rights described above, please submit a verifiable consumer request to us by either:
              </p>
              <ul className="space-y-3 mb-4">
                {[
                  "Emailing us at dataprivacy@rennlabs.com",
                  "Visiting capq.ai",
                  "Only you, or someone legally authorized to act on your behalf, may make a verifiable consumer request related to your personal information.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section id="response" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                7. Response Timing and Format
              </h2>
              <p className="text-[var(--cq-text-secondary)]">
                We endeavor to respond to a verifiable consumer request within forty-five (45) days of its receipt. If we
                require more time (up to 90 days), we will inform you of the reason and extension period in writing.
              </p>
            </section>

            <section id="changes" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                8. Changes to This California Privacy Notice
              </h2>
              <p className="text-[var(--cq-text-secondary)]">
                We reserve the right to amend this Notice at our discretion and at any time. When we make changes, we will
                post the updated Notice on our website and update the Notice’s effective date.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                9. Contact Information
              </h2>
              <p className="text-[var(--cq-text-secondary)] mb-4">
                If you have any questions or comments about this Notice, our Data Privacy Agreement, the ways in which we
                collect and use your personal information, your choices and rights regarding such use, or wish to exercise
                your rights under California law, please contact us at:
              </p>
              <ul className="space-y-2 text-[var(--cq-text-secondary)]">
                <li>Email: <a className="text-[var(--cq-text-link)] hover:underline" href="mailto:dataprivacy@rennlabs.com">dataprivacy@rennlabs.com</a></li>
                <li>Website: <a className="text-[var(--cq-text-link)] hover:underline" href="https://capq.ai">capq.ai</a></li>
                <li>Postal Address: Renn Labs LLC, 901 Yamato Rd., Ste 260, Boca Raton, FL 33431</li>
              </ul>
            </section>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                    Contents
                  </h3>
                </div>
                <nav className="space-y-2 text-sm">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        activeSection === item.id
                          ? "bg-[var(--cq-surface-secondary)] text-[var(--cq-text-primary)]"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </main>
  )
}
