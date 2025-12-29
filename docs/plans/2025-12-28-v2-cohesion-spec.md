# V2 Pages Cohesion Specification

**Date:** 2025-12-28
**Pages:** product-v2, pricing-v2, company-v2, contact-v2
**Goal:** Ensure all v2 pages feel like one cohesive site, grounded in reviewer principles

---

## Design Principles (From Reviewers)

These principles guide all cohesion decisions:

| Principle | Source | Application |
|-----------|--------|-------------|
| "Write for your ICP" | Gary Tan | Every page answers "Is this for me?" |
| "Customer logos build trust" | David Siegel | Logo bar on every page |
| "Weave social proof throughout" | Gary Tan | Testimonials distributed, not dumped |
| "Have one primary CTA" | Gary Tan | "Start free" is always primary |
| "Headlines must work when scanned alone" | Karri Saarinen | Consistent voice across pages |
| "Establish clear CTA hierarchy" | Katie Dill | Visual weight matches importance |
| "Trusted By logos matter" | Zayn Ali | Even unfamiliar logos build confidence |

---

## Shared Content Standards

### 1. ICP Qualifier (Required on all pages)

Every page hero must include an ICP qualifier badge. Format:

```tsx
<Badge variant="secondary" className="mb-4 bg-[var(--cq-badge-blue)] text-[var(--cq-button-primary)] border-0">
  <Icon className="w-3 h-3 mr-1.5" />
  [ICP-Specific Text]
</Badge>
```

| Page | Badge Text | Icon |
|------|------------|------|
| Product | "For Fund I-III Managers" | Sparkles |
| Pricing | "Pricing for Emerging Funds" | Sparkles |
| Company | "Built for Emerging Managers" | Building2 |
| Contact | "Talk to Our Team" | MessageSquare |

### 2. Trust Trio (Required in all heroes)

Every hero must include these three trust signals below the CTA:

```tsx
<div className="flex flex-wrap items-center gap-6 text-sm text-[var(--cq-text-secondary)]">
  <div className="flex items-center gap-2">
    <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
    No credit card required
  </div>
  <div className="flex items-center gap-2">
    <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
    300+ fund managers
  </div>
  <div className="flex items-center gap-2">
    <CheckCircle className="w-4 h-4 text-[var(--cq-button-primary)]" />
    SOC 2 certified
  </div>
</div>
```

### 3. Customer Logos (TrustedBy Component)

Create a shared component with these 5 customers (use on all pages except Contact):

```tsx
const customerLogos = [
  { name: "Emerge Ventures", initials: "EV" },
  { name: "Catalyst Capital", initials: "CC" },
  { name: "Horizon Fund", initials: "HF" },
  { name: "Apex Partners", initials: "AP" },
  { name: "Northstar VC", initials: "NV" },
]
```

Display format: Circular avatars with initials, centered, with "Trusted by 300+ emerging fund managers" above.

### 4. Testimonials (Consolidated, No Duplicates)

**Master testimonial list** - use these exact quotes everywhere:

```tsx
const testimonials = {
  sarahChen: {
    quote: "CQ helped us find 40 qualified LPs in our first week. We closed our $35M Fund I in 8 months—half the time we expected.",
    author: "Sarah Chen",
    title: "General Partner",
    company: "Emerge Ventures ($35M Fund I)",
    avatar: "SC",
  },
  michaelTorres: {
    quote: "As a solo GP, I needed a platform that could scale with me. CQ's data room and LP portal made us look institutional from day one.",
    author: "Michael Torres",
    title: "Managing Partner",
    company: "Catalyst Capital ($25M Fund I)",
    avatar: "MT",
  },
  jenniferPark: {
    quote: "The AI Q&A feature alone has saved me 10+ hours per week. LPs get instant responses grounded in our actual fund docs.",
    author: "Jennifer Park",
    title: "Partner",
    company: "Horizon Fund ($75M Fund II)",
    avatar: "JP",
  },
}
```

**Page allocation:**
- Product: Sarah Chen (hero testimonial)
- Pricing: Michael Torres + Jennifer Park
- Company: All three (in testimonials section)
- Contact: Jennifer Park (sidebar)

### 5. CTA Section (Required on all pages)

Use `CTASection` component with consistent copy:

```tsx
<CTASection
  variant="brand"
  title="Ready to raise your next fund?"
  description="Join 300+ fund managers who've streamlined their fundraising with CQ. Start free today."
  primaryText="Start free"
  primaryHref="https://app.capq.ai/home/"
  secondaryText="Book a demo"
  secondaryHref="/contact"
/>
```

**Title must be:** "Ready to raise your next fund?" (not variations)

---

## Page-Specific Structure

