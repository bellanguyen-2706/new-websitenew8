"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowRight, Building2, Mail, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { InfoCard } from "@/components/feature-card"
import { SimpleCTA } from "@/components/cta-section"

const firmTypes = [
  "Asset Management Firm",
  "Endowment/Foundation",
  "Family Office",
  "Hedge Fund",
  "Insurance Company",
  "Investment Bank",
  "Pension Fund",
  "Private Equity Firm",
  "Startup",
  "Venture Capital Firm",
  "Other",
]

export default function ContactPage() {
  const [firmType, setFirmType] = useState("")
  const [purpose, setPurpose] = useState("")
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    setError(null)

    const form = event.currentTarget
    const formData = new FormData(form)

    if (!firmType || !purpose) {
      setStatus("error")
      setError("Please select firm type and purpose.")
      return
    }

    formData.set("firmType", firmType)
    formData.set("purpose", purpose)

    const payload = Object.fromEntries(formData.entries())

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        throw new Error("Request failed")
      }

      setStatus("success")
      form.reset()
      setFirmType("")
      setPurpose("")
    } catch (err) {
      console.error(err)
      setStatus("error")
      setError("Sorry, something went wrong. Please try again.")
    }
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="contact" />

      <PageHero
        badge="Get in Touch"
        badgeIcon={MessageSquare}
        title="Contact Us"
        description="At CQ, we're redefining how investment professionals access and leverage data. Whether you're exploring the platform, have a question, or want to discuss how CQ can fit into your workflow, we're here to help."
      />

      <Section>
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-3xl tracking-tight mb-2">Send us a message</h2>
            <p className="text-[var(--cq-text-secondary)] mb-8">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    required
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="Doe"
                    required
                    className="h-12"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Business Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    required
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    name="jobTitle"
                    placeholder="Managing Partner"
                    className="h-12"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name *</Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Acme Capital"
                    required
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Company Website</Label>
                  <Input
                    id="website"
                    name="website"
                    placeholder="https://acmecapital.com"
                    className="h-12"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="firmType">Firm Type *</Label>
                    <Select value={firmType} onValueChange={setFirmType}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="- Select -" />
                      </SelectTrigger>
                      <SelectContent>
                        {firmTypes.map((type) => (
                          <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, "-")}>
                            {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile URL</Label>
                  <Input
                    id="linkedin"
                    name="linkedin"
                    placeholder="https://linkedin.com/in/johndoe"
                    className="h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                  <Label htmlFor="purpose">What can we help you with? *</Label>
                  <Select value={purpose} onValueChange={setPurpose}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="- Select -" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="book-a-demo">Book a demo</SelectItem>
                      <SelectItem value="pricing">Ask about pricing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us more about your needs..."
                  rows={5}
                  className="resize-none"
                />
              </div>

              <input type="hidden" name="firmType" value={firmType} />
              <input type="hidden" name="purpose" value={purpose} />

              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto h-14 px-10 text-base bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90 disabled:opacity-60"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Send message"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              {status === "success" && (
                <p className="text-sm text-[var(--cq-text-secondary)]">Thanks! We&apos;ll be in touch shortly.</p>
              )}
              {status === "error" && error && (
                <p className="text-sm text-red-600">{error}</p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <InfoCard title="Contact Information">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background border border-[var(--cq-stroke-primary)]">
                    <Building2 className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Office</p>
                    <p className="text-sm text-[var(--cq-text-secondary)]">
                      Renn Labs<br />
                      Florida Atlantic Blvd<br />
                      Boca Raton, FL 33431<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background border border-[var(--cq-stroke-primary)]">
                    <Mail className="w-5 h-5 text-[var(--cq-button-primary)]" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Email</p>
                    <p className="text-sm text-[var(--cq-text-secondary)]">
                      General inquiries:<br />
                      <a href="mailto:info@capq.ai" className="text-[var(--cq-text-link)] hover:underline">
                        info@capq.ai
                      </a>
                    </p>
                    <p className="text-sm text-[var(--cq-text-secondary)] mt-2">
                      Support requests:<br />
                      <a href="mailto:support@capq.ai" className="text-[var(--cq-text-link)] hover:underline">
                        support@capq.ai
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </InfoCard>

            <InfoCard title="Quick Links">
              <div className="space-y-3">
                <Link
                  href="/pricing"
                  className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                  View pricing plans
                </Link>
                <Link
                  href="/resources"
                  className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                  Browse resources
                </Link>
                <Link
                  href="/company"
                  className="flex items-center gap-2 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                  Learn about us
                </Link>
              </div>
            </InfoCard>

            <SimpleCTA
              title="Need immediate help?"
              description="Schedule a call with our team to get started with CQ today."
              buttonText="Schedule a call"
              buttonHref="/contact"
            />
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  )
}
