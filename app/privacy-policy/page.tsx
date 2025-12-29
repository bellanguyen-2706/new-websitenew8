"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  ChevronRight,
  Shield,
  List,
  Clock,
  Database,
  Share2,
  Globe,
  Lock,
  Cookie,
  UserCheck,
  Scale,
  RefreshCw,
  Mail,
  FileCheck,
  Building2,
} from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"

const tableOfContents = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "information-collected", title: "Information We Collect", level: 1 },
  { id: "how-we-use", title: "How We Use Personal Data", level: 1 },
  { id: "how-we-share", title: "How We Share Personal Data", level: 1 },
  { id: "international-transfers", title: "International Transfers", level: 1 },
  { id: "storage-security", title: "Storage & Security", level: 1 },
  { id: "cookies", title: "Cookies & Technologies", level: 1 },
  { id: "your-rights", title: "Your Privacy Rights", level: 1 },
  { id: "california-rights", title: "California Privacy Rights", level: 1 },
  { id: "changes", title: "Changes to This Policy", level: 1 },
  { id: "contact", title: "Contact Us", level: 1 },
]

export default function PrivacyPolicyPage() {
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
      const element = document.getElementById(id)
      if (element) observer.observe(element)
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
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[var(--cq-text-territory)] mb-6">
            <Link href="/" className="hover:text-[var(--cq-text-primary)] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[var(--cq-text-primary)]">Privacy Policy</span>
          </div>

          <Badge variant="secondary" className="mb-4">
            <Shield className="w-3 h-3 mr-1.5" />
            Legal
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed max-w-3xl mb-8">
            Renn Labs LLC and our affiliates (&quot;Renn Labs,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) are committed to protecting your privacy. This agreement applies to personal information collected when you interact with our websites, products, and services, including the CQ Platform.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--cq-text-territory)]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Last updated: January 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <List className="w-4 h-4" />
              <span>11 sections</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_280px] gap-12">
          {/* Main Content */}
          <article className="max-w-none">
            {/* Overview */}
            <section id="overview" className="scroll-mt-24 mb-16">
              <p className="text-lg text-[var(--cq-text-secondary)] leading-relaxed mb-6">
                This Data Privacy Agreement describes how we collect, receive, use, store, share, transfer, and process your Personal Data. It also describes your choices and rights with respect to your Personal Data, including your rights of access and correction.
              </p>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30 mb-6">
                <h3 className="font-semibold mb-4">This policy applies when you:</h3>
                <ul className="space-y-3">
                  {[
                    "Interact with us on our websites or through other channels",
                    "Use our products and services (including the CQ Platform Subscription Service)",
                    "Attend our events or webinars",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                For the purposes of this Data Privacy Agreement, &quot;Personal Data&quot; means any information relating to an identified or identifiable individual. If you do not agree with this Data Privacy Agreement, you should not use our websites, products and services.
              </p>
            </section>

            {/* Information We Collect */}
            <section id="information-collected" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                1. Information We Collect and Process
              </h2>

              <div className="space-y-8">
                {/* Information You Provide */}
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h3 className="font-semibold text-lg mb-4">Information You Provide to Renn Labs</h3>
                  <p className="text-[var(--cq-text-secondary)] mb-4">We collect Personal Data from you when you:</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      "Submit web forms or interact with our websites",
                      "Register for our events or webinars",
                      "Sign up for a Renn Labs account",
                      "Use the CQ Platform Subscription Service",
                      "Provide payment information",
                      "Provide customer testimonials",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Information on Behalf of Customers */}
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h3 className="font-semibold text-lg mb-4">Information We Process on Behalf of Customers</h3>
                  <p className="text-[var(--cq-text-secondary)]">
                    When customers use our CQ Platform, they may collect Personal Data such as names, email addresses, and other contact information. We process this data as a processor under the direction of our customers. Our customers, as data controllers, are responsible for complying with applicable regulations or laws regarding notice, disclosure, and obtaining consent.
                  </p>
                </div>

                {/* Information from Platform Usage */}
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h3 className="font-semibold text-lg mb-4">Information We Collect When You Use the CQ Platform</h3>
                  <div className="space-y-4">
                    {[
                      { label: "Usage Data", desc: "We collect data on how you interact with the CQ Platform." },
                      { label: "Mobile Data", desc: "When you access our services via mobile applications, we collect device information." },
                      { label: "Third-Party Integrations", desc: "We may collect information about integrations you use with the CQ Platform." },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Badge variant="secondary" className="text-xs shrink-0 mt-0.5">{item.label}</Badge>
                        <span className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Information from Other Sources */}
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h3 className="font-semibold text-lg mb-4">Information We Collect From Other Sources</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Renn Labs Partners", desc: "We may receive information about you from our partners." },
                      { label: "Third Parties", desc: "We may receive information from third-party service providers and publicly available sources." },
                      { label: "Log Files", desc: "We collect standard internet log information when you visit our websites or use our services." },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3 text-[var(--cq-text-secondary)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                        <span><strong className="text-foreground">{item.label}:</strong> {item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* How We Use Personal Data */}
            <section id="how-we-use" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                2. How We Use Personal Data
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Communicate with you about our products and services",
                  "Provide and improve our services",
                  "Secure and protect our products and users",
                  "Market and promote our services",
                  "Comply with legal obligations",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* How We Share Personal Data */}
            <section id="how-we-share" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                3. How We Share Personal Data
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">We may share your Personal Data with:</p>

              <div className="space-y-4">
                {[
                  { title: "Service Providers", desc: "To support our websites, products, and services." },
                  { title: "Partners", desc: "To provide you with information or services you've requested." },
                  { title: "For Corporate Events", desc: "In the case of a merger, acquisition, or sale of assets." },
                  { title: "When Required by Law", desc: "To comply with legal obligations or protect our rights." },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* International Transfers */}
            <section id="international-transfers" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                4. International Transfers of Personal Data
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  We may transfer your Personal Data to countries other than your own. We take appropriate safeguards to ensure your Personal Data remains protected in accordance with this Data Privacy Agreement and applicable law.
                </p>
              </div>
            </section>

            {/* Storage & Security */}
            <section id="storage-security" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                5. How We Store and Secure Personal Data
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  We use industry-standard security technologies and procedures to help protect your Personal Data. We retain Personal Data for as long as necessary to provide our services and fulfill the purposes outlined in this Data Privacy Agreement.
                </p>
              </div>
            </section>

            {/* Cookies */}
            <section id="cookies" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                6. Cookies and Similar Technologies
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  We use cookies and similar tracking technologies to collect information about your interactions with our websites and services. For more information, please refer to our Cookie Policy.
                </p>
              </div>
            </section>

            {/* Your Privacy Rights */}
            <section id="your-rights" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                7. Your Privacy Rights and Choices
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                Depending on your location, you may have the following rights regarding your Personal Data:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  "Access, correction, or deletion of your Personal Data",
                  "Objection to or restriction of our processing of your Personal Data",
                  "Data portability",
                  "Withdrawal of consent (where processing is based on consent)",
                  "Lodging a complaint with a data protection authority",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                    <div className="w-2 h-2 rounded-full bg-[var(--cq-text-primary)] mt-2 flex-shrink-0" />
                    <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[var(--cq-badge-blue)] border border-[var(--cq-button-primary)]/20">
                <p className="text-sm text-[var(--cq-text-secondary)]">
                  <strong className="text-foreground">To exercise these rights:</strong> Please contact us at{" "}
                  <a href="mailto:dataprivacy@rennlabs.com" className="text-[var(--cq-text-link)] hover:underline">
                    dataprivacy@rennlabs.com
                  </a>
                </p>
              </div>
            </section>

            {/* California Privacy Rights */}
            <section id="california-rights" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                8. California Privacy Rights
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  California residents may have additional rights under the California Consumer Privacy Act (CCPA). Please refer to our California Privacy Notice for more information.
                </p>
              </div>
            </section>

            {/* Changes */}
            <section id="changes" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                9. Changes to This Data Privacy Agreement
              </h2>

              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <p className="text-[var(--cq-text-secondary)] leading-relaxed">
                  We may update this Data Privacy Agreement from time to time. We will notify you of any significant changes by posting a notice on our website or sending you an email.
                </p>
              </div>
            </section>

            {/* Contact Us */}
            <section id="contact" className="scroll-mt-24 mb-16">
              <h2 className="font-serif text-3xl mb-6 pb-4 border-b border-[var(--cq-stroke-primary)]">
                10. Contact Us
              </h2>

              <p className="text-[var(--cq-text-secondary)] mb-6">
                If you have any questions about this Data Privacy Agreement or our privacy practices, please contact us:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Email</h4>
                  <a href="mailto:dataprivacy@rennlabs.com" className="text-[var(--cq-text-link)] hover:underline">
                    dataprivacy@rennlabs.com
                  </a>
                </div>
                <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                  <h4 className="font-semibold mb-2">Mail</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">
                    Renn Labs LLC<br />
                    901 Yamato Rd., Ste 260<br />
                    Boca Raton, FL 33431
                  </p>
                </div>
              </div>

              {/* Acceptance */}
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]/30">
                <h4 className="font-semibold mb-3">Acceptance of Terms</h4>
                <p className="text-[var(--cq-text-secondary)] leading-relaxed mb-4">
                  By accessing or using the CQ Platform services, you acknowledge that you have read, understood, and agree to be bound by the terms of this Data Privacy Agreement.
                </p>
                <p className="text-sm text-[var(--cq-text-territory)]">
                  This Data Privacy Agreement is effective as of the date you execute the Order Form Agreement for the CQ Platform services.
                </p>
              </div>
            </section>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Table of Contents */}
              <div className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
                <div className="flex items-center gap-2 mb-4">
                  <List className="w-4 h-4 text-[var(--cq-text-territory)]" />
                  <h3 className="font-semibold text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                    Contents
                  </h3>
                </div>
                <nav className="space-y-1">
                  {tableOfContents.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block py-1.5 text-sm transition-colors ${
                        item.level === 2 ? "pl-4" : ""
                      } ${
                        activeSection === item.id
                          ? "text-[var(--cq-button-primary)] font-medium"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      }`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Contact CTA */}
              <div className="p-6 rounded-xl bg-[var(--cq-background-brand)] text-white">
                <h4 className="font-semibold mb-2">Questions?</h4>
                <p className="text-sm text-white/70 mb-4">
                  Contact our privacy team for any questions about your data.
                </p>
                <Button size="sm" className="w-full bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
                  <a href="mailto:dataprivacy@rennlabs.com">
                    Contact Us
                  </a>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[var(--cq-surface-secondary)]/30 border-t border-[var(--cq-stroke-primary)]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Badge variant="secondary" className="mb-4">Your Privacy Matters</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl mb-4">
            Have questions about your data?
          </h2>
          <p className="text-[var(--cq-text-secondary)] mb-8 max-w-2xl mx-auto">
            Our team is here to help you understand how we protect your information and exercise your privacy rights.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-12 px-8" asChild>
              <a href="mailto:dataprivacy@rennlabs.com">
                Contact Privacy Team
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8" asChild>
              <Link href="/contact">
                General Inquiries
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