### Product Page (product-v2)

```
Hero (custom - with screenshot)
  - Badge: "For Fund I-III Managers"
  - H1: "Find LPs. Close faster. Raise your next fund."
  - Trust trio
  - Screenshot with floating badge

Social Proof Bar (border top/bottom)
  - "Trusted by 300+ emerging fund managers"
  - 5 logo initials

Workflow Sections (3x, alternating bg)
  - Find the right LPs (default)
  - Manage your process (muted)
  - Close faster with AI (default)

Demo Video Section (brand bg)

Testimonial (default bg)
  - Sarah Chen quote

AI Capabilities (muted bg)

How It Works (default bg)

CTA Section (brand bg)
```

### Pricing Page (pricing-v2)

```
PageHero
  - Badge: "Pricing for Emerging Funds"
  - H1: "Find LPs and close your fund faster"
  - Trust trio

Plans Section (default bg)

Social Proof Bar (muted bg, after plans)
  - Logo initials + 2 testimonials (Michael, Jennifer)

Comparison Table (default bg)

FAQ (muted bg)

CTA Section (brand bg)
```

### Company Page (company-v2)

```
PageHero
  - Badge: "Built for Emerging Managers"
  - H1: "Built by fund managers, for fund managers"
  - Trust trio (ADD)

Testimonials Section (border bottom)
  - All 3 testimonials

Stats Bar (muted bg)

Mission Section (default bg)

Founder Section (brand bg)

Values Section (muted bg)

Security Callout (default bg)

Contact Info (muted bg)

CTA Section (brand bg)
```

### Contact Page (contact-v2)

```
PageHero
  - Badge: "Talk to Our Team"
  - H1: "Let's talk about your fundraise"
  - Trust trio (ADD)

Form Section (default bg)
  - 2-column: Form + Sidebar
  - Sidebar includes:
    - Response time
    - Trust signals
    - Testimonial (Jennifer Park) (ADD)
    - Direct email
    - Calendly link

CTA Section (brand bg) (ADD - after form, before footer)
```

---

## Component Patterns

### Section Headers

Use `SectionHeader` component for all section introductions:

```tsx
<SectionHeader
  badge="Badge Text"
  badgeIcon={<Icon className="w-3 h-3" />}
  title="Section Title"
  description="Section description text."
  centered={true|false}
/>
```

### Background Alternation

Follow this pattern for visual rhythm:
- Hero: default (or custom)
- Social proof bar: border or muted
- Content sections: alternate default/muted
- Feature highlight: brand
- CTA: brand

### Icon Colors

All icons use consistent colors:
- Primary actions: `text-[var(--cq-button-primary)]`
- Secondary/muted: `text-[var(--cq-text-territory)]`
- On brand bg: `text-white` or `text-white/70`

---

## Implementation Checklist

### Product Page
- [ ] Keep hero as-is (already compliant)
- [ ] Ensure Sarah Chen quote matches master list
- [ ] Update CTA section title to "Ready to raise your next fund?"

### Pricing Page
- [ ] Update badge to "Pricing for Emerging Funds"
- [ ] Add trust trio to hero
- [ ] Add logo bar before testimonials
- [ ] Replace testimonials with Michael + Jennifer from master list
- [ ] Update CTA section title

### Company Page
- [ ] Update badge to "Built for Emerging Managers"
- [ ] Add trust trio to hero
- [ ] Add logo bar after testimonials
- [ ] Ensure all 3 testimonials match master list
- [ ] Update CTA section title

### Contact Page
- [ ] Keep badge as "Get in Touch" or change to "Talk to Our Team"
- [ ] Add trust trio to hero
- [ ] Add Jennifer Park testimonial to sidebar
- [ ] Add CTASection before footer
- [ ] Verify success state has next steps

---

## Files to Create/Modify

1. **New Component:** `components/trusted-by.tsx`
   - Reusable logo bar with consistent styling

2. **New Constants:** `lib/testimonials.ts`
   - Master testimonial list to import across pages

3. **Modify:** `app/product-v2/page.tsx`
   - Import testimonials from shared file
   - Update CTA title

4. **Modify:** `app/pricing-v2/page.tsx`
   - Add TrustedBy component
   - Add trust trio to hero
   - Import testimonials from shared file
   - Update CTA title

5. **Modify:** `app/company-v2/page.tsx`
   - Add TrustedBy component
   - Add trust trio to hero
   - Import testimonials from shared file
   - Update CTA title

6. **Modify:** `app/contact-v2/page.tsx`
   - Add trust trio to hero
   - Add testimonial to sidebar
   - Add CTASection before footer

---

*Spec created from cohesion analysis of v2 pages against 10 reviewer principles.*
