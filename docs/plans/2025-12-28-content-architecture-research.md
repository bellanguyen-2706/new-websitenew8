# Content Architecture Research: CQ Marketing Website

**Date:** December 28, 2025
**Status:** Draft for Review
**Author:** Claude Code

---

## Executive Summary

This document evaluates content management architectures for the CQ (CapQ) marketing website. The goal is to move from WordPress to a modern, code-based system that is easy to manage and scale, with content managed via GitHub and Claude Code.

### Key Recommendation

**Hybrid Architecture:** Content Collections (MDX) for marketing content + Drizzle/Turso for structured data (investor database).

---

## Table of Contents

1. [Current State Assessment](#1-current-state-assessment)
2. [Requirements & Constraints](#2-requirements--constraints)
3. [Technology Comparison](#3-technology-comparison)
4. [Architecture Options](#4-architecture-options)
5. [Recommended Solution](#5-recommended-solution)
6. [Implementation Roadmap](#6-implementation-roadmap)
7. [Sources & References](#7-sources--references)

---

## 1. Current State Assessment

### Tech Stack (Excellent Foundation)

| Component | Current | 2025 Best Practice | Status |
|-----------|---------|-------------------|--------|
| Framework | Next.js 16.0.10 | Next.js 14-16 | ✅ Excellent |
| React | 19.2.1 | React 18-19 | ✅ Latest |
| Styling | Tailwind CSS v4 | Tailwind v3-4 | ✅ Excellent |
| Components | shadcn/ui + Radix | shadcn/ui | ✅ Excellent |
| TypeScript | 5.x | TypeScript 5 | ✅ Excellent |

### Content Management (Needs Improvement)

| Area | Current State | Issue |
|------|---------------|-------|
| Marketing pages | Hardcoded in TSX (~760 lines in homepage) | Requires developer for every text change |
| Blog/Insights | Hardcoded arrays | Not scalable |
| Product pages | Hardcoded feature lists | Duplication across 10 pages |
| Investor database | JSON file (`/data/companies.json`) | Limited to 3 entries, no querying |
| Handbook | Hardcoded chapter data | 13 chapters, hard to maintain |
| Glossary | Hardcoded terms | Growing list, needs structure |

### Site Structure

```
/app
├── page.tsx                    # Homepage (760 lines)
├── company/page.tsx            # About
├── pricing/page.tsx            # Pricing
├── contact/page.tsx            # Contact form
├── help/page.tsx               # Help center
├── product/
│   ├── page.tsx                # Product overview
│   ├── lp-database/page.tsx    # 10 feature pages
│   ├── ai-matching/page.tsx
│   └── ... (8 more)
├── resources/
│   ├── insights/               # Blog articles
│   ├── handbook/               # 13 chapters
│   ├── glossary/               # Glossary terms
│   └── database/[slug]/        # Dynamic investor profiles
└── api/
    └── contact/route.ts        # Resend + Google Sheets
```

### What's Working Well

- **Component architecture:** 8/10 — Well-organized, reusable components
- **Responsive design:** 9/10 — Mobile-first, consistent breakpoints
- **Design system:** Strong shadcn/ui integration with custom tokens
- **Performance baseline:** Good — Server Components, optimized fonts

### What Needs Work

- **Content management:** 4/10 — All hardcoded
- **SEO infrastructure:** 4/10 — Missing sitemap, robots.txt, structured data
- **Scalability:** Limited — Adding content requires code changes

---

## 2. Requirements & Constraints

### Must Have

1. **GitHub-managed content** — Team commits content changes directly
2. **Code-based workflow** — No traditional CMS UI needed
3. **Claude Code compatible** — AI can edit content files directly
4. **Type safety** — Catch content errors at build time
5. **Easy to scale** — Adding new pages/posts should be trivial

### Nice to Have

1. Database for structured/queryable data (investor profiles)
2. Preview deployments for content changes
3. Incremental builds (don't rebuild everything)

### Constraints

1. Team can code — no need for non-technical editor UI
2. No analytics/CI-CD focus for now
3. Keep existing component architecture

---

## 3. Technology Comparison

### 3.1 Content Formats

#### Markdown (.md)

Plain text with simple formatting syntax.

```markdown
# Heading

This is **bold** and this is *italic*.

- List item 1
- List item 2
```

**Pros:** Universal, simple, readable
**Cons:** No interactive components, limited formatting

#### MDX (.mdx)

Markdown + JSX — embed React components in content.

```mdx
# Our Platform

CQ helps fund managers raise capital faster.

<FeatureGrid columns={3}>
  <Feature icon="database" title="LP Database" />
  <Feature icon="ai" title="AI Matching" />
  <Feature icon="email" title="Cold Email" />
</FeatureGrid>

Contact us for a demo.
```

**Pros:** Full React power in content, type-safe imports
**Cons:** Slightly more complex than plain markdown

**Recommendation:** MDX for marketing pages, plain markdown for simple blog posts.

---

### 3.2 Content Processing Tools

#### @next/mdx (Official)

Built-in Next.js MDX support. Treats `.mdx` files as pages.

```
app/
├── about/
│   └── page.mdx    ← Automatically becomes /about route
```

**Pros:** Zero config, official support, stable
**Cons:** No schema validation, no type generation

#### Contentlayer (Unmaintained)

Content SDK that validates markdown against schemas and generates TypeScript types.

**Status:** ❌ Unmaintained since Stackbit acquisition by Netlify
**Recommendation:** Do not use for new projects

#### Content Collections (Recommended)

Drop-in Contentlayer replacement by Sebastian Sdorra. Actively maintained.

```typescript
// content-collections.ts
import { defineCollection, defineConfig } from '@content-collections/core'

const posts = defineCollection({
  name: 'posts',
  directory: 'content/posts',
  include: '**/*.mdx',
  schema: (z) => ({
    title: z.string(),
    date: z.string(),
    description: z.string().optional(),
  }),
})

export default defineConfig({
  collections: [posts],
})
```

**Pros:**
- Active maintenance
- TypeScript type generation
- Schema validation at build time
- Works with Next.js App Router
- Fumadocs (popular docs framework) uses it

**Cons:** Additional build step

**Links:**
- https://www.content-collections.dev/
- https://github.com/sdorra/content-collections

#### gray-matter + remark (Manual)

Low-level libraries for parsing markdown.

```typescript
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const { data, content } = matter(fileContents)
const processed = await remark().use(html).process(content)
```

**Pros:** Full control, no magic
**Cons:** More boilerplate, no type generation

#### Comparison Table

| Tool | Type Safety | Schema Validation | Maintained | Complexity |
|------|-------------|-------------------|------------|------------|
| @next/mdx | ❌ | ❌ | ✅ Official | Low |
| Contentlayer | ✅ | ✅ | ❌ Dead | Medium |
| Content Collections | ✅ | ✅ | ✅ Active | Medium |
| gray-matter + remark | ❌ | ❌ | ✅ Stable | Low |

---

### 3.3 Database Options

For structured, queryable data (investor profiles, companies).

#### SQLite (Local)

Single-file database. Zero configuration.

**Pros:** Simple, fast, no server needed
**Cons:** Single machine only, no edge distribution

#### Turso (Edge SQLite)

Distributed SQLite database. Replicas at edge locations worldwide.

```typescript
import { createClient } from '@libsql/client'

const client = createClient({
  url: 'libsql://your-db.turso.io',
  authToken: process.env.TURSO_AUTH_TOKEN,
})
```

**Pros:**
- SQLite compatibility
- Edge replicas (low latency globally)
- Generous free tier (9GB storage, 500 databases)
- Built for serverless

**Cons:** Vendor lock-in (minor — still SQLite)

**Links:**
- https://turso.tech/
- https://docs.turso.tech/sdk/ts/guides/nextjs

#### PostgreSQL (Neon, Supabase, Vercel Postgres)

Full-featured relational database.

**Pros:** Powerful queries, mature ecosystem
**Cons:** Heavier, more expensive, overkill for marketing site

#### Comparison Table

| Database | Best For | Latency | Cost | Complexity |
|----------|----------|---------|------|------------|
| SQLite | Local dev, simple apps | N/A | Free | Very Low |
| Turso | Edge-distributed reads | ~5ms | Free tier | Low |
| PostgreSQL | Complex apps | 50-200ms | $$ | Medium |

**Recommendation:** Turso for investor database — edge performance, SQLite simplicity.

---

### 3.4 ORM Options

#### Prisma

Most popular Node.js ORM. Abstracted query API.

```typescript
const investors = await prisma.company.findMany({
  where: { type: 'hedge_fund' },
  take: 10,
})
```

**Pros:** Great DX, visual studio, migrations
**Cons:** Large bundle (~2MB), requires Prisma Engine binary

#### Drizzle ORM

Lightweight, SQL-like TypeScript ORM.

```typescript
const investors = await db
  .select()
  .from(companies)
  .where(eq(companies.type, 'hedge_fund'))
  .limit(10)
```

**Pros:**
- Tiny bundle (~50KB)
- SQL-like syntax (no abstraction)
- Perfect for serverless/edge
- Native Turso support

**Cons:** Younger ecosystem, fewer guides

**Links:**
- https://orm.drizzle.team/
- https://orm.drizzle.team/docs/get-started-sqlite

#### Comparison Table

| ORM | Bundle Size | Edge Support | Learning Curve | Turso Support |
|-----|-------------|--------------|----------------|---------------|
| Prisma | ~2MB | Limited | Low | Via adapter |
| Drizzle | ~50KB | Excellent | Medium | Native |

**Recommendation:** Drizzle — lighter, better edge support, native Turso integration.

---

### 3.5 Git-Based CMS Tools

These provide UI on top of Git. Not needed if team codes directly, but listed for reference.

| Tool | Approach | Best For |
|------|----------|----------|
| TinaCMS | Visual editing, Git backend | Non-technical editors |
| CloudCannon | Git CMS with visual layer | Marketing teams |
| Decap CMS | Open source, Netlify-backed | Simple blogs |
| Contentrain | Git + serverless hybrid | Mixed teams |

**Recommendation:** Skip these — your team codes directly in GitHub.

---

## 4. Architecture Options

### Option A: Pure Content Collections

All content in MDX files. No database.

```
project/
├── content/
│   ├── pages/
│   │   ├── home.mdx
│   │   ├── pricing.mdx
│   │   └── company.mdx
│   ├── products/
│   │   ├── lp-database.mdx
│   │   ├── ai-matching.mdx
│   │   └── ... (8 more)
│   ├── blog/
│   │   └── *.mdx
│   ├── handbook/
│   │   └── chapters/*.mdx
│   └── glossary/
│       └── terms/*.mdx
├── app/
│   └── ... (pages import from content)
└── content-collections.ts
```

**Workflow:**
1. Claude Code edits MDX files
2. `git commit && git push`
3. Vercel rebuilds and deploys

**Pros:**
- Simplest architecture
- Git is your database (version control for free)
- Type-safe content
- Zero infrastructure

**Cons:**
- Full rebuild on content change
- No real-time queries
- Large datasets (150K investors) would be slow

**Best for:** Marketing pages, blog, handbook, glossary

---

### Option B: Database-First

All content in Turso database. MDX for complex pages only.

```
project/
├── lib/
│   └── db/
│       ├── schema.ts      # Drizzle schema
│       ├── client.ts      # Turso connection
│       └── seed.ts        # Seed from files
├── app/
│   ├── api/
│   │   └── content/       # CRUD endpoints
│   └── ...
└── content/
    └── seed/*.json        # Initial data
```

**Workflow:**
1. Define schema in TypeScript
2. Claude Code can call API or edit seed files
3. Content queryable in real-time

**Pros:**
- Real-time queries
- Filtering, search, pagination
- Scales to large datasets

**Cons:**
- More infrastructure
- Sync complexity
- Overkill for static marketing pages

**Best for:** Investor database, dynamic listings

---

### Option C: Hybrid (Recommended)

MDX for marketing content, database for structured data.

```
project/
├── content/                    # Marketing content (MDX)
│   ├── pages/
│   │   ├── home.mdx
│   │   ├── pricing.mdx
│   │   └── company.mdx
│   ├── products/*.mdx
│   ├── blog/*.mdx
│   ├── handbook/*.mdx
│   └── glossary/*.mdx
│
├── lib/
│   └── db/                     # Structured data (Drizzle + Turso)
│       ├── schema.ts
│       └── client.ts
│
├── app/
│   ├── page.tsx               # Uses content/pages/home.mdx
│   ├── resources/
│   │   └── database/
│   │       └── [slug]/        # Uses Turso for investor profiles
│   └── ...
│
└── content-collections.ts      # Schema definitions
```

**Workflow:**
- Marketing content: Edit MDX → commit → deploy
- Investor data: Query Turso → render dynamically

**Pros:**
- Right tool for each job
- Marketing content easy to edit
- Investor database scales to 150K+
- Type safety everywhere

**Cons:**
- Two systems to understand
- Slightly more complex

---

## 5. Recommended Solution

### Architecture: Hybrid (Option C)

```
┌─────────────────────────────────────────────────────────────┐
│                     CQ Marketing Website                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌──────────────────┐         ┌──────────────────┐         │
│   │  Content Layer   │         │   Data Layer     │         │
│   │                  │         │                  │         │
│   │  /content/*.mdx  │         │  Turso (SQLite)  │         │
│   │        ↓         │         │        ↓         │         │
│   │  Content         │         │  Drizzle ORM     │         │
│   │  Collections     │         │                  │         │
│   │        ↓         │         │                  │         │
│   │  Type-safe JSON  │         │                  │         │
│   └────────┬─────────┘         └────────┬─────────┘         │
│            │                            │                    │
│            └──────────┬─────────────────┘                    │
│                       ↓                                      │
│            ┌──────────────────┐                              │
│            │   Next.js App    │                              │
│            │   (App Router)   │                              │
│            └──────────────────┘                              │
│                       ↓                                      │
│            ┌──────────────────┐                              │
│            │     Vercel       │                              │
│            │   (Deployment)   │                              │
│            └──────────────────┘                              │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 16 (keep current) | App foundation |
| Content Format | MDX | Marketing pages, blog |
| Content Processing | Content Collections | Type-safe content |
| Database | Turso | Investor profiles |
| ORM | Drizzle | Database queries |
| Styling | Tailwind v4 (keep current) | CSS |
| Components | shadcn/ui (keep current) | UI primitives |
| Deployment | Vercel | Hosting, edge functions |

### Content Structure

```
content/
├── pages/
│   ├── home.mdx              # Homepage content
│   ├── pricing.mdx           # Pricing tiers, FAQs
│   ├── company.mdx           # About, team, mission
│   └── help.mdx              # Help center
│
├── products/
│   ├── _index.mdx            # Product overview
│   ├── lp-database.mdx
│   ├── ai-matching.mdx
│   ├── cold-email.mdx
│   ├── data-room.mdx
│   ├── ai-qa.mdx
│   ├── nda-signing.mdx
│   ├── lp-portal.mdx
│   ├── commitment-tracking.mdx
│   └── due-diligence.mdx
│
├── blog/
│   ├── 2025-01-fund-management-guide.mdx
│   ├── 2025-01-investment-software.mdx
│   └── ...
│
├── handbook/
│   ├── 01-introduction.mdx
│   ├── 02-getting-started.mdx
│   └── ... (13 chapters)
│
└── glossary/
    ├── accredited-investor.mdx
    ├── carried-interest.mdx
    └── ...
```

### Database Schema (Drizzle)

```typescript
// lib/db/schema.ts
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const companies = sqliteTable('companies', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  type: text('type').notNull(), // 'hedge_fund', 'pe', 'vc', etc.
  aum: text('aum'),
  location: text('location'),
  description: text('description'),
  website: text('website'),
  logoUrl: text('logo_url'),
  createdAt: integer('created_at', { mode: 'timestamp' }),
  updatedAt: integer('updated_at', { mode: 'timestamp' }),
})

export const contacts = sqliteTable('contacts', {
  id: text('id').primaryKey(),
  companyId: text('company_id').references(() => companies.id),
  name: text('name').notNull(),
  title: text('title'),
  email: text('email'),
  linkedin: text('linkedin'),
})
```

---

## 6. Implementation Roadmap

### Phase 1: Content Collections Setup (Week 1)

1. Install Content Collections
   ```bash
   pnpm add @content-collections/core @content-collections/mdx @content-collections/next
   ```

2. Create `content-collections.ts` config

3. Migrate homepage content to `/content/pages/home.mdx`

4. Update `app/page.tsx` to import from content

5. Verify build works

### Phase 2: Migrate Marketing Pages (Week 2)

1. Migrate remaining pages to MDX:
   - pricing.mdx
   - company.mdx
   - help.mdx

2. Migrate product pages (10 pages)

3. Update page components to use content imports

### Phase 3: Blog & Resources (Week 3)

1. Set up blog collection schema

2. Migrate existing blog posts to MDX

3. Migrate handbook chapters

4. Migrate glossary terms

### Phase 4: Database Setup (Week 4)

1. Create Turso database

2. Set up Drizzle schema

3. Migrate `/data/companies.json` to Turso

4. Update `/resources/database/[slug]` to query Turso

5. Add search/filter capabilities

### Phase 5: Polish & SEO (Week 5)

1. Add `sitemap.ts` and `robots.ts`

2. Add JSON-LD structured data

3. Generate OG images

4. Performance audit

---

## 7. Sources & References

### Content Collections
- [Content Collections Documentation](https://www.content-collections.dev/)
- [Migrating from Contentlayer to Content Collections (Dub)](https://dub.co/blog/content-collections)
- [Contentlayer to Content Collections Migration Guide](https://www.yashagarwal.in/notes/contentlayer-to-content-collections)

### MDX & Next.js
- [Next.js MDX Guide](https://nextjs.org/docs/app/guides/mdx)
- [Building a Blog with Next.js and MDX](https://www.alexchantastic.com/building-a-blog-with-next-and-mdx)

### Database & ORM
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [Turso + Next.js Guide](https://docs.turso.tech/sdk/ts/guides/nextjs)
- [Drizzle vs Prisma Comparison 2025](https://www.bytebase.com/blog/drizzle-vs-prisma/)
- [Blazing Fast Next.js with Drizzle and Turso](https://patelvivek.dev/blog/drizzle-turso-nextjs)

### JAMstack & Architecture
- [JAMstack Architecture Guide 2025](https://www.nucamp.co/blog/coding-bootcamp-full-stack-web-and-mobile-development-2025-jamstack-architecture-building-fast-and-secure-websites-in-2025)
- [React and JAMstack in 2025](https://www.growin.com/blog/react-and-the-jamstack-web-applications-2025/)
- [Future of Web Architecture: JAMstack White Paper](https://www.keencomputer.com/solutions/software-engineering/880-research-white-paper-the-future-of-web-architecture-jamstack-and-static-site-generators-as-the-foundation-of-agile-digital-transformation-2025-2026)

### Git-Based CMS
- [TinaCMS](https://tina.io/)
- [CloudCannon Git CMS](https://cloudcannon.com/git-cms/)
- [What is a Git-Based CMS](https://craftercms.com/blog/2021/07/what-is-a-git-based-cms)

### Headless CMS Comparisons
- [Best Headless CMS for Next.js 2025](https://caisy.io/blog/perfect-headless-cms-for-nextjs)
- [Top 10 CMS for Next.js (Hygraph)](https://hygraph.com/blog/nextjs-cms)
- [Payload CMS](https://payloadcms.com/)

---

## Appendix A: Current Package Dependencies

```json
{
  "dependencies": {
    "next": "16.0.10",
    "react": "^19.2.1",
    "react-dom": "^19.2.1",
    "@radix-ui/react-*": "various",
    "lucide-react": "^0.511.0",
    "tailwind-merge": "^3.0.2",
    "clsx": "^2.1.1",
    "resend": "^4.0.0",
    "googleapis": "^140.0.1"
  }
}
```

## Appendix B: Proposed New Dependencies

```json
{
  "dependencies": {
    "@content-collections/core": "latest",
    "@content-collections/mdx": "latest",
    "@content-collections/next": "latest",
    "@libsql/client": "latest",
    "drizzle-orm": "latest"
  },
  "devDependencies": {
    "drizzle-kit": "latest"
  }
}
```

---

*Document generated by Claude Code on December 28, 2025*
