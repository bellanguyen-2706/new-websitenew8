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
import { CheckCircle2, TrendingUp, Users, Scale, FileCheck, AlertTriangle, Briefcase, RefreshCw } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "market-boom", title: "The Secondary Market Boom", level: 1 },
  { id: "participants", title: "Market Participants", level: 1 },
  { id: "continuation-funds", title: "Continuation Funds 101", level: 1 },
  { id: "gp-led-governance", title: "GP-Led Secondaries Governance", level: 1 },
  { id: "wind-down", title: "Fund Wind-Down Strategy", level: 1 },
  { id: "emerging-managers", title: "For Emerging Managers", level: 1 },
  { id: "outlook", title: "Market Outlook 2025-2026", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={11}
      title="Secondaries & Continuation Funds"
      description="Liquidity strategies for emerging managers—understanding the secondaries market, continuation fund mechanics, GP-led restructurings, and wind-down tactics that LPs expect."
      readTime="12 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter addresses liquidity strategies for emerging fund managers. The secondaries market has evolved from a niche exit mechanism to a core toolkit. LPs now expect emerging managers to have a &quot;written policy showing understanding of liquidity options&quot;—even for Fund I.
        </LeadParagraph>
      </Section>

      {/* The Secondary Market Boom */}
      <Section id="market-boom">
        <H2>
          <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          The Secondary Market Boom
        </H2>

        <Callout>
          Global secondaries reached record volumes: <strong>$156B-$162B in 2024</strong>, with H1-2025 continuing the pace.
        </Callout>

        <Paragraph>
          Structural drivers behind the boom:
        </Paragraph>

        <div className="space-y-3">
          {[
            "Extended hold periods averaging 6-7 years, up from historical 4-5 year norms",
            "LP liquidity needs as portfolios become denominator-constrained",
            "Manager transition timing as GPs seek to recycle capital earlier",
            "Continuation fund structures offering legacy LP optionality",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Market Participants */}
      <Section id="participants">
        <H2>
          <Users className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Secondary Market Participants
        </H2>

        <CardGrid>
          <ContentCard title="LP Sellers">
            <div className="flex items-center gap-2 mb-3">
              <Briefcase className="w-5 h-5 text-[var(--cq-button-primary)]" />
            </div>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Pensions, endowments, and institutional allocators seeking liquidity or rebalancing portfolios.
            </p>
          </ContentCard>
          <ContentCard title="Secondary Buyers">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-[var(--cq-button-primary)]" />
            </div>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Dedicated funds (Lexington, Coller, Apollo) and multi-strategy managers with secondaries mandates.
            </p>
          </ContentCard>
          <ContentCard title="GP-Led Restructurings">
            <div className="flex items-center gap-2 mb-3">
              <RefreshCw className="w-5 h-5 text-[var(--cq-button-primary)]" />
            </div>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Continuation vehicles offering legacy LPs sell-or-roll elections with new capital infusion.
            </p>
          </ContentCard>
          <ContentCard title="Advisers">
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-[var(--cq-button-primary)]" />
            </div>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Investment banks and asset managers expanding secondaries capabilities and placement.
            </p>
          </ContentCard>
        </CardGrid>
      </Section>

      {/* Continuation Funds 101 */}
      <Section id="continuation-funds">
        <H2>Continuation Funds 101</H2>

        <Paragraph>
          A continuation vehicle is a new fund purchasing mature assets from your existing fund, enabling extended hold periods without forced sales.
        </Paragraph>

        <ContentCard title="Key Features">
          <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Typically single-asset or multi-asset structures
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              5-7 year term with new follow-on reserves
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Clean sell-or-roll election mechanics for legacy LPs
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Independent fairness/valuation opinions required
            </li>
          </ul>
        </ContentCard>

        <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
          <h4 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Process Elements LPs Scrutinize
          </h4>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--cq-text-secondary)]">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Clear LP choice documentation
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Independent price validation
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Written conflicts disclosures
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Competitive buyer process
            </div>
          </div>
        </div>
      </Section>

      {/* GP-Led Secondaries Governance */}
      <Section id="gp-led-governance">
        <H2>
          <Scale className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          GP-Led Secondaries Governance
        </H2>

        <Paragraph>
          GP-led transactions require careful governance to manage inherent conflicts:
        </Paragraph>

        <div className="space-y-3 mb-6">
          {[
            "Early LPAC briefing on rationale and conflicts",
            "Independent fairness opinion at closing",
            "Competitive adviser-run market check",
            "Transparent dual-level fee and carry disclosures",
            "20-30 business-day election windows for LPs",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>

        <CardGrid>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">~90%</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">LP portfolio trades as % of NAV</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">Tighter</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">GP-led deal discounts as buyer competition increased</p>
          </div>
        </CardGrid>
      </Section>

      {/* Fund Wind-Down Strategy */}
      <Section id="wind-down">
        <H2>
          <FileCheck className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Fund Wind-Down Strategy
        </H2>

        <Paragraph>
          Document a liquidation sequence before you need it:
        </Paragraph>

        <div className="space-y-3 mb-6">
          {[
            { step: "1", title: "Extension Request", desc: "Cost/NAV + carry mechanics documentation" },
            { step: "2", title: "GP-Led Continuation Evaluation", desc: "Assess asset quality and LP appetite" },
            { step: "3", title: "Targeted Secondary Sales", desc: "Individual asset or portfolio sales" },
            { step: "4", title: "Distribution-in-Kind (DIK)", desc: "Direct asset transfers to LPs" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <span className="px-3 py-2 text-lg font-mono font-bold rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] min-w-[48px] text-center">
                {item.step}
              </span>
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <ContentCard title="DIK Pre-Documentation">
          <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Custody paths and transfer mechanics
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Tax implications by LP jurisdiction
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Post-DIK reporting cadence
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Stress-test scenarios: 30% of NAV requiring 3 additional years
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* For Emerging Managers */}
      <Section id="emerging-managers">
        <H2>For Emerging Managers</H2>

        <Paragraph>
          Having documented liquidity policies—even if no transaction occurs in Fund I—signals institutional readiness:
        </Paragraph>

        <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)] mb-6">
          <h4 className="font-semibold mb-4">Immediate Deliverables</h4>
          <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              One-page Liquidity & Continuation Strategy document
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Two-slide summary of continuation options and triggers
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Sample LP election forms and timelines
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Conflicts memo framework aligned with ILPA guidance
            </li>
          </ul>
        </div>

        <Callout>
          <AlertTriangle className="w-4 h-4 inline-block mr-2" />
          LPs expect &quot;a plan, not &apos;we&apos;ll see.&apos;&quot; Having documented policy signals institutional maturity.
        </Callout>
      </Section>

      {/* Market Outlook */}
      <Section id="outlook">
        <H2>
          <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Market Outlook 2025-2026
        </H2>

        <div className="space-y-4">
          <ContentCard title="Volumes Remain Elevated">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Structural demand continues as LP portfolios mature and denominator effects persist through 2025-2026.
            </p>
          </ContentCard>
          <ContentCard title="Buyer Terms Tightening">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Emphasis on meaningful GP rollover and cleaner fee structures. Buyers increasingly selective on quality.
            </p>
          </ContentCard>
          <div className="p-5 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
            <h4 className="font-semibold mb-2">Continuation Funds: Standard Toolkit</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              No longer edge cases—continuation vehicles are now mainstream. Premium assets clear with competitive pricing; weaker stories face discount pressure.
            </p>
          </div>
        </div>
      </Section>
    </HandbookChapterLayout>
  )
}
