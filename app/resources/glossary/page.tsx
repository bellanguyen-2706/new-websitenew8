import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BookOpen,
  Search,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const glossaryTerms = [
  { letter: "#", terms: [
    { term: "2 and 20 Fee Structure", definition: "A common compensation arrangement in hedge funds and private equity where managers charge a 2% annual management fee plus 20% of profits.", href: "/resources/glossary/2-and-20-fee-structure" },
    { term: "144A Securities", definition: "Securities issued under Rule 144A that can be traded among qualified institutional buyers without SEC registration." },
    { term: "3/5/10 Rule", definition: "A guideline for alternative investment allocation suggesting limiting exposure based on portfolio size and risk tolerance." },
  ]},
  { letter: "A", terms: [
    { term: "Absolute Return", definition: "An investment strategy that aims to generate positive returns regardless of market conditions, often used by hedge funds." },
    { term: "Accredited Investor", definition: "An individual or entity that meets SEC requirements for investing in unregistered securities, typically based on income or net worth thresholds." },
    { term: "Activist Investing", definition: "A strategy where investors acquire significant stakes in companies to influence management decisions and corporate strategy." },
    { term: "Alpha Generation", definition: "The process of generating returns above a benchmark index through active investment management and security selection." },
    { term: "Angel Investor", definition: "An affluent individual who provides capital for startups, usually in exchange for equity or convertible debt." },
    { term: "Asset Under Management (AUM)", definition: "The total market value of investments that a fund or financial institution manages on behalf of clients." },
  ]},
  { letter: "B", terms: [
    { term: "Beta", definition: "A measure of a security's volatility relative to the overall market, used to assess systematic risk." },
    { term: "Bridging Loan", definition: "Short-term financing used to bridge the gap between immediate capital needs and longer-term funding." },
    { term: "Burn Rate", definition: "The rate at which a company spends its venture capital before generating positive cash flow." },
    { term: "Buyout", definition: "The acquisition of a controlling interest in a company, often using significant leverage." },
  ]},
  { letter: "C", terms: [
    { term: "Capital Call", definition: "A demand by a fund for investors to contribute a portion of their committed capital for investments or expenses." },
    { term: "Carried Interest", definition: "The share of profits (typically 20%) that fund managers receive as performance compensation." },
    { term: "Club Deal", definition: "An investment where multiple private equity firms pool resources to acquire a large company." },
    { term: "Co-Investment", definition: "The opportunity for LPs to invest directly alongside a fund in a specific deal, often with reduced fees." },
    { term: "Committed Capital", definition: "The total amount of capital that limited partners have agreed to invest in a fund over its lifetime." },
  ]},
  { letter: "D", terms: [
    { term: "Deal Flow", definition: "The rate at which investment opportunities are presented to a fund or investor for consideration." },
    { term: "Distressed Investing", definition: "A strategy focused on investing in securities of companies in financial difficulty or bankruptcy." },
    { term: "Drawdown", definition: "The process of calling committed capital from LPs when the fund needs to make investments." },
    { term: "Due Diligence", definition: "The comprehensive investigation and analysis of a potential investment before committing capital." },
  ]},
  { letter: "E", terms: [
    { term: "EBITDA", definition: "Earnings Before Interest, Taxes, Depreciation, and Amortization - a measure of operating performance." },
    { term: "Enterprise Value", definition: "The total value of a company including equity and debt, minus cash and cash equivalents." },
    { term: "Exit Strategy", definition: "The planned method for investors to liquidate their investment and realize returns, such as IPO or sale." },
  ]},
  { letter: "G", terms: [
    { term: "General Partner (GP)", definition: "The managing partner of a fund who makes investment decisions and manages portfolio companies." },
    { term: "Global Macro Strategy", definition: "An investment approach based on analysis of global economic and political trends." },
  ]},
  { letter: "H", terms: [
    { term: "Hedge Fund", definition: "A pooled investment fund that employs various strategies to generate returns for accredited investors." },
    { term: "High-Water Mark", definition: "The highest value a fund has reached, above which performance fees can be charged." },
    { term: "Hurdle Rate", definition: "The minimum return a fund must achieve before the GP can receive carried interest." },
  ]},
  { letter: "I", terms: [
    { term: "Internal Rate of Return (IRR)", definition: "A metric used to evaluate investment profitability, representing the annualized rate of return." },
    { term: "Initial Public Offering (IPO)", definition: "The first sale of stock by a private company to the public, often an exit strategy for PE/VC." },
  ]},
  { letter: "J", terms: [
    { term: "J-Curve", definition: "The typical pattern of private equity returns showing initial negative returns followed by gains as investments mature." },
  ]},
  { letter: "L", terms: [
    { term: "Leveraged Buyout (LBO)", definition: "An acquisition where the buyer uses significant debt to finance the purchase price." },
    { term: "Limited Partner (LP)", definition: "An investor in a fund who provides capital but has limited liability and no management role." },
    { term: "Lock-Up Period", definition: "The timeframe during which investors cannot redeem or sell their investment in a fund." },
  ]},
  { letter: "M", terms: [
    { term: "Management Buyout (MBO)", definition: "An acquisition where the existing management team purchases the company, often with PE backing." },
    { term: "Mezzanine Financing", definition: "A hybrid of debt and equity financing, subordinate to senior debt but senior to common equity." },
    { term: "Multiple on Invested Capital (MOIC)", definition: "A metric measuring total value returned to investors relative to their invested capital." },
  ]},
  { letter: "N", terms: [
    { term: "Net Asset Value (NAV)", definition: "The total value of a fund's assets minus its liabilities, often calculated per share." },
  ]},
  { letter: "P", terms: [
    { term: "Portfolio Company", definition: "A company in which a private equity or venture capital fund has made an investment." },
    { term: "Preferred Return", definition: "The minimum return LPs must receive before the GP earns carried interest, typically 8%." },
    { term: "Private Equity", definition: "Investment in private companies or buyouts of public companies to take them private." },
  ]},
  { letter: "S", terms: [
    { term: "Seed Capital", definition: "Early-stage funding used to support initial development and market research for a startup." },
    { term: "Series A, B, C Funding", definition: "Successive rounds of venture capital financing as a startup grows and scales." },
    { term: "Sharpe Ratio", definition: "A measure of risk-adjusted return, comparing excess return to standard deviation." },
  ]},
  { letter: "V", terms: [
    { term: "Venture Capital", definition: "Financing provided to early-stage, high-potential companies in exchange for equity." },
    { term: "Vesting Schedule", definition: "The timeline over which employees or founders earn full ownership of their equity grants." },
  ]},
  { letter: "W", terms: [
    { term: "Waterfall Distribution", definition: "The order in which profits are distributed among fund participants, typically favoring LPs initially." },
  ]},
]

