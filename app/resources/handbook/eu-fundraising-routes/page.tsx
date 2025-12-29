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
import { CheckCircle2 } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "timeline", title: "EU Regulatory Timeline", level: 1 },
  { id: "route-aifmd", title: "Route 1: AIFMD Passport", level: 1 },
  { id: "route-nppr", title: "Route 2: NPPR", level: 1 },
  { id: "route-eltif", title: "Route 3: ELTIF 2.0", level: 1 },
  { id: "gap-assessment", title: "AIFMD II Gap-Assessment", level: 1 },
  { id: "decision-tree", title: "Decision Tree", level: 1 },
  { id: "practical-timeline", title: "Practical Timeline", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={4}
      title="EU Fundraising Routes"
      description="A guide for emerging asset managers on raising capital in Europe through three main regulatory pathways, with focus on AIFMD compliance and ELTIF 2.0 opportunities."
      readTime="12 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter guides emerging asset managers on raising capital in Europe through three main regulatory pathways. ELTIF 2.0 opens private-wealth channels for illiquid strategies through periodic redemptions and transparent LMT governance.
        </LeadParagraph>
      </Section>

      {/* EU Regulatory Timeline */}
      <Section id="timeline">
        <H2>EU Regulatory Timeline</H2>

        <div className="space-y-4">
          <div className="p-5 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">March 2024</span>
              <h4 className="font-semibold">AIFMD II Enters Force</h4>
            </div>
            <p className="text-sm text-[var(--cq-text-secondary)]">Member States must transpose by April 16, 2026</p>
          </div>
          <ContentCard>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">October 2024</span>
              <h4 className="font-semibold">ELTIF 2.0 RTS Operational</h4>
            </div>
            <p className="text-sm text-[var(--cq-text-secondary)]">Enables semi-liquid retail fund structures</p>
          </ContentCard>
          <ContentCard>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              AIFMD II introduces tighter controls around delegation oversight, liquidity risk management, loan origination, supervisory reporting, and depositary responsibilities.
            </p>
          </ContentCard>
        </div>
      </Section>

      {/* Route 1: AIFMD */}
      <Section id="route-aifmd">
        <H2>Route 1: AIFMD Passport</H2>

        <SubsectionCard id="route-aifmd-details" title="Marketing EU AIFs to Professional Investors">
          <p className="text-[var(--cq-text-secondary)] mb-6">
            <strong>Purpose:</strong> Market EU AIFs to professional investors across the EU
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold text-sm mb-1">Timeline</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">~4 weeks after complete filing plus 2-6 weeks prep</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold text-sm mb-1">Costs</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">€10k-€40k legal/filings</p>
            </div>
          </div>

          <h4 className="font-semibold mb-3">Requirements:</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">EU AIFM status</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Depositary arrangement</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Valuation/liquidity policies</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Annex IV reporting capability</span>
            </li>
          </ul>
        </SubsectionCard>
      </Section>

      {/* Route 2: NPPR */}
      <Section id="route-nppr">
        <H2>Route 2: NPPR</H2>

        <SubsectionCard id="route-nppr-details" title="National Private Placement Regimes">
          <p className="text-[var(--cq-text-secondary)] mb-6">
            <strong>Purpose:</strong> Market to professional investors in specific EU Member States
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold text-sm mb-1">Timeline</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">2-4 weeks per country</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold text-sm mb-1">Costs</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">€5k-€15k per jurisdiction</p>
            </div>
          </div>

          <h4 className="font-semibold mb-3">Key Points:</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Per-country registration under AIFMD Article 42</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Non-EU AIFMs can use this route; no pan-EU passport</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Article 23 disclosures required</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Annual/regulatory reporting and local legends required</span>
            </li>
          </ul>
        </SubsectionCard>
      </Section>

      {/* Route 3: ELTIF */}
      <Section id="route-eltif">
        <H2>Route 3: ELTIF 2.0</H2>

        <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
          <p className="text-[var(--cq-text-primary)] font-medium mb-6">
            <strong>Purpose:</strong> Distribute to retail and professional investors across EU for long-term illiquid assets
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold text-sm mb-1">Timeline</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">6-8 months to first dealing</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold text-sm mb-1">Costs</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">€50k-€100k setup; €10k-€20k annually</p>
            </div>
          </div>

          <h4 className="font-semibold mb-3">Key Features:</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Regulated wrapper enabling periodic redemptions</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Liquidity-management tools (gates, notice periods, queues, anti-dilution)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Requires depositary, administrator, retail-grade compliance</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Design from RTS backward: dealing frequency, notice periods, liquidity sleeve</span>
            </li>
          </ul>
        </div>
      </Section>

      {/* Gap Assessment */}
      <Section id="gap-assessment">
        <H2>AIFMD II Gap-Assessment</H2>

        <WarningCard>
          <strong>Deadline:</strong> April 2026 for full compliance
        </WarningCard>

        <div className="space-y-4 mt-6">
          <ContentCard title="Delegation">
            <p className="text-sm text-[var(--cq-text-secondary)]">Document delegated functions, responsible officers, supervisory routines (quarterly attestations, file reviews, onsite diligence)</p>
          </ContentCard>
          <ContentCard title="Liquidity Risk Management">
            <p className="text-sm text-[var(--cq-text-secondary)]">Refresh policies covering asset-level liquidation tiers, ex-ante LMT playbook, stress tests, board/IC reporting</p>
          </ContentCard>
          <ContentCard title="Loan-Originating AIFs">
            <p className="text-sm text-[var(--cq-text-secondary)]">If applicable, write Credit Lifecycle Policy, portfolio concentration limits, credit monitoring MI</p>
          </ContentCard>
          <ContentCard title="Supervisory Reporting">
            <p className="text-sm text-[var(--cq-text-secondary)]">Build data dictionary, run dry-run Annex IV submissions, implement controls and audit trail</p>
          </ContentCard>
        </div>
      </Section>

      {/* Decision Tree */}
      <Section id="decision-tree">
        <H2>Decision Tree</H2>

        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
            <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">AIFMD Passport</span>
            <span className="text-sm text-[var(--cq-text-secondary)]">Professional investors, multi-country EU</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
            <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">NPPR</span>
            <span className="text-sm text-[var(--cq-text-secondary)]">Professional investors, 1-2 countries or non-EU AIFM</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
            <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">ELTIF 2.0</span>
            <span className="text-sm text-[var(--cq-text-secondary)]">Retail/private-wealth with periodic liquidity</span>
          </div>
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background flex items-center gap-4">
            <span className="px-3 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">UK NPPR</span>
            <span className="text-sm text-[var(--cq-text-secondary)]">UK focus</span>
          </div>
        </div>
      </Section>

      {/* Practical Timeline */}
      <Section id="practical-timeline">
        <H2>Practical Timeline (2025-2026)</H2>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-24 flex-shrink-0">
              <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">Q1 2025</span>
            </div>
            <ContentCard>
              <p className="text-sm text-[var(--cq-text-secondary)]">Complete AIFMD II gap assessment</p>
            </ContentCard>
          </div>
          <div className="flex gap-4">
            <div className="w-24 flex-shrink-0">
              <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">Q2-Q3</span>
            </div>
            <ContentCard>
              <p className="text-sm text-[var(--cq-text-secondary)]">Prepare passport notification pack</p>
            </ContentCard>
          </div>
          <div className="flex gap-4">
            <div className="w-24 flex-shrink-0">
              <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">Interim</span>
            </div>
            <ContentCard>
              <p className="text-sm text-[var(--cq-text-secondary)]">Maintain NPPR country matrix with renewals</p>
            </ContentCard>
          </div>
          <div className="flex gap-4">
            <div className="w-24 flex-shrink-0">
              <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-button-primary)] text-white">Post-Apr 2026</span>
            </div>
            <ContentCard>
              <p className="text-sm text-[var(--cq-text-secondary)]">Operate under transposed AIFMD II rules</p>
            </ContentCard>
          </div>
        </div>

        <Callout>
          <strong>Key Takeaway:</strong> ELTIF 2.0 opens private-wealth channels for illiquid strategies through periodic redemptions and transparent LMT governance. Dual-track distribution (institutional AIF + retail ELTIF) represents pragmatic growth strategy for emerging managers targeting European LP base.
        </Callout>
      </Section>
    </HandbookChapterLayout>
  )
}
