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
import { CheckCircle2, Target, MessageSquare, TrendingUp, Users, FileText, AlertTriangle } from "lucide-react"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "sales-process", title: "Treat It Like a Sales Process", level: 1 },
  { id: "mastering-pitch", title: "Mastering the Pitch", level: 1 },
  { id: "handling-no", title: "Handling \"No\"", level: 1 },
  { id: "building-momentum", title: "Building Momentum", level: 1 },
  { id: "anchor-mechanics", title: "Anchor LP Close Mechanics", level: 1 },
  { id: "side-letter", title: "Side-Letter Playbook", level: 1 },
  { id: "first-close-execution", title: "First Close Execution", level: 1 },
  { id: "common-mistakes", title: "Common Mistakes", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={7}
      title="Running Your Fundraising Process"
      description="Executing a structured fundraising process as a disciplined sales operation, from CRM management to closing your first anchor LPs."
      readTime="22 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter guides emerging asset managers through executing a structured fundraising process, treating it as a disciplined sales operation rather than a solicitation effort.
        </LeadParagraph>
      </Section>

      {/* Sales Process */}
      <Section id="sales-process">
        <H2>
          <Target className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Treat It Like a Sales Process
        </H2>

        <div className="space-y-6">
          <ContentCard title="CRM Implementation">
            <p className="text-sm text-[var(--cq-text-secondary)] mb-3">
              Use platforms like Pipedrive, HubSpot, or CapQ as your central information repository.
            </p>
            <p className="text-sm text-[var(--cq-text-secondary)]">
              For each prospect, track: decision-maker details, AUM ranges, typical investment sizes, strategy mandates, regulatory classification, document versions, and compliance timelines (15-day SEC Form D filing requirement).
            </p>
          </ContentCard>

          <ContentCard title="Follow-up Cadence">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Day 3</span>
                <span className="text-sm text-[var(--cq-text-secondary)]">Recap with case examples</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Day 10</span>
                <span className="text-sm text-[var(--cq-text-secondary)]">Administrator/auditor scheduling</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)]">Day 21</span>
                <span className="text-sm text-[var(--cq-text-secondary)]">Side-letter terms and close timelines</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-medium rounded bg-[var(--cq-surface-secondary)] text-[var(--cq-text-secondary)]">Monthly</span>
                <span className="text-sm text-[var(--cq-text-secondary)]">Pipeline updates</span>
              </div>
            </div>
          </ContentCard>

          <ContentCard title="Status Tracking Categories">
            <div className="grid sm:grid-cols-2 gap-2">
              {[
                { status: "Interested", desc: "Initial meeting confirmed" },
                { status: "Diligence", desc: "Room access granted" },
                { status: "Soft Circle", desc: "Amount and target close documented" },
                { status: "Negotiating", desc: "Documentation under review" },
                { status: "Committed", desc: "Papers signed or IC-approved" },
              ].map((item, i) => (
                <div key={i} className="p-2 rounded bg-[var(--cq-surface-secondary)]/50">
                  <p className="text-sm"><strong>{item.status}:</strong> {item.desc}</p>
                </div>
              ))}
            </div>
          </ContentCard>
        </div>
      </Section>

      {/* Mastering the Pitch */}
      <Section id="mastering-pitch">
        <H2>
          <MessageSquare className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Mastering the Pitch
        </H2>

        <Callout>
          Open with a concise thesis statement, then follow a three-act framework: &quot;why you,&quot; &quot;why now,&quot; and &quot;why this strategy.&quot;
        </Callout>

        <div className="space-y-4">
          <ContentCard title="&quot;Why You&quot; Narrative Components">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Owned access channels with specific community names and monthly volume metrics</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Underwriting asymmetry through documented checklists and win-rate improvements</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Post-investment operating cadence with named accountability</span>
              </li>
            </ul>
          </ContentCard>

          <ContentCard title="Execution Proof">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Sourcing funnel metrics (intros to conversions)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Underwriting quality controls with kill-criteria</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Portfolio math with realistic loss distributions</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">DPI paths showing distribution mechanics</span>
              </li>
            </ul>
          </ContentCard>
        </div>
      </Section>

      {/* Handling No */}
      <Section id="handling-no">
        <H2>Handling &quot;No&quot;</H2>

        <div className="space-y-4">
          <ContentCard title="Precision Translation">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Conduct brief clarification conversations to determine whether the objection concerns timing, missing documentation, fund sizing, or specific policy areas. <strong>Most rejections indicate &quot;not now&quot; rather than permanent disinterest.</strong>
            </p>
          </ContentCard>

          <ContentCard title="Feedback-to-Specs Conversion">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Treat objections as product requirements. If multiple prospects flag expense allocation, publish detailed decision trees. If valuation cadence raises concerns, provide frequency standards and sample memos.
            </p>
          </ContentCard>

          <ContentCard title="Nurture Strategy">
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Quarterly ILPA-style updates showing portfolio activity</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Monthly sector memos identifying solved problems</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Quarterly policy updates</span>
              </li>
            </ul>
          </ContentCard>
        </div>
      </Section>

      {/* Building Momentum */}
      <Section id="building-momentum">
        <H2>
          <TrendingUp className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Building Momentum
        </H2>

        <ContentCard title="Anchor Strategy">
          <p className="text-sm text-[var(--cq-text-secondary)] mb-3">
            Target 6-8 realistic anchor candidates initially, aiming to close 2-3 within the first 3-4 months.
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Time-bounded early-bird fee reductions</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Documented co-invest priority</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">Clean side-letter structures</span>
            </li>
          </ul>
        </ContentCard>

        <ContentCard title="Communication Timeline">
          <div className="space-y-2">
            {[
              { time: "T-28", action: "Announce first-close window with factsheet" },
              { time: "T-21", action: "Publish updated FAQs and policy upgrades" },
              { time: "T-14", action: "Share operator case study" },
              { time: "T-7", action: "Confirm wiring and equalization logistics" },
              { time: "Close", action: "Private notification of capital closing" },
              { time: "T+7-30", action: "Distribute reporting sample and log new prospects" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="px-2 py-1 text-xs font-mono font-medium rounded bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] w-16 text-center">{item.time}</span>
                <span className="text-sm text-[var(--cq-text-secondary)]">{item.action}</span>
              </div>
            ))}
          </div>
        </ContentCard>
      </Section>

      {/* Anchor Mechanics */}
      <Section id="anchor-mechanics">
        <H2>
          <Users className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Anchor LP Close Mechanics
        </H2>

        <div className="space-y-4">
          <ContentCard title="Timeline Architecture">
            <p className="text-sm text-[var(--cq-text-secondary)]">
              Target anchor closings within 2-3 weeks of each other across months 3-4. Parallel diligence processes compress timelines. First anchor signatures create momentum through social-proof effects.
            </p>
          </ContentCard>

          <ContentCard title="Negotiation Framework">
            <p className="text-sm text-[var(--cq-text-secondary)] mb-3">
              Anchors prioritize clarity and speed over exotic terms. Standard offerings include:
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Time-bounded early-bird fee reductions (e.g., 1.75% vs. 2.0%)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">Co-invest priority with published eligibility rules</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--cq-text-secondary)]">LPAC observer seats with transparent calendar</span>
              </li>
            </ul>
          </ContentCard>
        </div>
      </Section>

      {/* Side-Letter Playbook */}
      <Section id="side-letter">
        <H2>
          <FileText className="w-8 h-8 text-[var(--cq-button-primary)] inline-block mr-3" />
          Side-Letter Playbook
        </H2>

        <Paragraph>
          Side letters customize terms for individual LPs while maintaining fund cohesion. Key principles:
        </Paragraph>

        <CardGrid>
          <SimpleCard
            title="Standard Templates"
            description="Use standard templates for common requests"
          />
          <SimpleCard
            title="Feasibility Checks"
            description="Strict operational feasibility checks"
          />
          <SimpleCard
            title="Fund-Finance Compatibility"
            description="Fund-finance compatibility verification"
          />
          <SimpleCard
            title="Document Tracking"
            description="Document in tracker paired with MFN policy"
          />
        </CardGrid>
      </Section>

      {/* First Close Execution */}
      <Section id="first-close-execution">
        <H2>First Close Execution (Final 4 Weeks)</H2>

        <ContentCard title="Coordination Checklist">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h5 className="font-medium text-sm mb-2">Legal</h5>
              <p className="text-xs text-[var(--cq-text-secondary)]">PPM finalized, side-letter forms cleared</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h5 className="font-medium text-sm mb-2">Admin</h5>
              <p className="text-xs text-[var(--cq-text-secondary)]">Service agreements signed, equalization calculator ready</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h5 className="font-medium text-sm mb-2">Banking</h5>
              <p className="text-xs text-[var(--cq-text-secondary)]">Wire test completed, signatories authorized</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h5 className="font-medium text-sm mb-2">Regulatory</h5>
              <p className="text-xs text-[var(--cq-text-secondary)]">Form D timing tracked, state notices scheduled</p>
            </div>
          </div>
        </ContentCard>
      </Section>

      {/* Common Mistakes */}
      <Section id="common-mistakes">
        <H2>
          <AlertTriangle className="w-8 h-8 text-amber-500 inline-block mr-3" />
          Common Mistakes
        </H2>

        <div className="space-y-3">
          {[
            { title: "Rushing Before Pipeline Maturity", desc: "Ensure 3-5 investment-ready memos exist before first-close marketing" },
            { title: "Messaging Inconsistency", desc: "Maintain a frozen Master DDQ mapped to ILPA standards with change log" },
            { title: "Missed Follow-ups", desc: "Set CRM SLAs: 4-hour meeting recaps, 48-hour Q&A turnaround" },
            { title: "Over-promised Performance", desc: "Publish realistic pacing ranges, reserves policies, and loss-ratio assumptions" },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
              <p className="font-medium text-amber-800 dark:text-amber-200 mb-1">{item.title}</p>
              <p className="text-sm text-amber-700 dark:text-amber-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </HandbookChapterLayout>
  )
}
