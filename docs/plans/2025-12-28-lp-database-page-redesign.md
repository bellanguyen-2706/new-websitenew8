# LP Database Page Redesign

**Date:** 2025-12-28
**Status:** Approved

---

## Summary

Redesign the LP Database v2 page based on 10-reviewer structure review. Key changes:
- Merge How It Works + Capabilities into single 3-step section
- Remove Full Funnel section
- Add Trust Strip after hero
- Clarify CTA with risk reversal

---

## New Structure

### 1. Hero

**Title:** "150K+ LPs. Verified emails. Always fresh."

**Description:** "Find investors who match your mandate, strategy, and check size—then reach out directly. Built by fund managers who use this for our own raises."

**CTA:** [Start free] — No credit card required

**Secondary:** "Or book a demo"

**Image:** Keep existing /firms.png

---

### 2. Trust Strip (New)

Single line below hero:

> "AI-verified • Updated continuously • $200M+ raised on CQ"

---

### 3. How It Works (Merged - 3 steps)

**Step 1: Filter by fit**
Search by mandate, strategy, geography, check size. Find firms and people.

**Step 2: Get verified contacts**
See LP profiles with emails you can actually use.

**Step 3: Reach out**
Export or push to outreach with context intact.

---

### 4. CTA Section

**Title:** "Start finding LPs today"

**CTA:** [Start free] — No credit card required

**Secondary:** "Or book a demo"

---

## Removed Sections

- **Capabilities** - Merged into How It Works descriptions
- **Full Funnel Context** - Distracting per reviewer feedback

---

## Principles Applied

| Principle | Source | How Applied |
|-----------|--------|-------------|
| Don't Lead with Negatives | Rio Lou | Hero leads with positive value |
| Answer "What is this?" Immediately | Gary Tan | Title is concrete and clear |
| One Primary CTA | Gary Tan | "Start free" is primary, demo is secondary |
| Reinforce CTA with risk reversal | Zach Aniso | "No credit card required" next to button |
| Merge redundant sections | Katie Dill, Zayn Ali | Capabilities merged into How It Works |

---

## Implementation Notes

1. Update `app/product/lp-database-v2/page.tsx`
2. Create new `TrustStrip` component or inline in layout
3. Update `ProductFeatureLayoutV2` to support:
   - Trust strip content
   - 3-step How It Works (not forced to 4)
   - No capabilities section
   - No Full Funnel section

---

## CTA Pattern (Site-wide)

This pattern should be consistent across all feature pages:

```
[Start free] — No credit card required

Or book a demo
```

Only the section title changes per feature.
