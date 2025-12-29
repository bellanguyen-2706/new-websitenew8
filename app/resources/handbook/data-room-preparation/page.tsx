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
import { CheckCircle2, FolderOpen, BarChart3, FileText, Lock } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "data-room-index", title: "The Data Room Index", level: 1 },
  { id: "track-record", title: "Attributable Track Record", level: 1 },
  { id: "ddq", title: "DDQ Deep Dive", level: 1 },
  { id: "ilpa", title: "ILPA Reporting Template v2.0", level: 1 },
  { id: "security", title: "Security & Compliance", level: 1 },
]

const dataRoomSections = [
  { num: "00", title: "Executive Summary", desc: "One-pager with thesis, fund size, fees, team, operating calendar" },
  { num: "01", title: "Team & Governance", desc: "Partner bios, IC charters, ownership structures, governance matrices" },
  { num: "02", title: "Strategy & Pipeline", desc: "Sourcing mechanics, Day-5 Pack, risk frameworks, value-creation playbook" },
  { num: "03", title: "Track Record", desc: "Deal attribution, sourcing owner, diligence leads, net/gross performance" },
  { num: "04", title: "Policies", desc: "Valuation, conflicts, side-letters, cybersecurity governance" },
  { num: "05", title: "Service Providers", desc: "Administrator scope, auditor thresholds, legal counsel, SLAs" },
  { num: "06", title: "Legal Docs", desc: "PPM/LPA drafts, side-letter templates, regulatory exhibits" },
  { num: "07", title: "Reporting Samples", desc: "ILPA v2.0 quarterly reports, capital accounts, K-1 layouts" },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={5}
      title="2025 LP Data Room Preparation"
      description="Structuring a professional data room that demonstrates credibility, governance, and operational readiness to limited partners using ILPA-standard formats."
      readTime="18 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter guides emerging fund managers in structuring a professional data room that demonstrates credibility, governance, and operational readiness to limited partners (LPs). An ILPA-mapped data room signals operational maturity and reduces LP diligence cycles.
        </LeadParagraph>
      </Section>

      {/* Data Room Index */}
      <Section id="data-room-index">
        <H2>
          <FolderOpen className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          The Data Room Index: 7 Core Sections
        </H2>

        <div className="space-y-4">
          {dataRoomSections.map((section, i) => (
            <div key={i} className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 transition-colors">
              <div className="flex items-start gap-4">
                <span className="px-3 py-1 text-sm font-mono font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">
                  {section.num}
                </span>
                <div>
                  <h4 className="font-semibold mb-1">{section.title}</h4>
                  <p className="text-sm text-[var(--cq-text-secondary)]">{section.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Track Record */}
      <Section id="track-record">
        <H2>
          <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Attributable Track Record Storytelling
        </H2>

        <div className="space-y-6">
          <ContentCard title="Angel Portfolios">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">Split deals into lead and participate roles, explaining your thesis edge</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">Document interventions with dates</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">For each company, capture diligence depth, specific actions, and measurable outcomes</span>
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Prior Fund Experience">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">Attribution letters from former partners detailing your role in sourcing and diligence</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">IC memos, board minutes, and pre-cleared reference contacts</span>
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Mock Portfolios (Light Track Records)">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">Demonstrate repeatable process through 2–3 full IC-caliber investment memos</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-[var(--cq-text-secondary)]">Include unit economics, risk frameworks, and clear pass/proceed reasoning</span>
              </li>
            </ul>
          </ContentCard>
        </div>
      </Section>

      {/* DDQ */}
      <Section id="ddq">
        <H2>
          <FileText className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          DDQ (Data Room Questionnaire) Deep Dive
        </H2>

        <Paragraph>
          Map responses to ILPA&apos;s standardized sections:
        </Paragraph>

        <div className="grid sm:grid-cols-2 gap-3 mb-8">
          {[
            "Organization & Governance",
            "Investment Strategy",
            "Process & Risk",
            "Valuation",
            "Fees & Expenses",
            "Liquidity & Lines",
            "Service-Provider Oversight",
            "Compliance/ESG/Cyber",
          ].map((item, i) => (
            <div key={i} className="p-3 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <p className="text-sm font-medium">{item}</p>
            </div>
          ))}
        </div>

        <WarningCard>
          <h4 className="font-semibold mb-3">Yellow Flags for Emerging Managers</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-amber-600 dark:text-amber-400">•</span>
              <span className="text-sm"><strong>Unclear valuation cadence</strong> — require a written policy with sample memos</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-600 dark:text-amber-400">•</span>
              <span className="text-sm"><strong>Thin operations benches</strong> — document admin SOW with named contacts</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-amber-600 dark:text-amber-400">•</span>
              <span className="text-sm"><strong>Vague conflict resolution</strong> — create a decision tree with approval workflows</span>
            </div>
          </div>
        </WarningCard>

        <ContentCard title="Response Library">
          <p className="text-sm text-[var(--cq-text-secondary)]">
            Build approved 100–250 word answers linked to supporting policies and evidence, maintaining short and long versions for different LP portal formats.
          </p>
        </ContentCard>
      </Section>

      {/* ILPA Reporting */}
      <Section id="ilpa">
        <H2>ILPA Reporting Template v2.0 Alignment</H2>

        <Callout>
          ILPA&apos;s updated Reporting Template v2.0 (January 2025) is now the go-forward standard for funds commencing operations on or after January 1, 2026.
        </Callout>

        <Paragraph>
          The template expands data fields and clarifies definitions to reduce cross-manager comparison friction.
        </Paragraph>

        <ContentCard title="Implementation Steps">
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Commit explicitly to v2.0 in your Executive Summary</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Include populated quarterly report samples using v2.0 fields</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Map your legal documents&apos; terminology to ILPA Principles 3.0 language</span>
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* Security */}
      <Section id="security">
        <H2>
          <Lock className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Security & Compliance
        </H2>

        <CardGrid>
          <ContentCard title="VDR Selection Criteria">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Two-factor authentication</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Granular permissions</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Watermarking</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Exportable access logs</span>
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Access Management">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Tiered access (pre-NDA and post-NDA folders)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Simple access register</span>
              </li>
            </ul>
          </ContentCard>
        </CardGrid>

        <ContentCard title="Cybersecurity Governance">
          <p className="text-sm text-[var(--cq-text-secondary)]">
            Document policy ownership, third-party vendor oversight, encryption standards, backup cadences, and incident response timelines with documented tabletop exercises.
          </p>
        </ContentCard>

        <Callout>
          <strong>Key Takeaway:</strong> An ILPA-mapped data room with consistent vocabulary, repeatable processes, and auditable track record attribution signals operational maturity and reduces LP diligence cycles by enabling direct comparison to familiar standards.
        </Callout>
      </Section>
    </HandbookChapterLayout>
  )
}
