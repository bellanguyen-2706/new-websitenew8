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
  TOCItem,
} from "@/components/handbook-chapter-layout"

const tableOfContents: TOCItem[] = [
  { id: "overview", title: "Overview", level: 1 },
  { id: "sourcing-advantage", title: "The Sourcing Advantage", level: 1 },
  { id: "three-moats", title: "Three Core Sourcing Moats", level: 1 },
  { id: "moat-network", title: "Moat #1: The Network", level: 2 },
  { id: "moat-insight", title: "Moat #2: The Insight", level: 2 },
  { id: "moat-process", title: "Moat #3: The Process", level: 2 },
  { id: "ai-workflow", title: "AI Workflow Integration", level: 1 },
  { id: "operational-excellence", title: "Operational Excellence", level: 1 },
  { id: "checklist", title: "Emerging Manager Checklist", level: 1 },
]

export default function ChapterPage() {
  return (
    <HandbookChapterLayout
      chapterIndex={1}
      title="Building Your Sourcing Edge"
      description="How to construct repeatable deal-sourcing systems that create competitive advantages. Founders prefer managers offering speed, access, and genuine help over spray-and-pray outreach."
      readTime="18 min read"
      tableOfContents={tableOfContents}
    >
      {/* Overview */}
      <Section id="overview">
        <LeadParagraph>
          This chapter teaches emerging fund managers how to construct repeatable deal-sourcing systems that create competitive advantages. The core thesis: <strong>founders prefer managers offering speed, access, and genuine help over spray-and-pray outreach.</strong>
        </LeadParagraph>
      </Section>

      {/* Sourcing Advantage */}
      <Section id="sourcing-advantage">
        <H2>The Sourcing Advantage</H2>

        <Callout>
          &quot;LPs translate this into a single screening question: Do you have unfair access, and can you prove it?&quot;
        </Callout>

        <Paragraph>
          Success requires demonstrable, measurable sourcing capabilities:
        </Paragraph>
        <BulletList
          items={[
            <><strong>Measurable sourcing channels</strong> (operators, accelerators, angels, CVCs, universities)</>,
            <><strong>Conversion tracking</strong> from intro through investment</>,
            <><strong>Documented sourcing velocity</strong> and speed</>,
            <><strong>Transparent deal logs</strong> explaining pass reasons</>,
          ]}
        />
      </Section>

      {/* Three Core Sourcing Moats */}
      <Section id="three-moats">
        <H2>Three Core Sourcing Moats</H2>
        <Paragraph>
          Building defensible sourcing requires establishing moats across three dimensions: network, insight, and process.
        </Paragraph>

        {/* Moat 1: Network */}
        <SubsectionCard id="moat-network" title="Moat #1: The Network">
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Operator Bench</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Assign quota-carrying roles to domain experts with light SLAs (one roundtable/quarter, two reference calls/month)</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Accelerator Coverage</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Map batches, track post-demo engagement, document program scorecards</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Angel Syndicates</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Monthly outreach with tracked referral links and quick feedback loops</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">CVC Relationships</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Quarterly pipeline syncs with co-invest protocols</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">University Labs</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Assigned partner ownership with monthly office hours</p>
            </div>
          </div>
        </SubsectionCard>

        {/* Moat 2: Insight */}
        <SubsectionCard id="moat-insight" title="Moat #2: The Insight">
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Market Thesis</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Counter-arguments and 5-day validation plans for each thesis</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Monthly Memo Publishing</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Specific seams with data, compliance details driving thought leadership</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Question Bank</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">8-12 queries answerable within five days that differentiate your diligence</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Advisor Moments</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Tracked in CRM (repeat consultations, KPI reviews, buyer intros)</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Insight-to-Sourcing Loop</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Connecting published theses to warm introductions</p>
            </div>
          </div>
        </SubsectionCard>

        {/* Moat 3: Process */}
        <SubsectionCard id="moat-process" title="Moat #3: The Process">
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Deal Log</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Every company reviewed with source, pass reason coded from tight categories</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Channel Attribution</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Tag origin (operator, accelerator, angel, CVC, university, content, portfolio, banker)</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Pipeline Tiers</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Dated next actions and blocking questions for each opportunity</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">Velocity SLAs</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">8-12 weeks for new themes; 4-6 weeks for mapped seams</p>
            </div>
            <div className="p-4 rounded-lg bg-background border border-[var(--cq-stroke-primary)]">
              <h4 className="font-semibold mb-2">IC Gates</h4>
              <p className="text-sm text-[var(--cq-text-secondary)]">Screen → Diligence → IC1 (with 2-page memo) → IC2 (sources/uses + plan)</p>
            </div>
          </div>
        </SubsectionCard>
      </Section>

      {/* AI Workflow Integration */}
      <Section id="ai-workflow">
        <H2>AI Workflow Integration</H2>
        <Paragraph>
          Recommendations for integrating AI tools into your sourcing and diligence workflows:
        </Paragraph>
        <CardGrid cols={2}>
          <SimpleCard
            title="AI SOP"
            description="Data policies, human-in-loop rules, and prompt versioning"
          />
          <SimpleCard
            title="Research Co-pilot"
            description="Founder sourcing, signal detection, and diligence memo drafting"
          />
          <SimpleCard
            title="Portfolio KPI Collection"
            description="Feeding LP comms and founder enablement playbooks"
          />
          <SimpleCard
            title="Data Room Governance"
            description="PII scrubbing and access controls"
          />
        </CardGrid>
        <div className="mt-4">
          <SimpleCard
            title="Monthly Red-Team Testing"
            description="Test for hallucinations and data leaks regularly"
          />
        </div>
      </Section>

      {/* Operational Excellence */}
      <Section id="operational-excellence">
        <H2>Operational Excellence</H2>
        <Paragraph>
          Standards across key operational areas that LPs will evaluate:
        </Paragraph>
        <div className="space-y-4">
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <h4 className="font-semibold mb-2">AML/KYC</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">Document collection (3-5 days), screening (24-48 hours), exceptions (72 hours)</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <h4 className="font-semibold mb-2">Cybersecurity</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">SAML/SSO, MFA, DLP, vendor audits, annual penetration tests</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <h4 className="font-semibold mb-2">Valuation</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">Published policy with frequency, methods by instrument, challenge process</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <h4 className="font-semibold mb-2">Conflicts</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">Co-invest allocation tree, disclosure triggers, LPAC notification templates</p>
          </div>
          <div className="p-5 rounded-xl border border-[var(--cq-stroke-primary)] bg-background">
            <h4 className="font-semibold mb-2">Reporting</h4>
            <p className="text-sm text-[var(--cq-text-secondary)]">Monthly dashboard (MRR, margin, runway, hiring, churn); quarterly ILPA-aligned packs</p>
          </div>
        </div>
      </Section>

      {/* Emerging Manager Checklist */}
      <Section id="checklist">
        <H2>Emerging Manager Checklist</H2>
        <Paragraph>
          Key deliverables to complete before fundraising:
        </Paragraph>
        <ContentCard>
          <BulletList
            items={[
              <><strong>3–5 page sourcing OS</strong> defining lead vs. referral vs. inbound</>,
              <><strong>Quarterly channel conversion</strong> and velocity reports</>,
              <><strong>Deal log with 100+ companies</strong> tagged by source and coded pass reasons</>,
              <><strong>One-pagers on AML/KYC, valuation, conflicts, cybersecurity</strong> with sample memos</>,
            ]}
          />
        </ContentCard>
      </Section>
    </HandbookChapterLayout>
  )
}
