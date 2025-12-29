"use client"

import {
  HandbookChapterLayout,
  Section,
  H2,
  H3,
  Paragraph,
  LeadParagraph,
  BulletList,
  ContentCard,
  SubsectionCard,
  CardGrid,
  SimpleCard,
  Callout,
  WarningCard,
  TOCItem,
} from "@/components/handbook-chapter-layout"
import { CheckCircle2, Calendar, FileText, Building2, Shield, AlertTriangle } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "countdown", title: "6-Week Pre-Close Countdown", level: 1 },
  { id: "legal-docs", title: "Legal Documentation", level: 1 },
  { id: "banking", title: "Banking & Capital Call Mechanics", level: 1 },
  { id: "aml-kyc", title: "AML/KYC Procedures", level: 1 },
  { id: "post-close", title: "Post-Close Operations", level: 1 },
  { id: "pitfalls", title: "Common Pitfalls", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={9}
      title="The Final Close Checklist"
      description="A comprehensive guide to executing a smooth fund closing, covering the six weeks before close through post-close stabilization."
      readTime="12 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter provides a comprehensive guide to executing a smooth fund closing, covering the six weeks before close through post-close stabilization. Institutional closing requires coordinated execution across legal, operations, compliance, and banking functions.
        </LeadParagraph>
      </Section>

      {/* 6-Week Countdown */}
      <Section id="countdown">
        <H2>
          <Calendar className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          The 6-Week Pre-Close Countdown
        </H2>

        <div className="space-y-6">
          <ContentCard title="Week -6 to -4: Preparation Phase">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Finalize LPA, PPM, and subscription documents</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Confirm fund administrator readiness</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Establish bank accounts</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Brief service providers</span>
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Week -3 to -1: Final Execution">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Circulate final documents to LPs</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Launch AML/KYC packages</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Confirm capital call amounts</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Schedule LP closing calls</span>
              </li>
            </ul>
          </ContentCard>

          <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
            <h4 className="font-semibold mb-4">Week 0: Close Execution</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Send capital call notices</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Complete AML/KYC verification</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Monitor incoming wires</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Prepare Form D filings</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Legal Documentation */}
      <Section id="legal-docs">
        <H2>
          <FileText className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Legal Documentation
        </H2>

        <div className="space-y-4">
          <ContentCard title="LPA (Limited Partnership Agreement)">
            <p className="text-sm text-[var(--cq-text-secondary)]">Establishes fund economics, governance, and expense policies</p>
          </ContentCard>
          <ContentCard title="PPM (Private Placement Memorandum)">
            <p className="text-sm text-[var(--cq-text-secondary)]">Serves as the single source of truth for offering details and risk disclosure</p>
          </ContentCard>
          <ContentCard title="Subscription Documents">
            <p className="text-sm text-[var(--cq-text-secondary)]">Include investor questionnaires, tax forms, and eligibility representations</p>
          </ContentCard>
          <ContentCard title="Document Concordance">
            <p className="text-sm text-[var(--cq-text-secondary)]">Provides cross-references across key documents for consistency</p>
          </ContentCard>
        </div>
      </Section>

      {/* Banking */}
      <Section id="banking">
        <H2>
          <Building2 className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Banking & Capital Call Mechanics
        </H2>

        <CardGrid>
          <SimpleCard
            title="Operating Account"
            description="For fees and expenses with dual-approval requirements"
          />
          <SimpleCard
            title="Capital-Call Sweep Account"
            description="For receiving LP wires with reconciliation controls"
          />
          <SimpleCard
            title="Subscription Facility"
            description="Bridges timing between commitments and deployments"
          />
          <SimpleCard
            title="Governance Framework"
            description="Documents facility guardrails and controls"
          />
        </CardGrid>
      </Section>

      {/* AML/KYC */}
      <Section id="aml-kyc">
        <H2>
          <Shield className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          AML/KYC Procedures
        </H2>

        <WarningCard>
          <strong>Note:</strong> FinCEN adviser rule effective January 1, 2028 — build policies now
        </WarningCard>

        <div className="space-y-3">
          {[
            "Risk assessment and documented policies",
            "Identity verification and beneficial ownership collection",
            "Source-of-funds documentation",
            "Sanctions screening against OFAC and PEP lists",
            "Documented exception handling procedures",
            "Five-year record retention requirement",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Post-Close */}
      <Section id="post-close">
        <H2>Post-Close Operations (Days 1-30)</H2>

        <ContentCard>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Portal access activation</strong> with ILPA-mapped reporting templates</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Form D filing</strong> within 15 days of first sale</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Initial capital call execution</strong> for management fees</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Investment Committee meeting</strong> on deployment strategy</span>
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* Common Pitfalls */}
      <Section id="pitfalls">
        <H2>
          <AlertTriangle className="w-8 h-8 text-amber-500 inline-block mr-3" />
          Common Pitfalls
        </H2>

        <div className="space-y-3">
          {[
            "Closing prematurely before pipeline readiness",
            "Incomplete AML/KYC or sanctions screening",
            "Misaligned wire mechanics and reconciliation",
            "Unclear side-letter and MFN policies",
            "Inadequate LP communication",
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
              <p className="text-sm text-red-800 dark:text-red-200">{item}</p>
            </div>
          ))}
        </div>

        <Callout>
          <strong>Key Takeaway:</strong> Institutional closing requires coordinated execution across legal, operations, compliance, and banking functions, with clear documentation and communication throughout.
        </Callout>
      </Section>
    </HandbookChapterLayout>
  )
}
