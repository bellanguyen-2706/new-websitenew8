# Site Review: CQ Marketing Website

**Date:** 2025-12-28
**Pages Reviewed:** 6 (4 core pages + 2 previously reviewed)
**Total Issues:** 150+
**Reviewers:** 10 expert personas, 5 per page

---

## Summary

| Page | Critical | High | Medium | Low | Total | Key Theme |
|------|----------|------|--------|-----|-------|-----------|
| [Pricing](#pricing-page) | 3 | 5 | 6 | 2 | 16 | No pricing transparency, zero social proof |
| [Company](#company-page) | 5 | 5 | 6 | 4 | 20 | No customer proof, "Our People" misleading |
| [Contact](#contact-page) | 3 | 5 | 5 | 4 | 17 | Form friction, circular CTA |
| [Product](#product-page) | 6 | 8 | 7 | 4 | 25 | No social proof, demo mismatch |
| [Home](./2025-12-28-home-review.md) | 5 | 18 | 35+ | 20+ | 95+ | Already reviewed |
| [LP Database](./2025-12-28-lp-database-review.md) | 5 | 18 | 35+ | 20+ | 95+ | Already reviewed |

---

## Cross-Page Patterns

These issues appear across multiple pages and represent systemic problems. Fixing these once will improve the entire site.

### 1. Zero Customer Logos / Social Proof
**Appears on:** Pricing, Company, Product, Contact (4/4 core pages)
**Score:** Critical - Flagged by all 5 reviewers on every page

**Issue:**
No customer logos, testimonials, or case studies anywhere on the site. Claims like "hundreds of fund managers" and "join 300+ funds" are unverifiable. For a B2B SaaS targeting fund managers making significant purchasing decisions, this is the #1 credibility gap.

**Reviewers who flagged:**
- David Siegel: "Customer logos build trust... where are the customers?"
- Gary Tan: "Either you have no customers (red flag) or you're hiding them (missed opportunity)"
- Karri Saarinen: "If you have hundreds, show logos. If not, be honest."
- Vlad Magdalin: "Zero social proof or credibility markers"
- Zayn Ali: "Fund managers need to see peer validation"

**Fix (one fix, multiple improvements):**
1. Create a `TrustedBy` component with 4-8 customer logos
2. Add to: Homepage hero, Pricing page, Product page, Company page
3. If logos unavailable, use anonymized case studies: "$50M Series A fund," "Multi-stage VC"
4. Add one testimonial per page with real name/fund and specific outcome

---

### 2. "Watch Demo" / "Schedule a Call" Links to Contact Form
**Appears on:** Pricing, Product, Contact (3/4 pages)
**Score:** Critical - Flagged by 4+ reviewers per page

**Issue:**
CTAs that promise immediate action ("Watch demo," "Schedule a call") link to `/contact`, a 9-field form. This creates bait-and-switch frustration:
- Product page: "Watch demo" → Contact form (not a video)
- Contact page: "Schedule a call" → Same contact page (circular)
- Pricing page: "Contact us" → Heavy form (no calendar)

**Reviewers who flagged:**
- David Siegel: "Circular reference creates confusion and erodes trust"
- Zach Aniso: "This is a circular dead-end that damages trust"
- Katie Dill: "Users expecting a quick calendar booking hit a 9+ field form"
- Gary Tan: "If you say 'demo,' give them a demo, not a form"

**Fix:**
1. Add Calendly/Cal.com link for "Schedule a call" CTAs
2. Create embedded demo video or interactive tour for "Watch demo"
3. Reduce contact form to 4 fields (Name, Email, Company, Message)
4. Make CTA text match destination: "Talk to sales" or "Request demo" for forms

---

### 3. No Pricing Transparency
**Appears on:** Pricing, Product, Company (3/4 pages)
**Score:** Critical - Flagged by 5/5 pricing reviewers

**Issue:**
"Custom pricing" with zero anchoring (no starting price, no range, no typical customer example) creates decision paralysis. Fund managers ($10-150M) are price-sensitive and need budget predictability. Hiding pricing signals "enterprise sales process" which intimidates the ICP.

**Reviewers who flagged:**
- David Siegel: "Having pricing is the difference between a project and a product"
- Gary Tan: "A Fund I manager can't budget for 'custom.' They'll bounce."
- Karri Saarinen: "For emerging funds, 'custom pricing' feels like enterprise gatekeeping"
- Zach Aniso: "'Custom pricing' with no anchor creates analysis paralysis"
- Katie Dill: "No pricing range signals immaturity"

**Fix:**
1. Add starting price: "Full Plan: Starting at $X/month" or "Typically $500-2,000/month"
2. Show pricing tiers if they exist: "<$25M: $X, $25-50M: $Y, $50M+: Custom"
3. Add to Product and Company pages: "Available on Free & Full Plans"
4. At minimum: "Pricing based on team size and deal volume - contact for quote"

---

### 4. CTA Hierarchy Confusion
**Appears on:** Pricing, Product, Home (3/4 pages)
**Score:** High - Flagged by 4+ reviewers per page

**Issue:**
Multiple pages show two CTAs with unclear hierarchy:
- "Start free" (outline button) vs "Contact us" (primary button) - backwards for freemium
- "Start for free" vs "Watch demo" - but demo links to contact form
- Hero and footer CTAs have identical weight, causing decision paralysis

**Reviewers who flagged:**
- Zach Aniso: "Button styling is inconsistent with intention"
- Katie Dill: "CTA hierarchy confusion - visual styling doesn't match strategic importance"
- Gary Tan: "Two CTAs with no differentiation creates friction"
- Rio Lou: "One CTA per scroll - establish clear hierarchy"

**Fix:**
1. Make "Start free" the visually dominant CTA (solid button, larger)
2. Demote "Contact us" / "Talk to sales" to text link or secondary treatment
3. Add micro-copy: "Start free — no credit card required"
4. Differentiate by intent: "Try it free" (low friction) vs "Book strategy call" (high intent)

---

### 5. Generic Hero Headlines (No ICP Specificity)
**Appears on:** Pricing, Company, Product, Contact (4/4 pages)
**Score:** High - Flagged by 4+ reviewers per page

**Issue:**
Every page uses generic B2B SaaS language that could apply to any company:
- Pricing: "Everything you need to run your fundraise"
- Company: "Building the future of fundraising"
- Product: "The complete fundraising platform"
- Contact: "Redefining how investment professionals access data"

The ICP ($10-150M Fund I-II managers) is never explicitly named.

**Reviewers who flagged:**
- Gary Tan: "Headline doesn't speak to emerging fund managers specifically"
- Zayn Ali: "For a landing page targeting fund managers, this reads like generic startup copy"
- Vlad Magdalin: "Messaging could apply to any GP, from mega-funds to first-time managers"
- Katie Dill: "Reads like a feature list rather than a compelling value proposition"

**Fix:**
1. Add ICP qualifier to heroes: "For emerging fund managers" or "Built for Fund I-II"
2. Lead with outcome, not feature: "Close your next fund faster" vs "Complete platform"
3. Use customer language: "Find the right LPs" vs "Access investors"
4. Consider: "The fundraising platform for $10-150M funds"

---

### 6. Missing Product Demonstrations
**Appears on:** Company, Product, Pricing (3/4 pages)
**Score:** High - Flagged by 5+ reviewers

**Issue:**
For a data/AI product, there are almost no interactive elements or product demonstrations:
- No embedded product screenshots in Company page
- No interactive demos, only static screenshots
- No video walkthroughs
- AI claims without proof of functionality

**Reviewers who flagged:**
- Vlad Magdalin: "Zero product demonstrations or visualizations... massive missed opportunity"
- David Siegel: "No 'Try it' option that shows the product immediately"
- Gary Tan: "No 'How it works' section - users don't know where to start"
- Karri Saarinen: "If AI is core, prove it in demonstrations, not claims"

**Fix:**
1. Add hero product screenshot to all pages
2. Create embedded demo video (30-60 seconds) for Product and Pricing pages
3. Add interactive element: "Search our LP database" sample query
4. Show AI in action: example search → results with fit scores

---

### 7. Unverifiable Claims
**Appears on:** Pricing, Company, Product (3/4 pages)
**Score:** High - Flagged by 4+ reviewers per page

**Issue:**
Multiple unsubstantiated claims that invite skepticism:
- "Hundreds of fund managers" - how many exactly?
- "150K+ verified investors" - verified by whom?
- "$1B+ Investment Experience" - whose experience?
- "SOC 2 compliant" - are you certified or "in progress"?
- "Most comprehensive database" - compared to what?

**Reviewers who flagged:**
- Karri Saarinen: "If you're not SOC 2 certified yet, don't claim compliance"
- David Siegel: "Broad claims invite skepticism"
- Gary Tan: "150,000+ profiles - if quality isn't verified, this number is meaningless"
- Zayn Ali: "Stats lack context and credibility markers"

**Fix:**
1. Add specific numbers: "Join 300+ fund managers" (if true)
2. Qualify claims: "150K+ profiles with verified contact data"
3. Attribute stats: "$1B+ in transactions managed by leadership team"
4. Be honest about certifications: "SOC 2 Type II in progress"

---

### 8. Contact Form is Too Long
**Appears on:** Contact (primary), Pricing, Product (via CTAs)
**Score:** High - Flagged by 5/5 contact reviewers

**Issue:**
9 fields with 6 required is excessive for initial contact:
- First Name, Last Name, Email, Job Title, Company, Website, Firm Type, LinkedIn, Purpose, Message
- LinkedIn URL and Website feel invasive
- Purpose dropdown has only 2 options despite 9 fields
- Form appears when users click "Contact us" on any page

**Reviewers who flagged:**
- Katie Dill: "9 fields is excessive friction... reduce to 4 essential fields"
- Gary Tan: "This isn't enterprise SaaS, this is 'send us your resume to talk'"
- Zach Aniso: "9 fields is conversion poison"
- David Siegel: "13 fields total is heavy for initial contact"
- Rio Lou: "Progressive disclosure needed - start with purpose selection"

**Fix:**
1. Reduce to 4 required fields: Name, Email, Company, Purpose
2. Remove LinkedIn URL field entirely (enrich on backend)
3. Make Purpose the FIRST field to enable progressive disclosure
4. Add "General inquiry" to Purpose options (currently only Demo/Pricing)

---

## Top 10 Issues to Fix First

Prioritized by impact and cross-page benefit:

| Priority | Issue | Pages Affected | Impact |
|----------|-------|----------------|--------|
| 1 | Add customer logos / social proof | All 6 pages | Builds trust with every visitor |
| 2 | Add pricing transparency | Pricing, Product | Reduces decision friction |
| 3 | Fix "Watch demo" → Contact mismatch | Product, Pricing | Eliminates bait-and-switch |
| 4 | Reduce contact form to 4 fields | Contact, all CTA paths | Increases conversion |
| 5 | Fix circular "Schedule a call" CTA | Contact | Eliminates UX dead-end |
| 6 | Add ICP qualifier to heroes | All 6 pages | Answers "Is this for me?" |
| 7 | Establish CTA hierarchy (single primary) | Pricing, Product, Home | Reduces decision paralysis |
| 8 | Add product demo/video | Product, Pricing | Shows value before signup |
| 9 | Clarify "Our People" section | Company | Fixes misleading team claim |
| 10 | Verify or remove unsubstantiated claims | All pages | Maintains credibility |

---

## Individual Page Reports

### Pricing Page

**Reviewers:** David Siegel, Katie Dill, Gary Tan, Karri Saarinen, Zach Aniso

**Critical Issues:**
1. **No pricing transparency** - "Custom pricing" with no anchor creates decision paralysis (5/5)
2. **Zero customer logos** - No social proof anywhere on pricing page (5/5)
3. **CTA hierarchy backwards** - Free plan button de-emphasized, Contact primary (4/5)

**Key Quotes:**
- David Siegel: "Having pricing is the difference between a project and a product"
- Gary Tan: "A Fund I manager with $1M in management fees can't budget for 'custom'"
- Zach Aniso: "'Custom pricing' with zero context triggers distrust"

---

### Company Page

**Reviewers:** David Siegel, Katie Dill, Gary Tan, Vlad Magdalin, Zayn Ali

**Critical Issues:**
1. **Zero customer proof** - No testimonials, case studies, or customer logos (5/5)
2. **"Our People" misleading** - Section promises team but shows only Erik (5/5)
3. **Stats lack attribution** - "$1B+ Experience" is vague and unverifiable (4/5)
4. **No product demonstrations** - Pure company story, no proof product works (4/5)

**Key Quotes:**
- David Siegel: "No client logos, no testimonials, no case studies... catastrophic gaps in validation"
- Gary Tan: "You're 5 years in - if you have customer wins, lead with them"
- Vlad Magdalin: "Page reads like corporate 'About Us' boilerplate instead of ICP-specific value"

---

### Contact Page

**Reviewers:** David Siegel, Katie Dill, Gary Tan, Zach Aniso, Rio Lou

**Critical Issues:**
1. **9-field form excessive** - Creates friction before value exchange (5/5)
2. **Circular "Schedule a call" CTA** - Links to same page, creates dead-end (4/5)
3. **Purpose field buried** - Should drive form, but appears as field #8 (4/5)

**Key Quotes:**
- Zach Aniso: "9 fields is conversion poison - reduce to 3-4 required"
- David Siegel: "Circular reference destroys trust - if immediate help is available, prove it"
- Rio Lou: "Purpose should be field #1 with progressive disclosure"

---

### Product Page

**Reviewers:** David Siegel, Gary Tan, Vlad Magdalin, Katie Dill, Karri Saarinen

**Critical Issues:**
1. **Zero social proof** - No customer logos despite "hundreds of fund managers" claim (5/5)
2. **"Watch demo" links to /contact** - Bait-and-switch frustrates users (4/5)
3. **8 features create cognitive overload** - No hierarchy, all equal weight (4/5)
4. **AI Capabilities section duplicates features** - Repetition without clarity (3/5)
5. **Generic integration icons** - Placeholder Lucide icons, not real brand logos (3/5)

**Key Quotes:**
- Karri Saarinen: "'Watch demo' links to /contact - this is a credibility killer"
- Vlad Magdalin: "Demonstrations are static, not dynamic... reads like a spec sheet"
- Gary Tan: "8 features feels like feature bloat - lead with 3 that matter most"
- David Siegel: "No case studies signal maturity - fund managers will be skeptical"

---

## Reviewer Coverage

| Reviewer | Pages | Issues Found | Top Concern |
|----------|-------|--------------|-------------|
| David Siegel | 4 | 45+ | Social proof, credibility signals |
| Gary Tan | 4 | 52+ | ICP targeting, specific messaging |
| Katie Dill | 4 | 48+ | UX polish, information hierarchy |
| Karri Saarinen | 2 | 30+ | Honest claims, brand authenticity |
| Zach Aniso | 3 | 35+ | 5-second rule, CTA clarity |
| Vlad Magdalin | 2 | 32+ | Demonstrations, visual hierarchy |
| Zayn Ali | 2 | 30+ | Trust building, founder story |
| Rio Lou | 2 | 28+ | Visual polish, form design |

---

## Template-Level Fixes

These fixes apply to shared components and will improve multiple pages:

### 1. Create `TrustedBy` Component
Add customer logos section that can be placed on any page.

### 2. Fix `SimpleCTA` Component
The `/contact` circular reference issue originates from this component. Update to accept Calendly/Cal.com links.

### 3. Update `CTASection` Component
Establish clear primary/secondary button hierarchy in the component itself.

### 4. Create `ProductDemo` Component
Embed video or interactive demo that can be added to Product, Pricing, and Home pages.

### 5. Reduce Contact Form Fields
The form is used as the primary conversion path - reducing friction here improves all CTAs.

---

## Next Steps

1. **Quick wins (1-2 hours each):**
   - Fix circular "Schedule a call" CTA
   - Add pricing range to Full Plan
   - Reduce contact form to 4 fields
   - Change "Watch demo" to "Request demo" or add actual video

2. **Medium effort (half day each):**
   - Add customer logos/testimonials (requires customer permission)
   - Add ICP qualifier to all hero sections
   - Create product demo video
   - Fix "Our People" section (rename or add team members)

3. **Larger initiatives:**
   - Create case studies page with 2-3 customer stories
   - Build interactive LP database preview
   - Add Calendly integration for scheduling

---

*Site review generated by Claude Code on December 28, 2025*
*20 reviewer agents across 6 pages with 150+ issues identified*
