"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Quote,
  Shield,
  Users,
} from "lucide-react"
import Link from "next/link"
import { NavigationV2 } from "@/components/navigation-v2"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Section } from "@/components/section"
import { CTASection } from "@/components/cta-section"
import { TrustTrio } from "@/components/trust-trio"
import { testimonials, ctaSectionContent } from "@/lib/testimonials"

const purposeOptions = [
  {
    id: "demo",
    label: "Book a demo",
    description: "See CQ in action with a personalized walkthrough",
    icon: Calendar,
  },
  {
    id: "pricing",
    label: "Discuss pricing",
    description: "Get a custom quote for your fund",
    icon: MessageSquare,
  },
  {
    id: "question",
    label: "Ask a question",
    description: "Technical, product, or general inquiries",
    icon: Mail,
  },
]

export default function ContactPageV2() {
  const [selectedPurpose, setSelectedPurpose] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("submitting")
    setError(null)

    const form = event.currentTarget
    const formData = new FormData(form)

    if (!selectedPurpose) {
      setStatus("error")
      setError("Please select what you'd like help with.")
      return
    }

    formData.set("purpose", selectedPurpose)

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
      setSelectedPurpose(null)
    } catch (err) {
      console.error(err)
      setStatus("error")
      setError("Sorry, something went wrong. Please try again or email us directly.")
    }
  }

  if (status === "success") {
    return (
      <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <NavigationV2 currentPage="contact" />

        <Section className="py-24 md:py-32">
          <div className="max-w-xl mx-auto text-center">
            <div className="inline-flex p-4 rounded-2xl bg-green-100 mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="font-serif text-4xl tracking-tight mb-4">Message sent!</h1>
            <p className="text-lg text-[var(--cq-text-secondary)] mb-6">
              Thanks for reaching out. Our team will respond within 4 business hours.
            </p>
            <p className="text-[var(--cq-text-secondary)] mb-8">
              In the meantime, you can{" "}
              <Link href="/product" className="text-[var(--cq-button-primary)] hover:underline">
                explore our platform
              </Link>{" "}
              or{" "}
              <Link href="/pricing" className="text-[var(--cq-button-primary)] hover:underline">
                view pricing
              </Link>
              .
            </p>
            <Button asChild>
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </Section>

        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavigationV2 currentPage="contact" />

      <PageHero
        badge="Talk to Our Team"
        badgeIcon={MessageSquare}
        title="Let's talk about your fundraise"
        description="Book a demo, ask a question, or discuss pricing. We respond within 4 hours."
      >
        <TrustTrio />
      </PageHero>

      <Section>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form - Simplified */}
          <div className="lg:col-span-2">
            <form className="space-y-8" onSubmit={handleSubmit}>
              {/* Step 1: Purpose Selection (Progressive Disclosure) */}
              <div>
                <Label className="text-base font-medium mb-4 block">
                  What can we help you with? *
                </Label>
                <div className="grid sm:grid-cols-3 gap-4">
                  {purposeOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedPurpose(option.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedPurpose === option.id
                          ? "border-[var(--cq-button-primary)] bg-[var(--cq-badge-blue)] ring-1 ring-[var(--cq-button-primary)]"
                          : "border-[var(--cq-stroke-primary)] hover:border-[var(--cq-button-primary)]/50 hover:bg-[var(--cq-surface-secondary)]"
                      }`}
                    >
                      <option.icon
                        className={`w-5 h-5 mb-2 ${
                          selectedPurpose === option.id
                            ? "text-[var(--cq-button-primary)]"
                            : "text-[var(--cq-text-territory)]"
                        }`}
                      />
                      <div className="font-medium text-sm">{option.label}</div>
                      <div className="text-xs text-[var(--cq-text-secondary)] mt-1">
                        {option.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Contact Details (Only show after purpose selected) */}
              {selectedPurpose && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your name *</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Sarah Chen"
                        required
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Work email *</Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="sarah@emergevc.com"
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Fund / Company *</Label>
                    <Input
                      id="company"
                      name="company"
                      placeholder="Emerge Ventures"
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      {selectedPurpose === "question"
                        ? "Your question"
                        : selectedPurpose === "demo"
                        ? "Anything you'd like us to focus on?"
                        : "Tell us about your fund (stage, size, timeline)"}
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder={
                        selectedPurpose === "question"
                          ? "What would you like to know?"
                          : selectedPurpose === "demo"
                          ? "e.g., LP database, AI matching, data rooms..."
                          : "e.g., Raising $50M Fund I in healthcare, targeting close in Q2..."
                      }
                      rows={4}
                      className="resize-none"
                    />
                  </div>

                  <input type="hidden" name="purpose" value={selectedPurpose} />

                  <div>
                    <Button
                      type="submit"
                      size="lg"
                      className="h-14 px-10 text-base bg-[var(--cq-button-primary)] hover:bg-[var(--cq-button-primary)]/90"
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending...
                        </>
                      ) : selectedPurpose === "demo" ? (
                        <>
                          Request demo
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      ) : selectedPurpose === "pricing" ? (
                        <>
                          Get pricing
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      ) : (
                        <>
                          Send message
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>

                    {status === "error" && error && (
                      <p className="text-sm text-red-600 mt-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        {error}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Sidebar - Trust signals & quick info */}
          <div className="space-y-6">
            {/* Response Time */}
            <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-[var(--cq-surface-secondary)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-background">
                  <Clock className="w-5 h-5 text-[var(--cq-button-primary)]" />
                </div>
                <div>
                  <p className="font-medium">Fast response</p>
                  <p className="text-sm text-[var(--cq-text-secondary)]">We reply within 4 hours</p>
                </div>
              </div>
            </div>

            {/* Trust signals */}
            <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
              <h3 className="font-medium mb-4">Why fund managers choose CQ</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-[var(--cq-text-secondary)]">
                  <Users className="w-4 h-4 text-[var(--cq-button-primary)]" />
                  300+ fund managers trust us
                </li>
                <li className="flex items-center gap-3 text-sm text-[var(--cq-text-secondary)]">
                  <Shield className="w-4 h-4 text-[var(--cq-button-primary)]" />
                  SOC 2 Type II certified
                </li>
                <li className="flex items-center gap-3 text-sm text-[var(--cq-text-secondary)]">
                  <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
                  No credit card to start free
                </li>
              </ul>
            </div>

            {/* Direct contact */}
            <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
              <h3 className="font-medium mb-3">Prefer email?</h3>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-4">
                Reach us directly at:
              </p>
              <a
                href="mailto:hello@capq.ai"
                className="flex items-center gap-2 text-[var(--cq-button-primary)] hover:underline"
              >
                <Mail className="w-4 h-4" />
                hello@capq.ai
              </a>
            </div>

            {/* Quick demo booking */}
            <div className="p-6 rounded-2xl border border-[var(--cq-button-primary)] bg-[var(--cq-badge-blue)]">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-5 h-5 text-[var(--cq-button-primary)]" />
                <p className="font-medium">Book directly</p>
              </div>
              <p className="text-sm text-[var(--cq-text-secondary)] mb-4">
                Skip the form and book a time that works for you.
              </p>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href="https://calendly.com/capq" target="_blank" rel="noopener noreferrer">
                  Open calendar
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            {/* Testimonial */}
            <div className="p-6 rounded-2xl border border-[var(--cq-stroke-primary)] bg-background">
              <Quote className="w-5 h-5 text-[var(--cq-button-primary)] mb-3" />
              <p className="text-sm text-[var(--cq-text-secondary)] italic mb-4">
                &quot;{testimonials.jenniferPark.quote}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--cq-button-primary)] flex items-center justify-center text-white font-semibold text-sm">
                  {testimonials.jenniferPark.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium">{testimonials.jenniferPark.author}</p>
                  <p className="text-xs text-[var(--cq-text-secondary)]">{testimonials.jenniferPark.company}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        variant="brand"
        title={ctaSectionContent.title}
        description={ctaSectionContent.description}
        primaryText={ctaSectionContent.primaryText}
        primaryHref={ctaSectionContent.primaryHref}
        secondaryText={ctaSectionContent.secondaryText}
        secondaryHref={ctaSectionContent.secondaryHref}
      />

      <Footer />
    </main>
  )
}
