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
  { id: "landscape", title: "The Landscape Shift", level: 1 },
  { id: "performance", title: "Performance Presentation Rules", level: 1 },
  { id: "testimonials", title: "Testimonials & Third-Party Ratings", level: 1 },
  { id: "case-studies", title: "Case Studies & Track Record", level: 1 },
  { id: "books-records", title: "Rule 204-2 Books & Records", level: 1 },
  { id: "red-flags", title: "Red Flags", level: 1 },
  { id: "playbook", title: "Practical Compliance Playbook", level: 1 },
  { id: "eu-parallels", title: "EU Parallels (MiFID II/ESMA)", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={3}
      title="US Marketing Rules & SEC Compliance"
      description="Understanding the SEC Marketing Rule (Advisers Act Rule 206(4)-1) and practical compliance for emerging asset managers raising Fund I or II in 2025-2026."
      readTime="15 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter addresses the SEC Marketing Rule and practical compliance for emerging asset managers. Building compliance infrastructure treating marketing materials as regulatory filings enables faster fundraising and exam readiness.
        </LeadParagraph>
      </Section>

      {/* Landscape Shift */}
      <Section id="landscape">
        <H2>The Landscape Shift</H2>

        <div className="space-y-4">
          <ContentCard title="Private Fund Adviser Rules">
            <p className="text-sm text-[var(--cq-text-secondary)]">Vacated by the Fifth Circuit on June 5, 2024; the SEC chose not to seek rehearing. Managers should maintain operational infrastructure voluntarily rather than per regulatory mandate.</p>
          </ContentCard>
          <WarningCard>
            <strong>Marketing Rule Status:</strong> Fully effective since November 2022 and a <strong>top SEC examination priority</strong>. The Division of Examinations flagged recurring deficiencies in April 2024.
          </WarningCard>
          <div className="p-5 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
            <h4 className="font-semibold mb-2 text-red-800 dark:text-red-200">Enforcement Activity</h4>
            <p className="text-sm text-red-800 dark:text-red-200">September 2024 coordinated sweep charged nine RIAs with Marketing Rule violations, signaling continued scrutiny.</p>
          </div>
        </div>
      </Section>

      {/* Performance Presentation */}
      <Section id="performance">
        <H2>Performance Presentation Rules</H2>

        <div className="space-y-4">
          <ContentCard title="Gross vs. Net Parity">
            <p className="text-sm text-[var(--cq-text-secondary)]">Net must appear alongside gross for identical periods and methods with <strong>equal prominence</strong> (same slide, font size, visual placement).</p>
          </ContentCard>
          <ContentCard title="Composites & Carve-outs">
            <p className="text-sm text-[var(--cq-text-secondary)]">Create a 2-3 page Composite Methodology Memo documenting inclusion/exclusion rules, weighting approaches, and netting assumptions.</p>
          </ContentCard>
          <ContentCard title="Hypothetical Performance">
            <p className="text-sm text-[var(--cq-text-secondary)]">Must include clear watermarks, assumptions, limitations, and restricted distribution (e.g., LP prospects only, not public websites).</p>
          </ContentCard>
          <ContentCard title="Benchmarks">
            <p className="text-sm text-[var(--cq-text-secondary)]">Verify appropriateness and disclose material differences; maintain one-page Benchmark Selection Memos.</p>
          </ContentCard>
          <ContentCard title="Material Modifications">
            <p className="text-sm text-[var(--cq-text-secondary)]">Split pre-/post-change periods and explain strategy shifts.</p>
          </ContentCard>
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials">
        <H2>Testimonials & Third-Party Ratings</H2>

        <Paragraph>
          Managers must disclose the following when using testimonials or ratings:
        </Paragraph>

        <ContentCard>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Client/investor status of promoters</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Compensation and conflicts</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Rating criteria and time periods</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-[var(--cq-text-secondary)]">Avoid cherry-picking without context or representativeness explanation</span>
            </li>
          </ul>
        </ContentCard>
      </Section>

      {/* Case Studies */}
      <Section id="case-studies">
        <H2>Case Studies & Track Record</H2>

        <CardGrid>
          <SimpleCard
            title="Selection Discipline"
            description="Define before writing (e.g., &quot;one win, base, loss&quot;)"
          />
          <SimpleCard
            title="Separate Labeling"
            description="Distinguish angel vs. fund outcomes clearly"
          />
          <SimpleCard
            title="Gross or Net"
            description="Specify at deal level with clear methodology"
          />
          <SimpleCard
            title="Template Usage"
            description="One-page per deal with clear data sources"
          />
        </CardGrid>
      </Section>

      {/* Books & Records */}
      <Section id="books-records">
        <H2>Rule 204-2 Books & Records</H2>

        <Callout>
          Retain for five years (first two years in principal office):
        </Callout>

        <div className="space-y-3">
          {[
            "Performance workpapers with visible formulas",
            "Composite methodology memos",
            "Hypothetical performance models and change logs",
            "Benchmark selection documentation",
            "Testimonial/ratings packets with consents and conflicts",
            "Marketing approval workflows and distribution lists",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Red Flags */}
      <Section id="red-flags">
        <H2>Red Flags</H2>

        <div className="space-y-3">
          {[
            "Gross IRR/MOIC in bold with net relegated to footnotes",
            "Hypothetical performance lacking labels or audience controls",
            "Case studies showing only winners without context",
            "Testimonials or ratings missing required disclosures",
            "Inability to produce substantiation within hours",
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-800">
              <p className="text-sm text-red-800 dark:text-red-200">{item}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Playbook */}
      <Section id="playbook">
        <H2>Practical Compliance Playbook</H2>

        <Paragraph>
          Seven-piece toolkit implementable within one week:
        </Paragraph>

        <CardGrid>
          {[
            { num: "1", title: "Performance Compliance Memo", desc: "4-6 pages covering all presentation rules" },
            { num: "2", title: "Benchmark Selection Memo", desc: "One per index with appropriateness rationale" },
            { num: "3", title: "Marketing Review SOP", desc: "Gross/net checks and approval workflow" },
            { num: "4", title: "Testimonial & Rating Packets", desc: "Consents, disclosures, and conflicts" },
            { num: "5", title: "Case Study Methodology Note", desc: "Selection criteria and presentation rules" },
            { num: "6", title: "Hypothetical Performance Controls", desc: "Watermarks, audience restrictions, assumptions" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-xs font-bold">{item.num}</span>
                <h4 className="font-semibold">{item.title}</h4>
              </div>
              <p className="text-sm text-[var(--cq-text-secondary)]">{item.desc}</p>
            </div>
          ))}
        </CardGrid>
        <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background mt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-full bg-[var(--cq-button-primary)] text-white flex items-center justify-center text-xs font-bold">7</span>
            <h4 className="font-semibold">Documentation Workflow</h4>
          </div>
          <p className="text-sm text-[var(--cq-text-secondary)]">Approval and retention procedures</p>
        </div>
      </Section>

      {/* EU Parallels */}
      <Section id="eu-parallels">
        <H2>EU Parallels (MiFID II/ESMA)</H2>

        <Paragraph>
          For cross-border managers:
        </Paragraph>

        <div className="space-y-3">
          {[
            "Ensure communications are \"fair, clear and not misleading\"",
            "Document performance comparators with appropriateness rationale",
            "Substantiate ESG/sustainability claims with evidence",
            "Align marketing with mandatory AIFMD Article 23 disclosures",
            "Maintain NCA approval matrices and translation records",
            "For dual-marketing: use U.S. standards as baseline, add 2-page MiFID II alignment note",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-[var(--cq-stroke-primary)] bg-background">
              <CheckCircle2 className="w-5 h-5 text-[var(--cq-button-primary)] mt-0.5 flex-shrink-0" />
              <span className="text-sm text-[var(--cq-text-secondary)]">{item}</span>
            </div>
          ))}
        </div>
      </Section>
    </HandbookChapterLayout>
  )
}
