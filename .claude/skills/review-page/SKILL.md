---
name: review-page
description: Review a single page against 10 expert design reviewers. Outputs a prioritized action list with verbatim quotes from experts.
---

# Review Page

Review a marketing page against 10 expert design reviewers using a two-stage parallel review process.

## Usage

```
/review-page <page-name>
```

Examples:
- `/review-page home` - Review homepage
- `/review-page pricing` - Review pricing page
- `/review-page product/ai-matching` - Review a product subpage

## Process

### Step 1: Load Q&A Context

Read `.claude/skills/lib/review-context.md` for existing company and page context.

If this is the first review ever (file is empty or missing key sections), ask the user:
1. Who is your ideal customer? (role, company size, pain point)
2. What tone/personality should CQ convey?
3. Who are your main competitors?
4. What's your key differentiator?

Save answers to the context file.

If page-specific context is missing, ask:
1. What's the primary goal of this page? (signups / demos / education)
2. Who is the target audience? (new visitors / existing users / evaluators)
3. Any specific concerns to focus on?

Append page-specific answers to the context file.

### Step 2: Resolve Page Path

Map the page name to file path:
- `home` → `app/page.tsx`
- `pricing` → `app/pricing/page.tsx`
- `product/ai-matching` → `app/product/ai-matching/page.tsx`
- etc.

### Step 3: Construct Page Content

**Read the page file and ALL imported components to build a complete view of what customers see.**

1. Read the main page file
2. Extract all component imports (e.g., `import { Section } from '@/components/section'`)
3. Read each imported component file
4. Build a "Constructed Page" document:

```markdown
# Page: [name]
**Path:** [file path]
**Components:** [list of components used]

## Navigation
- Logo, menu items, CTAs

## Hero Section
- Badge, headline, subheadline, CTAs

## [Section Name]
- Content, structure, components

## Footer
- Links, social, copyright
```

### Step 4: Identify Relevant Principles

For each of the 10 reviewers, determine which principle categories apply based on what's present on the page:

| Page Element | Relevant Categories |
|--------------|---------------------|
| Headlines/copy | Messaging & Clarity |
| Buttons/CTAs | Calls to Action |
| Logos/testimonials | Social Proof & Trust |
| Layout/visuals | Visual Design & Polish |
| Feature lists | Information Hierarchy |
| Interactive elements | User Experience |

### Step 5: Launch 10 Parallel Reviewer Agents

Use the Task tool to spawn 10 agents in parallel, one for each reviewer:

```
Reviewers:
1. david_siegel
2. katie_dill
3. gary_tan
4. karri_saarinen
5. vlad_magdalin
6. rio_lou
7. zach_aniso
8. zayn_ali
9. raphael_shaddick
10. raphael_shad
```

Each agent receives:
1. **Reviewer persona** from `.claude/skills/lib/reviewer-prompts/[name]/principles.md`
2. **Q&A context** from `.claude/skills/lib/review-context.md`
3. **Constructed page content** from Step 3
4. **Filtered principle categories** from Step 4

Agent prompt template:
```
You are reviewing the [PAGE] page for CQ (capq.ai) as [REVIEWER NAME].

## Your Background
[Bio from principles.md]

## Company Context
[From review-context.md]

## Page Content
[Constructed page from Step 3]

## Your Principles to Apply
[Filtered principles from principles.md]

## Instructions
Review the page against your principles. For each issue found, output:

{
  "principle": "Exact principle title",
  "location": "Specific section/element",
  "issue": "What's wrong",
  "suggestion": "How to fix it",
  "severity": "critical|high|medium|low"
}

If you need clarification before reviewing, output:
{
  "question": "Your specific question"
}

Output valid JSON array of findings.
```

### Step 6: Handle Reviewer Questions (if any)

If any reviewer asks a question:
1. Collect all questions
2. Present to user in batch
3. Save answers to review-context.md
4. Those reviewers can complete their review with new context

### Step 7: Aggregate Results

1. Collect all findings from 10 agents
2. Group similar issues (same location + similar issue)
3. Calculate priority score:
   ```
   Score = Base Severity + (Reviewer Count × 2)

   Base: critical=10, high=7, medium=4, low=1
   ```
4. Categorize:
   - **Critical:** Score ≥ 12 OR 3+ reviewers agree
   - **High:** Score 8-11
   - **Medium:** Score 4-7
   - **Low:** Score 1-3

### Step 8: Pull Case Studies for Cited Principles

For each finding, read the corresponding case study from:
`.claude/skills/lib/reviewer-prompts/[reviewer]/case-studies.md`

Extract the verbatim quotes and examples for that principle.

### Step 9: Generate Report

Write to `docs/reviews/YYYY-MM-DD-[page]-review.md`:

```markdown
# Page Review: [Page Name]

**Date:** [date]
**Reviewers:** 10
**Issues Found:** [count]
**Critical:** [n] | **High:** [n] | **Medium:** [n] | **Low:** [n]

---

## Critical Issues

### 1. [Issue Title]
**Score:** [score] | **Location:** [location]

**Flagged by:** [Reviewer names]

**Principle:** [Principle title]

**What [Reviewer] said:**
> [Verbatim quote from case-studies.md]

**Good/Bad Example:** [From case-studies.md]

**Issue:**
[Description of the problem]

**Suggested Fix:**
[How to fix it]

---

## High Priority Issues
...

## Medium Priority Issues
...

## Low Priority Issues
...

---

## Appendix: Raw Findings by Reviewer

<details>
<summary>[Reviewer] ([n] findings)</summary>

[List of findings]

</details>
```

### Step 10: Report Complete

Tell the user:
- Report saved to `docs/reviews/YYYY-MM-DD-[page]-review.md`
- Summary of critical/high issues
- Ask if they want to start fixing issues

## The 10 Reviewers

| Reviewer | Expertise |
|----------|-----------|
| David Siegel | Developer tools, social proof, pricing signals |
| Katie Dill | UX polish, clarity, information hierarchy |
| Gary Tan | AI/startup messaging, ICP targeting |
| Karri Saarinen | Design systems, B2B SaaS, simplicity |
| Vlad Magdalin | Visual design, demonstrations |
| Rio Lou | Visual storytelling, brand consistency |
| Zach Aniso | Conversion optimization, CTAs |
| Zayn Ali | Messaging clarity, user psychology |
| Raphael Shaddick | Information architecture, layout |
| Raphael Shad | Interactive elements, engagement |