const alphabetLinks = ["#", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]

export default function GlossaryPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-24 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <BookOpen className="w-3 h-3 mr-1.5" />
              Glossary
            </Badge>
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Glossary of Alternative Investments
            </h1>
            <p className="text-xl text-[var(--cq-text-secondary)] leading-relaxed mb-8">
              A comprehensive guide to 150+ essential terms in private equity, venture capital, hedge funds, and alternative investment management.
            </p>

            {/* Search */}
            <div className="relative max-w-lg">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--cq-text-territory)]" />
              <input
                type="text"
                placeholder="Search terms..."
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background focus:outline-none focus:ring-2 focus:ring-[var(--cq-button-primary)]/20 focus:border-[var(--cq-button-primary)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Alphabet Navigation */}
      <section className="sticky top-16 z-40 border-b border-[var(--cq-stroke-primary)] bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-1 py-4">
            {alphabetLinks.map((letter) => (
              <a
                key={letter}
                href={`#${letter}`}
                className="w-8 h-8 flex items-center justify-center rounded text-sm font-medium text-[var(--cq-text-secondary)] hover:bg-[var(--cq-surface-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
              >
                {letter}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Glossary Terms */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          {glossaryTerms.map((section) => (
            <div key={section.letter} id={section.letter} className="mb-12 scroll-mt-32">
              <h2 className="font-serif text-4xl text-[var(--cq-button-primary)] mb-6 pb-2 border-b border-[var(--cq-stroke-primary)]">
                {section.letter}
              </h2>
              <div className="space-y-6">
                {section.terms.map((item, i) => {
                  const content = (
                    <>
                      <h3 className="font-semibold text-lg mb-2">{item.term}</h3>
                      <p className="text-[var(--cq-text-secondary)] leading-relaxed">{item.definition}</p>
                    </>
                  )

                  return item.href ? (
                    <Link
                      key={i}
                      href={item.href}
                      className="block p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 hover:bg-[var(--cq-surface-secondary)]/30 transition-colors group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">{content}</div>
                        <ArrowRight className="w-5 h-5 text-[var(--cq-text-territory)] group-hover:text-[var(--cq-button-primary)] group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                      </div>
                    </Link>
                  ) : (
                    <div key={i} className="p-6 rounded-xl border border-[var(--cq-stroke-primary)] bg-background hover:border-[var(--cq-button-primary)]/30 transition-colors">
                      {content}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[var(--cq-background-brand)] text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight mb-6">
            Put your knowledge into practice
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Use CQ to find investors, manage your fundraise, and close deals faster with AI-powered tools.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-[var(--cq-background-brand)] hover:bg-white/90" asChild>
              <Link href="https://app.capq.ai/home/">
                Get started free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 px-10 text-lg border-white/20 text-white bg-transparent hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">
                Book a demo
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--cq-stroke-primary)] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Image src="/cq-logo.svg" alt="CQ" width={56} height={56} className="mb-4" />
              <p className="text-sm text-[var(--cq-text-territory)] max-w-xs">
                AI-powered fundraising platform for alternative investments.
              </p>
            </div>
            {[
              {
                title: "Product",
                links: [
                  { label: "Memo Generation", href: "/product/memo-generation" },
                  { label: "Due Diligence", href: "/product/due-diligence" },
                  { label: "Pricing", href: "/pricing" },
                ]
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "/company" },
                  { label: "Contact", href: "/contact" },
                ]
              },
              {
                title: "Resources",
                links: [
                  { label: "Insights", href: "/resources/insights" },
                  { label: "Glossary", href: "/resources/glossary" },
                  { label: "Database", href: "/resources/database" },
                  { label: "Handbook", href: "/resources/handbook" },
                ]
              },
            ].map((col, i) => (
              <div key={i}>
                <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                  {col.title}
                </div>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--cq-stroke-secondary)]">
            <p className="text-sm text-[var(--cq-text-territory)]">
              © {new Date().getFullYear()} CQ. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
