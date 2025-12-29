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
import { CheckCircle2, FileText, Calendar, BarChart3, Shield, Mail, Users, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "quarterly-reporting", title: "Quarterly Reporting Standard", level: 1 },
  { id: "core-components", title: "Core Report Components", level: 1 },
  { id: "emerging-manager-tone", title: "Emerging Manager Tone", level: 1 },
  { id: "performance-narrative", title: "Year 1-2 Performance Narrative", level: 1 },
  { id: "audit-process", title: "Audit Process Essentials", level: 1 },
  { id: "communication-cadence", title: "Communication Cadence", level: 1 },
  { id: "regulatory-alignment", title: "Regulatory Alignment", level: 1 },
  { id: "fund-ii-groundwork", title: "Fund II Groundwork", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={10}
      title="LP Reporting & Communication"
      description="Systematic LP reporting in Years 1-2—quarterly standards, management letters, audit readiness, and the communication cadence that builds Fund II credibility."
      readTime="16 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter establishes a systematic approach to LP reporting during Years 1-2. The central thesis: consistency, transparency, and operational rigor are the foundations for Fund II credibility. LPs evaluate emerging managers not just on returns, but on communication quality—predictable reporting signals institutional readiness.
        </LeadParagraph>
      </Section>

      {/* Quarterly Reporting Standard */}
      <Section id="quarterly-reporting">
        <H2>
          <Calendar className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Quarterly Reporting Standard
        </H2>

        <Paragraph>
          Establish fixed deadlines and stick to them. LPs benchmark managers against peers on timeliness:
        </Paragraph>

        <div className="space-y-3 mb-6">
          {[
            { quarter: "Q1", deadline: "April 30", note: "45-60 days post-quarter" },
            { quarter: "Q2", deadline: "July 31", note: "45-60 days post-quarter" },
            { quarter: "Q3", deadline: "October 31", note: "45-60 days post-quarter" },
            { quarter: "Q4 (Audited)", deadline: "February 28", note: "Draft financials, audit pending" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <span className="px-3 py-2 text-sm font-mono font-bold rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] min-w-[60px] text-center">
                {item.quarter}
              </span>
              <div className="flex-1">
                <p className="font-medium">{item.deadline}</p>
                <p className="text-sm text-[var(--cq-text-secondary)]">{item.note}</p>
              </div>
            </div>
          ))}
        </div>

        <ContentCard title="Internal Process Controls">
          <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Assign single report owner with documented internal SLAs
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              T+40 internal sign-off, T+45-60 distribution for Q1-Q3
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Use version control (&quot;v1.0 Prelim&quot; → &quot;v1.1 Final&quot;) with change logs
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Pre-brief LPAC/anchors 3-5 business days before material negative news
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* Core Report Components */}
      <Section id="core-components">
        <H2>
          <FileText className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Core Report Components
        </H2>

        <div className="space-y-6">
          <ContentCard title="Management Letter (2-3 pages)">
            <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                One-paragraph executive summary
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                Portfolio updates (5-8 company snapshots with dated events, KPIs)
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                Deployment & reserves status
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                Risk & liquidity narrative
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                90-day outlook with IC calendar
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Financial Statements">
            <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                Balance sheet and investment schedule
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                Statement of operations and capital account rollforwards
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                ILPA v2.0 fee reconciliation
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Supplemental Materials">
            <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                Company KPI one-pagers
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                Valuation methodology excerpts
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                Reserves plan & pipeline
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                ILPA Performance Template (net and gross equally prominent)
              </li>
            </ul>
          </ContentCard>
        </div>

        <ContentCard title="Sample Quarterly Outline">
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--cq-text-secondary)]">
            <div>
              <p><strong>Page 1:</strong> Cover + Executive Summary</p>
              <p><strong>Pages 2-3:</strong> Portfolio Snapshots</p>
              <p><strong>Pages 4-6:</strong> Financials + ILPA Extracts</p>
            </div>
            <div>
              <p><strong>Page 7:</strong> Performance Table</p>
              <p><strong>Page 8:</strong> Reserves & Pipeline</p>
              <p><strong>Appendix:</strong> Valuation Policy, Side-Letter MFN, Glossary</p>
            </div>
          </div>
        </ContentCard>
      </Section>

      {/* Emerging Manager Tone */}
      <Section id="emerging-manager-tone">
        <H2>Emerging Manager Tone (2025)</H2>

        <Paragraph>
          The most successful emerging managers lead with transparency over perfection:
        </Paragraph>

        <div className="space-y-3">
          {[
            "Plainly state missed milestones with fixes—don't hide bad news",
            "Explain drivers behind every metric with context and outlook",
            "Pre-brief anchors on down rounds or covenant breaches",
            "Include dated value-add vignettes tied to KPI movement",
            "Maintain consistent structure and scannable format quarterly",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>

        <Callout>
          <AlertCircle className="w-4 h-4 inline-block mr-2" />
          Consistency matters more than perfection. LPs prefer predictable, honest updates over polished but sporadic communication.
        </Callout>
      </Section>

      {/* Performance Narrative */}
      <Section id="performance-narrative">
        <H2>
          <BarChart3 className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Year 1-2 Performance Narrative
        </H2>

        <Paragraph>
          Acknowledge typical J-curve dynamics and set realistic expectations:
        </Paragraph>

        <CardGrid>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">0.5-0.7x</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">Typical Year 1 MOIC</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-3xl font-serif text-[var(--cq-button-primary)] mb-2">0.8-1.2x</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">Typical Year 2 MOIC</p>
          </div>
        </CardGrid>

        <div className="space-y-3">
          {[
            "Reference Cambridge Associates benchmarks for peer context",
            "Emphasize deployment pacing, milestone achievement, early standouts",
            "Tie commentary to ILPA Performance Template fields",
            "Explain variance crisply, show DPI bridge",
            "Include 12-24 month catalyst outlook",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Audit Process */}
      <Section id="audit-process">
        <H2>Audit Process (Year 1 Essentials)</H2>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-2xl font-serif text-[var(--cq-button-primary)] mb-2">January</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">Target fieldwork start</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-2xl font-serif text-[var(--cq-button-primary)] mb-2">February</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">Draft circulation</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background text-center">
            <p className="text-2xl font-serif text-[var(--cq-button-primary)] mb-2">Feb 28 / Mar 15</p>
            <p className="text-sm text-[var(--cq-text-secondary)]">Final issuance</p>
          </div>
        </div>

        <ContentCard title="Auditor Selection Criteria">
          <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Big Four or mid-market specialists with VC/PE experience
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              ASC 820 and carry/waterfall expertise
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Cost range: $20k-$100k+ depending on complexity and entity count
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              Budget 8-10 week timeline with mini-Gantt and owner accountability
            </li>
          </ul>
        </ContentCard>

        <ContentCard title="What Auditors Test">
          <div className="grid sm:grid-cols-2 gap-3 text-sm text-[var(--cq-text-secondary)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
              Valuations (ASC 820)
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
              Capital/carry mechanics
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
              Expense classifications
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
              Existence/rights verification
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)]" />
              Related party transactions
            </div>
          </div>
        </ContentCard>
      </Section>

      {/* Communication Cadence */}
      <Section id="communication-cadence">
        <H2>
          <Mail className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Monthly Communication Cadence
        </H2>

        <Paragraph>
          Choose a cadence that matches your resources, then stick to it:
        </Paragraph>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl border border-[var(--cq-button-primary)]/30 bg-[var(--cq-badge-blue)]">
            <Badge variant="secondary" className="mb-3">Option A</Badge>
            <h4 className="font-semibold mb-2">Monthly Newsletter</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Formal one-page newsletter with portfolio KPIs, changes, and asks.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <Badge variant="secondary" className="mb-3">Option B</Badge>
            <h4 className="font-semibold mb-2">Casual Updates</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Two-paragraph casual email on notable events as they occur.
            </p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <Badge variant="secondary" className="mb-3">Option C</Badge>
            <h4 className="font-semibold mb-2">Quarterly + Annual</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Quarterly reports plus annual meeting only (if resource-constrained).
            </p>
          </div>
        </div>

        <Callout>
          Consistency matters more than frequency. Pick a cadence and never miss a deadline.
        </Callout>
      </Section>

      {/* Regulatory Alignment */}
      <Section id="regulatory-alignment">
        <H2>
          <Shield className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Regulatory Alignment
        </H2>

        <ContentCard title="SEC Marketing Rule (206(4)-1)">
          <ul className="space-y-2 text-sm text-[var(--cq-text-secondary)]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Net performance must be shown with equal prominence alongside gross for identical periods
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Maintain substantiation workpapers for all performance claims
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Disclose assumptions for hypothetical returns
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              Restrict appropriate-audience distribution per policies
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* Fund II Groundwork */}
      <Section id="fund-ii-groundwork">
        <H2>
          <Users className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Fund II Groundwork
        </H2>

        <Paragraph>
          Your Fund I reporting cadence directly impacts Fund II fundraising:
        </Paragraph>

        <div className="space-y-3 mb-6">
          {[
            "Quarterly consistency plus 2-3 crisp case studies outweigh slogans",
            "Predictable annual meeting + quarterly pack + year-end summary letter",
            "Update third-party data (PitchBook/Crunchbase) post-close for allocator triangulation",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>

        <ContentCard title="LP Evaluation Criteria (Years 1-2)">
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-[var(--cq-text-secondary)]">
            <div>
              <p className="font-medium text-[var(--cq-text-primary)] mb-2">Timeliness & Accuracy</p>
              <p>Fixed calendar, tie-outs, ILPA template integration, change logs</p>
            </div>
            <div>
              <p className="font-medium text-[var(--cq-text-primary)] mb-2">Story Consistency</p>
              <p>Management letter, financials, dashboards reconcile line-by-line</p>
            </div>
            <div>
              <p className="font-medium text-[var(--cq-text-primary)] mb-2">Audit Readiness</p>
              <p>Live PBC checklist, valuation memos per company, carry/waterfall pre-computed</p>
            </div>
            <div>
              <p className="font-medium text-[var(--cq-text-primary)] mb-2">Comparative Context</p>
              <p>Explain variance crisply, show DPI bridge, include catalyst outlook</p>
            </div>
          </div>
        </ContentCard>
      </Section>
    </HandbookChapterLayout>
  )
}
