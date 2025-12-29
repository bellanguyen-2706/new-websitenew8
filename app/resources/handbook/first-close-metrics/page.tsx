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
import { CheckCircle2, BarChart3, Target, Users, TrendingUp, Calendar } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "working-funnel", title: "The Working Funnel", level: 1 },
  { id: "conversion-benchmarks", title: "Conversion Benchmarks", level: 1 },
  { id: "timeline-realities", title: "Timeline by LP Type", level: 1 },
  { id: "close-types", title: "Single vs. Rolling Closes", level: 1 },
  { id: "fomo-strategy", title: "FOMO Strategy", level: 1 },
  { id: "readiness-checklist", title: "Readiness Checklist", level: 1 },
  { id: "secondaries", title: "Secondaries Awareness", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={8}
      title="First Close: Funnel & Metrics"
      description="Fundraising strategy for achieving a $25M first close by Month 4 on a $75M fund target—funnel mathematics, conversion benchmarks, and momentum strategies."
      readTime="14 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter addresses fundraising strategy for achieving a $25M first close by Month 4 on a $75M fund target. The central thesis: parallel LP engagement, documented process readiness, anchors that create momentum, and transparent deal deployment compress decision cycles.
        </LeadParagraph>
      </Section>

      {/* Working Funnel */}
      <Section id="working-funnel">
        <H2>
          <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          The Working Funnel
        </H2>

        <Paragraph>
          The recommended progression from 200 sourced prospects to $25M+ first close:
        </Paragraph>

        <div className="space-y-3">
          {[
            { stage: "Top-of-funnel", value: "~200", desc: "Sourced LP prospects" },
            { stage: "Qualified", value: "~80", desc: "Mandate fit, check capacity screening" },
            { stage: "First meetings", value: "~35", desc: "17.5% conversion" },
            { stage: "Deep diligence", value: "~20", desc: "57% of first meetings" },
            { stage: "Soft circles", value: "~10", desc: "50% of diligence" },
            { stage: "Anchors", value: "3–5", desc: "$12-15M representation" },
            { stage: "First close target", value: "$25M+", desc: "" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <span className="px-3 py-2 text-lg font-mono font-bold rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] min-w-[80px] text-center">
                {item.value}
              </span>
              <div>
                <p className="font-medium">{item.stage}</p>
                {item.desc && <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>}
              </div>
            </div>
          ))}
        </div>

        <Callout>
          Treat this as a manufacturing process with weekly activity quotas tracked in your CRM.
        </Callout>
      </Section>

      {/* Conversion Benchmarks */}
      <Section id="conversion-benchmarks">
        <H2>
          <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Conversion Benchmarks
        </H2>

        <Paragraph>
          Research-backed insights on warm introductions:
        </Paragraph>

        <CardGrid>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">84%</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">of B2B decision makers report their buying process starts with a referral</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">3-5x</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">higher conversion from referrals than cold outreach</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">92%</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">of business buyers trust referrals from colleagues</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">2-10x</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">more effective than paid advertising (word-of-mouth)</p>
          </div>
        </CardGrid>
      </Section>

      {/* Timeline Realities */}
      <Section id="timeline-realities">
        <H2>
          <Calendar className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Timeline Realities by LP Type
        </H2>

        <div className="space-y-4">
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[var(--cq-button-primary)]" />
              <span className="font-medium">Family Offices</span>
            </div>
            <span className="px-3 py-1 text-sm rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">3-9 months</span>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-[var(--cq-button-primary)]" />
              <span className="font-medium">Fund-of-Funds & EM Platforms</span>
            </div>
            <span className="px-3 py-1 text-sm rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">2-6 months</span>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-[var(--cq-button-primary)]" />
              <span className="font-medium">Institutions (Endowments, Pensions)</span>
            </div>
            <span className="px-3 py-1 text-sm rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">12-24+ months</span>
          </div>
        </div>

        <Callout>
          Parallel processing across LP categories is recommended over serial approaches.
        </Callout>
      </Section>

      {/* Close Types */}
      <Section id="close-types">
        <H2>Single vs. Rolling Closes</H2>

        <CardGrid>
          <ContentCard title="Single Close">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Works with pre-wired LP bases; simpler but risks bottlenecks if late investors delay.
            </p>
          </ContentCard>
          <div className="p-6 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
            <h4 className="font-semibold mb-3">Rolling/Subsequent Closes</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              <strong>Now standard for emerging managers.</strong> Allows later investors to join at economic parity through equalization from original close date.
            </p>
          </div>
        </CardGrid>
      </Section>

      {/* FOMO Strategy */}
      <Section id="fomo-strategy">
        <H2>FOMO Strategy</H2>

        <div className="space-y-3">
          {[
            "Share anchor commitments transparently (with permission)",
            "Announce soft circles at conferences and investor events",
            "Use \"Five family offices committed\" language factually",
            "Maintain 506(b) compliance (no public offers) or verify accreditation for 506(c)",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Readiness Checklist */}
      <Section id="readiness-checklist">
        <H2>First Close Readiness Checklist</H2>

        <ContentCard>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>25-35%</strong> hard-circled or IC-approved</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>2+ referenceable anchors</strong></span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>3-5 deal investments</strong> queued for near-term deployment</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Service providers coordinated</strong> (admin, audit, banking)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Finalized subscription documents</strong></span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]"><strong>Optional:</strong> co-invest process, side-letter standards, sample quarterly report</span>
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* Secondaries Awareness */}
      <Section id="secondaries">
        <H2>Secondaries Awareness</H2>

        <Callout>
          The 2024 secondaries market reached record <strong>$150–$165B volume</strong>. LPs now expect GPs to address liquidity considerations even for Fund I.
        </Callout>

        <Paragraph>
          LPs now expect GPs to address:
        </Paragraph>

        <div className="space-y-3">
          {[
            "Continuation fund triggers and governance",
            "LPAC approval thresholds and fairness opinions",
            "Valuation methodology and LP disclosure timelines",
            "Wind-down policy and tail-asset management",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>

        <Paragraph>
          A clear secondaries stance signals operational maturity even for Fund I.
        </Paragraph>
      </Section>
    </HandbookChapterLayout>
  )
}
