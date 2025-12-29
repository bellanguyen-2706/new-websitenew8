# Page Review System Design

**Date:** December 28, 2025
**Status:** Approved
**Author:** Claude Code

---

## Overview

An automated two-stage review system that evaluates CQ website pages against 10 expert design reviewers, outputting a prioritized action list. The system uses parallel agents, a persistent Q&A knowledge base, and constructs page content once to share across all reviewers.

---

## Table of Contents

1. [Goals & Requirements](#goals--requirements)
2. [System Architecture](#system-architecture)
3. [Q&A Knowledge Base](#qa-knowledge-base)
4. [Stage 1: Page Construction & Analysis](#stage-1-page-construction--analysis)
5. [Stage 2: Parallel Reviewer Agents](#stage-2-parallel-reviewer-agents)
6. [Stage 3: Aggregation & Output](#stage-3-aggregation--output)
7. [Commands](#commands)
8. [File Structure](#file-structure)
9. [Implementation Plan](#implementation-plan)

---

## Goals & Requirements

### Goals

1. **Thorough reviews** — Each page reviewed by 10 expert perspectives
2. **Actionable output** — Prioritized list ranked by severity and consensus
3. **Efficient execution** — Parallel agents, shared content, minimal token waste
4. **Context-aware** — Q&A knowledge base ensures reviewers understand CQ's context
5. **Scalable** — Review single pages or entire site

### Requirements

| Requirement | Solution |
|-------------|----------|
| Review accuracy | Two-stage filtering ensures only relevant principles apply |
| Speed | 10 parallel agents vs sequential |
| Token efficiency | Construct page once, share to all reviewers |
| Growing context | Persistent Q&A knowledge base |
| Actionable output | Prioritized by severity + reviewer consensus |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         REVIEW SYSTEM FLOW                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│   User: /review-page pricing                                        │
│                │                                                    │
│                ▼                                                    │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │              Q&A KNOWLEDGE BASE CHECK                        │   │
│   │   .claude/skills/lib/review-context.md                       │   │
│   │                                                              │   │
│   │   ✓ Company context exists                                   │   │
│   │   ? Page-specific context needed → Ask user                  │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                │                                                    │
│                ▼                                                    │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │              STAGE 1: CONSTRUCT & ANALYZE                    │   │
│   │                                                              │   │
│   │   1. Resolve: "pricing" → app/pricing/page.tsx               │   │
│   │   2. Read page file                                          │   │
│   │   3. Find & read all imported components                     │   │
│   │   4. Construct flattened page view                           │   │
│   │   5. Identify relevant principle categories per reviewer     │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                │                                                    │
│                ▼                                                    │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │              CONSTRUCTED PAGE (shared once)                  │   │
│   │                                                              │   │
│   │   - Navigation structure                                     │   │
│   │   - Hero: headline, subheadline, CTAs                        │   │
│   │   - Sections: content, components, layout                    │   │
│   │   - All visible text content                                 │   │
│   │   - ~3K tokens (vs 30K if read 10x)                          │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                │                                                    │
│   ┌────────────┼────────────┬────────────┬────────────┐            │
│   ▼            ▼            ▼            ▼            ▼            │
│ ┌──────┐   ┌──────┐    ┌──────┐    ┌──────┐    ┌──────┐           │
│ │ R1   │   │ R2   │    │ R3   │    │ ...  │    │ R10  │           │
│ │David │   │Katie │    │Gary  │    │      │    │Zayn  │           │
│ └──┬───┘   └──┬───┘    └──┬───┘    └──┬───┘    └──┬───┘           │
│    │          │           │           │           │                │
│    │    (Optional: Reviewer-specific questions)   │                │
│    │          │           │           │           │                │
│    └──────────┴───────────┴───────────┴───────────┘                │
│                │                                                    │
│                ▼                                                    │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │              STAGE 3: AGGREGATE & PRIORITIZE                 │   │
│   │                                                              │   │
│   │   1. Collect all findings from 10 reviewers                  │   │
│   │   2. Group similar issues                                    │   │
│   │   3. Score: severity + reviewer count                        │   │
│   │   4. Rank and format output                                  │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                │                                                    │
│                ▼                                                    │
│   ┌─────────────────────────────────────────────────────────────┐   │
│   │   OUTPUT: docs/reviews/2025-12-28-pricing-review.md          │   │
│   │                                                              │   │
│   │   ## Critical (3+ reviewers agree)                           │   │
│   │   ## High Priority                                           │   │
│   │   ## Medium Priority                                         │   │
│   │   ## Low Priority                                            │   │
│   └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Q&A Knowledge Base

### Purpose

A persistent context file that stores answers to common questions, reducing repetitive queries and ensuring all reviewers have consistent context about CQ.

### Location

`.claude/skills/lib/review-context.md`

### Structure

```markdown
# CQ Review Context

## Company Context
Last updated: 2025-12-28

### Ideal Customer Profile (ICP)
- **Role:** Fund managers, GP partners, investor relations
- **Fund size:** $10M - $500M AUM
- **Stage:** Emerging and established managers
- **Pain point:** Spending too much time finding and reaching LPs

### Brand & Tone
- Professional but approachable
- Confident, not salesy
- Data-driven, trustworthy

### Competitors
- Affinity, 4Degrees, Visible, DealCloud
- Differentiator: AI-powered LP matching + 150K investor database

### Product Overview
- LP Database: 150K+ investor profiles
- AI Matching: Smart investor recommendations
- Cold Email: Outreach automation
- Data Room: Secure document sharing
- LP Portal: Investor communication hub

---

## Page-Specific Context

### Homepage
- **Goal:** Explain what CQ is, build initial trust
- **Audience:** Cold traffic (ads, referrals, organic)
- **Key action:** Start free trial or book demo

### Pricing
- **Goal:** Drive free signups, enterprise demos
- **Audience:** Visitors comparing options
- **Key action:** Choose a plan or contact sales

### Product Pages
- **Goal:** Deep-dive on specific features
- **Audience:** Evaluating specific capabilities
- **Key action:** See it in context, then try/demo

---

## Q&A Log

### Q: Is there a free trial or just a free tier?
**A:** Free tier with limited features (100 investor views/month), not a time-limited trial.
**Asked by:** Katie Dill | **Date:** 2025-12-28

### Q: What's the average deal cycle for your customers?
**A:** 3-6 months from first outreach to commitment
**Asked by:** Gary Tan | **Date:** 2025-12-28
```

### Workflow

1. **First review ever:**
   - System detects empty/missing knowledge base
   - Asks foundational questions:
     - Who is your ideal customer?
     - What tone should CQ convey?
     - Who are your competitors?
     - What's your key differentiator?
   - Answers saved to knowledge base

2. **Subsequent reviews:**
   - System loads existing context
   - Asks only page-specific questions if needed
   - New answers appended

3. **Reviewer questions:**
   - If a reviewer needs context not in knowledge base, they can ask
   - User answers once, saved for future reviews

---

## Stage 1: Page Construction & Analysis

### Purpose

1. Read page source code + all imported components
2. Construct a flattened view of what customers see
3. Identify which principle categories apply per reviewer

### Process

```
Input: "pricing"

Step 1: Resolve path
  → app/pricing/page.tsx

Step 2: Read page file
  → Extract imports: Section, PricingTable, FAQ, Navigation, Footer

Step 3: Read each imported component
  → components/section.tsx
  → components/pricing-table.tsx (if exists)
  → components/navigation.tsx
  → components/footer.tsx

Step 4: Construct flattened page view
  → See format below

Step 5: Analyze content, identify relevant principle categories
  → David Siegel: ["Messaging & Clarity", "Calls to Action"]
  → Katie Dill: ["Messaging & Clarity", "Visual Design", "Information Hierarchy"]
  → ... (8 more)
```

### Constructed Page Format

```markdown
# Page: Pricing
**Path:** app/pricing/page.tsx
**Components:** Navigation, Section, PricingTable, FAQ, CTASection, Footer

---

## Navigation
- Logo: CQ (links to /)
- Menu: Product (dropdown), Resources (dropdown), Company, Pricing
- CTAs: "Log in" (ghost), "Book a demo" (primary)

## Hero Section
- **Badge:** "Simple, transparent pricing"
- **Headline:** "Choose the plan that fits your needs"
- **Subheadline:** "Start free, upgrade as you grow. No credit card required."

## Pricing Table
| Tier | Price | CTA | Features |
|------|-------|-----|----------|
| Free | $0/mo | "Get started" | 100 investor views, basic search |
| Pro | $99/mo | "Start free trial" | Unlimited views, AI matching, cold email |
| Enterprise | Custom | "Contact sales" | Everything + SSO, dedicated support |

## Feature Comparison
- Detailed feature grid comparing all tiers
- Checkmarks and X marks for feature availability

## FAQ Section
8 questions:
1. "How does the free tier work?"
2. "Can I upgrade or downgrade anytime?"
3. "What payment methods do you accept?"
... (5 more)

## CTA Section
- **Headline:** "Ready to transform your fundraising?"
- **Subheadline:** "Join 500+ fund managers using CQ"
- **Buttons:** "Start for free" (primary), "Book a demo" (secondary)

## Footer
- Columns: Product, Resources, Company, Legal
- Social: LinkedIn, Twitter/X
- Copyright: © 2025 CapQ Inc.
```

### Relevance Mapping

Each reviewer has principle categories. Stage 1 maps page elements to relevant categories:

| Page Element | Relevant Categories |
|--------------|---------------------|
| Hero headline/subheadline | Messaging & Clarity |
| Pricing table | Information Hierarchy, Demonstrating Value |
| CTAs | Calls to Action |
| Social proof (logos, testimonials) | Social Proof & Trust |
| Visual layout | Visual Design & Polish |
| Feature descriptions | Messaging & Clarity, Developer Experience* |

*Developer Experience only applies if page has code samples or technical content

---

## Stage 2: Parallel Reviewer Agents

### Purpose

Run 10 reviewer agents in parallel, each evaluating the page against their relevant principles.

### Agent Configuration

Each agent receives:

1. **Reviewer persona:**
   ```
   You are reviewing a B2B SaaS marketing page as {Name}.

   Background: {Bio}
   Expertise: {Areas of focus}
   ```

2. **Q&A context:** Full knowledge base content

3. **Constructed page:** Flattened page view from Stage 1

4. **Filtered principles:** Only relevant sections from their principle file

5. **Output instructions:**
   ```
   For each issue found, output JSON:
   {
     "reviewer": "Name",
     "principle": "Principle title",
     "location": "Specific section/element",
     "issue": "What's wrong",
     "suggestion": "How to fix it",
     "severity": "critical|high|medium|low"
   }

   If you need clarification before reviewing, ask ONE specific question.
   ```

### Parallel Execution

```typescript
// Pseudocode for parallel execution
const reviewers = [
  "david_siegel", "katie_dill", "gary_tan",
  "karri_saarinen", "vlad_magdalin", "rio_lou",
  "zach_aniso", "zayn_ali", "raphael_shaddick", "raphael_shad"
]

// Launch all 10 in parallel
const agents = reviewers.map(reviewer =>
  Task({
    subagent_type: "general-purpose",
    prompt: buildReviewerPrompt(reviewer, constructedPage, context),
    run_in_background: true
  })
)

// Collect results
const findings = await Promise.all(agents.map(a => TaskOutput(a.id)))
```

### Reviewer Questions (Optional)

If a reviewer needs context not in the knowledge base:

1. Agent outputs a question instead of findings
2. System collects all questions from all reviewers
3. User answers in batch
4. Answers saved to knowledge base
5. Agents re-run with new context (or just complete review)

---

## Stage 3: Aggregation & Output

### Purpose

Merge all findings into a single prioritized action list.

### Grouping Similar Issues

Issues flagged by multiple reviewers get merged:

```
Issue: "Headline is too vague"

Flagged by:
- Katie Dill: "Start with Concrete Value, Not Abstract Concepts"
- Gary Tan: "Answer 'What Is This?' Immediately"
- Zayn Ali: "Lead with Specific Value Proposition"

→ Merged into single issue with 3 reviewer citations
```

### Scoring Formula

```
Priority Score = Base Severity + (Reviewer Count × 2)

Base Severity:
  - critical = 10
  - high = 7
  - medium = 4
  - low = 1

Examples:
  - 1 reviewer, critical → 10 + 2 = 12
  - 3 reviewers, medium → 4 + 6 = 10
  - 5 reviewers, low → 1 + 10 = 11 (consensus elevates priority)
```

### Priority Tiers

| Tier | Criteria |
|------|----------|
| **Critical** | Score ≥ 12 OR 3+ reviewers agree |
| **High** | Score 8-11 |
| **Medium** | Score 4-7 |
| **Low** | Score 1-3 |

### Output Format

`docs/reviews/YYYY-MM-DD-{page}-review.md`

```markdown
# Page Review: Pricing

**Date:** 2025-12-28
**Reviewers:** 10
**Issues Found:** 14
**Critical:** 2 | **High:** 4 | **Medium:** 5 | **Low:** 3

---

## Critical Issues

### 1. Headline lacks specific value proposition
**Score:** 14 (high + 3 reviewers)
**Location:** Hero section

**Flagged by:**
- Katie Dill: "Start with Concrete Value, Not Abstract Concepts"
- Gary Tan: "Answer 'What Is This?' Immediately"
- Karri Saarinen: "Communicate Value in 5 Seconds"

**Issue:**
"Choose the plan that fits your needs" is generic and doesn't communicate CQ's value.

**Suggested Fix:**
Lead with specific value: "Find your next LP 10x faster. Plans for every stage."

---

### 2. No social proof on pricing page
**Score:** 12 (critical + 1 reviewer)
**Location:** Below pricing table

**Flagged by:**
- David Siegel: "Customer Logos Build Trust"

**Issue:**
Pricing page has no customer logos or testimonials. Visitors making purchase decisions need trust signals.

**Suggested Fix:**
Add "Trusted by 500+ fund managers" with 4-6 customer logos below the pricing table.

---

## High Priority Issues

### 3. CTA button text is generic
...

---

## Medium Priority Issues

...

---

## Low Priority Issues

...

---

## Appendix: Raw Findings by Reviewer

<details>
<summary>Katie Dill (4 findings)</summary>

1. **Principle:** Start with Concrete Value
   **Location:** Hero headline
   **Severity:** high
   ...

</details>

<details>
<summary>Gary Tan (3 findings)</summary>
...
</details>

... (8 more)
```

---

## Commands

### `/review-page <page-name>`

Review a single page.

**Usage:**
```
/review-page pricing
/review-page home
/review-page product/ai-matching
```

**Process:**
1. Check/update Q&A knowledge base
2. Resolve page path
3. Run Stage 1: Construct page
4. Run Stage 2: 10 parallel reviewers
5. Handle any reviewer questions
6. Run Stage 3: Aggregate and output
7. Save to `docs/reviews/YYYY-MM-DD-{page}-review.md`

### `/review-site`

Review all pages in the site.

**Usage:**
```
/review-site
```

**Process:**
1. Discover all pages in `app/` directory
2. Check/update Q&A knowledge base (once for all)
3. Run `/review-page` for each page (in parallel batches)
4. Generate summary report with cross-page patterns
5. Save to `docs/reviews/YYYY-MM-DD-site-review.md`

**Summary report includes:**
- Links to individual page reviews
- Issues appearing on multiple pages
- Overall site-wide recommendations

---

## File Structure

```
.claude/
└── skills/
    ├── review-page.md              # Single page review skill
    ├── review-site.md              # Batch review skill
    └── lib/
        ├── review-context.md       # Q&A knowledge base
        └── reviewer-prompts/
            ├── david_siegel/
            │   ├── principles.md   # Tier 1: Condensed
            │   └── case-studies.md # Tier 2: Verbatim quotes
            ├── katie_dill/
            │   ├── principles.md
            │   └── case-studies.md
            ├── gary_tan/
            │   ├── principles.md
            │   └── case-studies.md
            ├── karri_saarinen/
            │   ├── principles.md
            │   └── case-studies.md
            ├── vlad_magdalin/
            │   ├── principles.md
            │   └── case-studies.md
            ├── rio_lou/
            │   ├── principles.md
            │   └── case-studies.md
            ├── zach_aniso/
            │   ├── principles.md
            │   └── case-studies.md
            ├── zayn_ali/
            │   ├── principles.md
            │   └── case-studies.md
            ├── raphael_shaddick/
            │   ├── principles.md
            │   └── case-studies.md
            └── raphael_shad/
                ├── principles.md
                └── case-studies.md

docs/
└── reviews/
    ├── 2025-12-28-pricing-review.md
    ├── 2025-12-28-homepage-review.md
    └── 2025-12-28-site-review.md
```

### Multi-Tier Reviewer Prompts

Each reviewer has a two-tier file structure for efficiency + full context when needed:

```
reviewer-prompts/
├── david_siegel/
│   ├── principles.md      # Tier 1: Condensed for review
│   └── case-studies.md    # Tier 2: Full quotes + examples
├── katie_dill/
│   ├── principles.md
│   └── case-studies.md
└── ... (8 more)
```

**Tier 1: principles.md** (used during review)
- Reviewer bio and expertise
- Principles organized by category
- Brief description of each principle
- Tag indicating which principles have case studies
- ~30-40% of original file size

**Tier 2: case-studies.md** (pulled into output when principle cited)
- Full verbatim quotes from the reviewer
- Good/bad examples with context
- Linked to specific principles

**Example Tier 1 structure:**

```markdown
# David Siegel - Review Principles

## About
CEO of Glide. Expert in developer tools, open source, and B2B SaaS.

## Principles

### Social Proof & Credibility

#### Customer Logos Build Trust [has-case-study]
Show recognizable companies that use your product. Provides immediate credibility.

#### Pricing Signals Maturity [has-case-study]
Having pricing differentiates a project from a product and signals sustainability.

### Messaging & Clarity

#### Lead with What You Do [has-case-study]
Don't make users scroll to understand your product. Value proposition first.

... (more principles)
```

**Example Tier 2 structure:**

```markdown
# David Siegel - Case Studies

## Customer Logos Build Trust

**Verbatim quotes:**
> "Trusted by okay so the Ripling uses it these are real companies yeah
> real companies use it right so this is good."

> "Case studies is a great sign of maturity I would check those out if
> I was feeling skeptical."

**Good Example:** Mozart Data — Shows logos of recognizable companies using the product.

---

## Pricing Signals Maturity

**Verbatim quotes:**
> "Having pricing is the difference between a project and a product if
> there's no pricing you're a project especially if you're open source."

> "Once there's pricing then you know I from as an owner of a company we
> deploy a lot of technology and we have a lot of vendors... it's something
> I can consider buying putting it into production and relying on it."

**Good Example:** Trigger.dev — Has pricing page indicating product maturity.

---
... (more case studies)
```

**Workflow:**
1. Reviewer agent uses Tier 1 (principles.md) for fast evaluation
2. When a principle is cited in a finding, agent notes the principle name
3. Aggregator pulls Tier 2 (case-studies.md) content for cited principles
4. Final output includes verbatim quotes so you see exactly what the expert said

---

## Implementation Plan

### Phase 1: Setup (Day 1)

1. Create `.claude/skills/` directory structure
2. Create `review-context.md` template
3. Process 10 reviewer files into condensed prompts:
   - Strip case studies
   - Keep principles and examples
   - Organize by category

### Phase 2: Core Skills (Day 2-3)

1. Create `review-page.md` skill:
   - Page path resolution
   - Component extraction
   - Page construction
   - Principle filtering
   - Parallel agent spawning
   - Result aggregation

2. Create `review-site.md` skill:
   - Page discovery
   - Batch execution
   - Summary generation

### Phase 3: Testing (Day 4)

1. Run `/review-page home` — test full flow
2. Verify Q&A knowledge base updates
3. Check output format
4. Run `/review-site` — test batch mode

### Phase 4: Refinement (Day 5)

1. Tune scoring formula based on results
2. Adjust principle filtering if needed
3. Improve output formatting
4. Document any edge cases

---

## Appendix: The 10 Reviewers

| Reviewer | Role | Expertise |
|----------|------|-----------|
| David Siegel | CEO, Glide | Developer tools, open source, social proof |
| Katie Dill | Head of Design, Stripe | UX, polish, clarity, information hierarchy |
| Gary Tan | President, Y Combinator | AI startups, ICP messaging, differentiation |
| Karri Saarinen | CEO, Linear | Design systems, B2B SaaS, simplicity |
| Vlad Magdalin | CEO, Webflow | Visual design, no-code, demonstrations |
| Rio Lou | Designer | Visual storytelling, brand consistency |
| Zach Aniso | Designer | Conversion optimization, CTAs |
| Zayn Ali | Designer | Messaging clarity, user psychology |
| Raphael Shaddick | Designer | Information architecture, layout |
| Raphael Shad | Designer | Interactive elements, engagement |

---

*Document generated by Claude Code on December 28, 2025*
