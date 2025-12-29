"use client"

import {
  HandbookChapterLayout,
  Section,
  H2,
  H3,
  Paragraph,
  LeadParagraph,
  ContentCard,
  SubsectionCard,
  CardGrid,
  SimpleCard,
  Callout,
  WarningCard,
  TOCItem,
} from "@/components/handbook-chapter-layout"
import React from "react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "us-landscape", title: "US Regulatory Landscape", level: 1 },
  { id: "rule-506b", title: "Rule 506(b)", level: 2 },
  { id: "rule-506c", title: "Rule 506(c)", level: 2 },
  { id: "form-d", title: "Form D Filing", level: 2 },
  { id: "eu-routes", title: "European Routes", level: 1 },
  { id: "aifmd", title: "AIFMD Passport", level: 2 },
  { id: "nppr", title: "NPPR", level: 2 },
  { id: "eltif", title: "ELTIF 2.0", level: 2 },
  { id: "fee-economics", title: "Fee & Economics Structure", level: 1 },
  { id: "service-providers", title: "Service Provider Ecosystem", level: 1 },
  { id: "checklist", title: "LP-Ready Deliverables", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={2}
      title="Fund Structure: 506(b), AIFMD & ELTIF"
      description="A guide through US and EU regulatory pathways for structuring your first fund, balancing compliance requirements with operational feasibility."
      readTime="20 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter guides emerging fund managers through US and EU regulatory pathways for structuring their first fund, balancing compliance requirements with operational feasibility.
        </LeadParagraph>
      </Section>

      {/* US Regulatory Landscape */}
      <Section id="us-landscape">
        <H2>US Regulatory Landscape</H2>

        {/* Rule 506(b) */}
        <SubsectionCard id="rule-506b" title="Rule 506(b): Private Offering Safe Harbor">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Core Mechanism</h4>
              <p className="text-[var(--cq-text-secondary)] text-sm">
                Permits unlimited capital from accredited investors plus up to 35 sophisticated non-accredited purchasers, provided no general solicitation occurs. Verification of accredited status relies on reasonable belief without third-party confirmation.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Operational Requirements</h4>
              <p className="text-[var(--cq-text-secondary)] text-sm">
                Enhanced disclosures apply if non-accredited investors participate. Managers must document pre-existing relationships and maintain state notice filings alongside SEC Form D within 15 calendar days of first sale.
              </p>
            </div>
            <Callout>
              Best fit: Relationship-driven raises targeting founders, operators, and friendly family offices where private communications align with strategy.
            </Callout>
          </div>
        </SubsectionCard>

        {/* Rule 506(c) */}
        <SubsectionCard id="rule-506c" title="Rule 506(c): Public Marketing Path">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Core Mechanism</h4>
              <p className="text-[var(--cq-text-secondary)] text-sm">
                Permits public advertising across channels (LinkedIn, conferences, podcasts) exclusively to accredited investors with documented verification. Methods include CPA letters, tax returns, brokerage statements, or third-party verifiers.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-sm uppercase tracking-wider text-[var(--cq-text-territory)] mb-2">Operational Requirements</h4>
              <p className="text-[var(--cq-text-secondary)] text-sm">
                Develop verification and marketing policies; gate subscription flows until accreditation confirmation; maintain evidence in data room; re-verify at rolling closes.
              </p>
            </div>
            <Callout>
              Best fit: Scaling top-of-funnel through content and public visibility while accepting accredited-only investor base.
            </Callout>
          </div>
        </SubsectionCard>

        {/* Form D */}
        <div id="form-d" className="scroll-mt-32">
          <WarningCard>
            <strong>Form D Filing:</strong> Filing deadline is <strong>15 calendar days</strong> after first irrevocable contractual commitment. Missed filings trigger SEC enforcement and potential Rule 507 disqualification from Reg D exemptions. State &quot;blue sky&quot; notice filings remain required despite federal preemption under NSMIA.
          </WarningCard>
        </div>

        {/* Formation Budget */}
        <ContentCard title="Formation Budget Ranges">
          <p className="text-sm text-[var(--cq-text-secondary)]">
            Legal formation typically ranges from <strong>$20,000 to $150,000+</strong> depending on entity complexity, tax structure, and counsel tier. Platformized alternatives (AngelList, Allocations) publish transparent pricing baselines for fund administration.
          </p>
        </ContentCard>
      </Section>

      {/* European Routes */}
      <Section id="eu-routes">
        <H2>European Routes</H2>

        {/* AIFMD */}
        <ContentCard id="aifmd" title="AIFMD Passport">
          <p className="text-[var(--cq-text-secondary)] text-sm mb-4">
            EU-domiciled AIFMs managing EU AIFs gain pan-European marketing access to professional investors post-authorization. AIFMD II (Directive 2024/927) entered force April 15, 2024, with transposition deadline April 16, 2026.
          </p>
          <p className="text-[var(--cq-text-secondary)] text-sm">
            Amendments address delegation, liquidity risk, reporting, and depositary oversight.
          </p>
        </ContentCard>

        {/* NPPR */}
        <ContentCard id="nppr" title="National Private Placement Regimes (NPPR)">
          <p className="text-[var(--cq-text-secondary)] text-sm">
            Non-EU managers or non-qualifying structures may market country-by-country under varying Member State rules. This approach requires localized filings, timelines, and ongoing reporting obligations, making it suitable for measured market testing rather than scalable access.
          </p>
        </ContentCard>

        {/* ELTIF */}
        <div id="eltif" className="scroll-mt-32 p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)] mb-6">
          <H3>ELTIF 2.0: Retail-Accessible Long-Term Assets</H3>
          <p className="text-[var(--cq-text-primary)] text-sm mb-4">
            The new European regime (Regulation 2023/606, effective January 10, 2024) enables semi-liquid distribution to retail/private-wealth investors.
          </p>
          <p className="text-[var(--cq-text-primary)] text-sm">
            Regulatory Technical Standards (effective October 26, 2024) mandate strict redemption architectures, liquidity-management tools, transfer-matching protocols, and cost disclosures. Quarterly dealing with notice periods and conservative liquidity sleeves represent common operating models.
          </p>
        </div>
      </Section>

      {/* Fee & Economics */}
      <Section id="fee-economics">
        <H2>Fee & Economics Structure</H2>

        <CardGrid>
          <SimpleCard
            title="Management Fees"
            description="Many emerging funds propose 2% during investment period with step-downs thereafter, calibrated to headcount and operating budgets."
          />
          <SimpleCard
            title="Carry Structures"
            description="European (fund-as-a-whole waterfall) or American (deal-by-deal, faster distributions but requiring escrow/clawback) approaches."
          />
        </CardGrid>

        <ContentCard title="GP Commitment">
          <p className="text-sm text-[var(--cq-text-secondary)]">
            No statutory minimum exists; LPs expect meaningful, cash-funded, at-risk capital with transparent financing sources and timing. ILPA Principles 3.0 and Model LPA templates standardize presentations.
          </p>
        </ContentCard>
      </Section>

      {/* Service Providers */}
      <Section id="service-providers">
        <H2>Service Provider Ecosystem</H2>

        <div className="space-y-4">
          <ContentCard title="Fund Administration">
            <p className="text-sm text-[var(--cq-text-secondary)]">Pricing depends on LP count, entity complexity, jurisdictions, and bundled services (portal, deal operations, tax). Published anchors from AngelList and Allocations provide transparent baselines.</p>
          </ContentCard>
          <ContentCard title="Legal Counsel">
            <p className="text-sm text-[var(--cq-text-secondary)]">Formation fees span $20,000–$150,000+ based on structure complexity. Larger firms publish detailed SOWs clarifying organizational expenses and negotiation friction points.</p>
          </ContentCard>
          <ContentCard title="AML/KYC & Investor Onboarding">
            <p className="text-sm text-[var(--cq-text-secondary)]">Standard due diligence includes sanctions/PEP screening and source-of-funds verification. ELTIF 2.0 adds appropriateness/suitability checks for retail investors.</p>
          </ContentCard>
        </div>
      </Section>

      {/* LP-Ready Checklist */}
      <Section id="checklist">
        <H2>LP-Ready Deliverables Checklist</H2>

        <div className="grid sm:grid-cols-2 gap-6">
          <ContentCard title="US (506b/c)">
            <ul className="space-y-3 list-disc pl-5 text-sm text-[var(--cq-text-secondary)]">
              <li>Offering mechanics memo detailing rule selection, investor eligibility, Form D timeline</li>
              <li>Marketing & verification policy with internal control workflows</li>
              <li>Regulatory calendar showing Form D filing date, state deadlines</li>
            </ul>
          </ContentCard>
          <ContentCard title="EU (AIFMD/NPPR/ELTIF)">
            <ul className="space-y-3 list-disc pl-5 text-sm text-[var(--cq-text-secondary)]">
              <li>AIFMD II gap-assessment and passport readiness timeline</li>
              <li>NPPR country matrix with filing forms, fees, timelines</li>
              <li>ELTIF 2.0 operational pack: redemption calendars, LMT governance</li>
            </ul>
          </ContentCard>
        </div>
      </Section>
    </HandbookChapterLayout>
  )
}
