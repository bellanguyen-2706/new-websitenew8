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
import { CheckCircle2, Users, Building2, Briefcase, Landmark, TrendingUp, Target } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "archetypes", title: "Four Core LP Archetypes", level: 1 },
  { id: "family-offices", title: "Family Offices", level: 2 },
  { id: "fof", title: "Fund-of-Funds", level: 2 },
  { id: "hnwi", title: "High-Net-Worth Individuals", level: 2 },
  { id: "institutions", title: "Institutions", level: 2 },
  { id: "private-wealth", title: "Private Wealth Channel", level: 1 },
  { id: "anchor-strategy", title: "Anchor LP Strategy", level: 1 },
  { id: "targeting-mechanics", title: "Targeting Mechanics", level: 1 },
  { id: "compliance", title: "Compliance Notes", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={6}
      title="LP Targeting 2025"
      description="A comprehensive guide to identifying and engaging Limited Partners (LPs) for first and second-time funds, matching your fund's story to appropriate LP archetypes."
      readTime="16 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          Raising your first or second fund in 2025-2026 means matching your story to the right LP archetypes and sequencing outreach for speed. Family offices value agility and founder access, with decision cycles measured in quarters rather than years.
        </LeadParagraph>
      </Section>

      {/* Four Core Archetypes */}
      <Section id="archetypes">
        <H2>
          <Users className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Four Core LP Archetypes
        </H2>

        {/* Family Offices */}
        <SubsectionCard id="family-offices" title="1. Family Offices">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-[var(--cq-button-primary)]" />
            <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$50k–$250k typical</span>
          </div>

          <p className="text-[var(--cq-text-secondary)] mb-4">
            Family offices prioritize specialist edge, visible sourcing engines, and customizable mandates.
          </p>

          <h4 className="font-medium mb-2">Three Decision-Making Constituencies:</h4>
          <div className="grid sm:grid-cols-3 gap-3 mb-4">
            <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <p className="text-sm font-medium">Wealth Creators</p>
              <p className="text-xs text-[var(--cq-text-secondary)]">Capital preservation, governance</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <p className="text-sm font-medium">Gen 2/3</p>
              <p className="text-xs text-[var(--cq-text-secondary)]">Themes, networks, playbooks</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <p className="text-sm font-medium">Professional Staff</p>
              <p className="text-xs text-[var(--cq-text-secondary)]">ILPA documentation, calendars</p>
            </div>
          </div>

          <p className="text-sm text-[var(--cq-text-secondary)]">
            <strong>Timeline:</strong> 3-4 month diligence process
          </p>
        </SubsectionCard>

        {/* Fund-of-Funds */}
        <SubsectionCard id="fof" title="2. Fund-of-Funds & EM Platforms">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-[var(--cq-button-primary)]" />
            <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$250k–$1M+</span>
          </div>

          <p className="text-[var(--cq-text-secondary)] mb-4">
            These entities are &quot;set up to find, underwrite, and scale new managers.&quot;
          </p>

          <h4 className="font-medium mb-2">Key Expectations:</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Attribution clarity with measurable sourcing wedges</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">ILPA-style reporting samples</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">One-page Sourcing Engine and detailed case studies</span>
            </li>
          </ul>

          <p className="text-sm text-[var(--cq-text-secondary)] mt-4">
            <strong>Timeline:</strong> 3-6 months if materials are complete
          </p>
        </SubsectionCard>

        {/* HNWIs */}
        <SubsectionCard id="hnwi" title="3. High-Net-Worth Individuals">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-[var(--cq-button-primary)]" />
            <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$25k–$100k via feeders</span>
          </div>

          <h4 className="font-medium mb-2">Three Useful Personas:</h4>
          <div className="space-y-2 mb-4">
            <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <p className="text-sm"><strong>Operator-Angels:</strong> Seeking product proximity</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <p className="text-sm"><strong>Serial Allocators:</strong> Focused on pacing and co-invest access</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <p className="text-sm"><strong>RIA-Platform Clients:</strong> Want streamlined reporting</p>
            </div>
          </div>

          <p className="text-sm text-[var(--cq-text-secondary)]">
            Private-wealth platforms through RIAs lower minimums by aggregating smaller tickets into single feeders.
          </p>
        </SubsectionCard>

        {/* Institutions */}
        <SubsectionCard id="institutions" title="4. Institutions">
          <div className="flex items-center gap-2 mb-4">
            <Landmark className="w-5 h-5 text-[var(--cq-button-primary)]" />
            <span className="px-2 py-1 text-xs rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">$1M+ • 12-24 month diligence</span>
          </div>

          <p className="text-[var(--cq-text-secondary)] mb-4">
            Most institutions won&apos;t anchor first-time funds without prior relationships.
          </p>

          <h4 className="font-medium mb-2">&quot;Institutional-Ready&quot; Requirements:</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Written governance policies</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Named operating staff</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">ILPA-aligned reporting and controls evidence</span>
            </li>
          </ul>

          <p className="text-sm text-[var(--cq-text-secondary)] mt-4">
            DFIs specifically demand ESMS, anti-corruption frameworks, and impact reporting.
          </p>
        </SubsectionCard>
      </Section>

      {/* Private Wealth */}
      <Section id="private-wealth">
        <H2>
          <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Private Wealth as a Growth Channel
        </H2>

        <Callout>
          <p className="font-medium text-lg mb-2">
            Private wealth is the fastest-growing route into alternatives
          </p>
          <p>
            Industry projections suggest wealth-channel alternatives AUM could reach <strong>$3.03T by 2029 (17% CAGR)</strong>.
          </p>
        </Callout>

        <Paragraph>
          EU ELTIF 2.0 reforms (effective January 2024 and October 2024) enable semi-liquid distribution through periodic-redemption mechanisms.
        </Paragraph>
      </Section>

      {/* Anchor Strategy */}
      <Section id="anchor-strategy">
        <H2>
          <Target className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Anchor LP Strategy
        </H2>

        <Paragraph>
          Securing one to two anchors early validates your thesis and compresses others&apos; decision timelines.
        </Paragraph>

        <ContentCard title="Anchors Typically Seek:">
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Modest economics (early-bird fee reductions)</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Co-invest priority</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Flexible side-letter terms</span>
            </li>
          </ul>
          <p className="text-sm text-[var(--cq-text-secondary)] mt-4">
            They become proof points for later LPs.
          </p>
        </ContentCard>
      </Section>

      {/* Targeting Mechanics */}
      <Section id="targeting-mechanics">
        <H2>Targeting Mechanics</H2>

        <CardGrid>
          <ContentCard title="Database Tools">
            <ul className="space-y-1 text-sm text-[var(--cq-text-secondary)]">
              <li>• FINTRX</li>
              <li>• Preqin</li>
              <li>• LinkedIn Sales Navigator</li>
              <li>• 4Degrees</li>
              <li>• Altss</li>
            </ul>
          </ContentCard>
          <ContentCard title="Funnel Math">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Plan for <strong>200+ targets</strong> to achieve first-close goals. Current markets show single-digit conversion from first meeting to soft commit without anchors.
            </p>
          </ContentCard>
        </CardGrid>

        <ContentCard title="Data-Room Essentials for All Archetypes">
          <div className="grid sm:grid-cols-2 gap-2">
            {[
              "Attribution schedules",
              "Sourcing-engine PDFs",
              "ILPA-style reporting samples",
              "FAQ documents (minimums, capital-call timing, tax)",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
              </div>
            ))}
          </div>
        </ContentCard>
      </Section>

      {/* Compliance */}
      <Section id="compliance">
        <H2>Compliance & Regulatory Notes</H2>

        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-sm"><strong>Marketing Hygiene:</strong> Gross performance must be displayed with equal prominence to net figures</p>
          </div>
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-sm"><strong>Tax Clarity:</strong> K-1 timing and PFIC/UBTI exposures should be clearly stated</p>
          </div>
          <div className="p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
            <p className="text-sm"><strong>Suitability:</strong> Risk factors and concentration caps require documentation for RIA placements</p>
          </div>
        </div>

        <Callout>
          <strong>Key Takeaway:</strong> Thoughtful sequencing—prioritizing family offices and FoFs for early closes while building proof for later institutional anchors—compresses time-to-first-close and reduces execution risk.
        </Callout>
      </Section>
    </HandbookChapterLayout>
  )
}
