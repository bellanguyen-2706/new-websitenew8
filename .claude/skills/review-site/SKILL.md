---
name: review-site
description: Review all pages in the site against 10 expert design reviewers. Generates individual page reports plus a summary with cross-page patterns.
---

# Review Site

Review all marketing pages against 10 expert design reviewers, generating individual reports and a site-wide summary.

## Usage

```
/review-site
```

## Process

### Step 1: Discover All Pages

Find all pages in the `app/` directory:

```bash
find app -name "page.tsx" -o -name "page.mdx"
```

Expected pages for CQ:
- `app/page.tsx` → home
- `app/pricing/page.tsx` → pricing
- `app/company/page.tsx` → company
- `app/contact/page.tsx` → contact
- `app/help/page.tsx` → help
- `app/product/page.tsx` → product
- `app/product/*/page.tsx` → product subpages (10)
- `app/resources/*/page.tsx` → resource pages
- etc.

### Step 2: Load/Update Q&A Context

Read `.claude/skills/lib/review-context.md`.

If company context is missing, ask foundational questions ONCE (applies to all pages):
1. Who is your ideal customer?
2. What tone should CQ convey?
3. Who are competitors?
4. What's your key differentiator?

### Step 3: Review Pages in Batches

To avoid overwhelming the system, review pages in batches of 3-5:

```
Batch 1: home, pricing, company
Batch 2: product, product/lp-database, product/ai-matching
Batch 3: product/cold-email, product/data-room, product/ai-qa
...
```

For each page, run the full `/review-page` process (see review-page.md skill).

Between batches, briefly report progress to user.

### Step 4: Generate Site-Wide Summary

After all pages are reviewed, analyze patterns across all reports.

Create `docs/reviews/YYYY-MM-DD-site-review.md`:

```markdown
# Site Review: CQ Marketing Website

**Date:** [date]
**Pages Reviewed:** [count]
**Total Issues:** [count]

---

## Summary

| Page | Critical | High | Medium | Low | Total |
|------|----------|------|--------|-----|-------|
| home | 2 | 3 | 5 | 2 | 12 |
| pricing | 1 | 4 | 3 | 1 | 9 |
| ... | ... | ... | ... | ... | ... |
| **Total** | **X** | **X** | **X** | **X** | **X** |

---

## Cross-Page Patterns

Issues that appear on multiple pages (systemic problems):

### 1. [Pattern Name]
**Appears on:** home, pricing, product, company (4 pages)
**Issue:** [Description]
**Fix:** [One fix that applies everywhere]

### 2. [Pattern Name]
...

---

## Top 10 Issues to Fix First

Prioritized by score across all pages:

1. **[Issue]** on [page] - Score: X
2. **[Issue]** on [page] - Score: X
...

---

## Individual Page Reports

- [Homepage Review](./YYYY-MM-DD-home-review.md)
- [Pricing Review](./YYYY-MM-DD-pricing-review.md)
- [Company Review](./YYYY-MM-DD-company-review.md)
...

---

## Reviewer Coverage

| Reviewer | Issues Found | Top Concern |
|----------|--------------|-------------|
| Katie Dill | 23 | Messaging clarity |
| Gary Tan | 18 | ICP targeting |
| David Siegel | 15 | Social proof |
...
```

### Step 5: Report Complete

Tell the user:
- Site review complete
- Summary saved to `docs/reviews/YYYY-MM-DD-site-review.md`
- Individual reports linked
- Highlight cross-page patterns (fix once, improve everywhere)
- Ask if they want to start fixing the top issues

## Notes

- Site review can take 5-10 minutes depending on number of pages
- Each page spawns 10 parallel reviewer agents
- Cross-page patterns are the highest-value fixes (one change, multiple improvements)
- If a page fails to review, note it in summary and continue with others
