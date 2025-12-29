import Link from "next/link"
import { Search } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { getCompaniesByLetter } from "@/lib/companies"

const alphabetLinks = ["#", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]

export const metadata = {
  title: "Investor Database | CQ",
  description: "Browse our database of 40,000+ investment firms including venture capital, private equity, family offices, and more.",
}

export default function DatabasePage() {
  const companiesByLetter = getCompaniesByLetter()

  // Sort letters alphabetically, with "#" first
  const sortedLetters = Object.keys(companiesByLetter).sort((a, b) => {
    if (a === "#") return -1
    if (b === "#") return 1
    return a.localeCompare(b)
  })

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation currentPage="resources" />

      {/* Hero */}
      <section className="relative py-16 bg-[var(--cq-surface-secondary)]/30">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-6">
              Browse firms
            </h1>

            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--cq-text-territory)]" />
              <input
                type="text"
                placeholder="Search firms..."
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-[var(--cq-stroke-primary)] bg-background focus:outline-none focus:ring-2 focus:ring-[var(--cq-button-primary)]/20 focus:border-[var(--cq-button-primary)]"
              />
            </div>

            <p className="text-sm text-[var(--cq-text-territory)] mt-4">
              Explore our database of 40,000+ investment firms
            </p>
          </div>
        </div>
      </section>

      {/* Alphabet Quick Navigation - Sticky */}
      <section className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-[var(--cq-stroke-primary)] py-4">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap justify-center gap-1.5">
            {alphabetLinks.map((letter) => {
              const hasCompanies = companiesByLetter[letter]?.length > 0
              return (
                <a
                  key={letter}
                  href={hasCompanies ? `#letter-${letter}` : undefined}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors border ${
                    hasCompanies
                      ? "text-[var(--cq-text-secondary)] hover:bg-[var(--cq-surface-secondary)] hover:text-[var(--cq-text-primary)] border-[var(--cq-stroke-primary)]"
                      : "text-[var(--cq-text-territory)]/40 border-transparent cursor-default"
                  }`}
                >
                  {letter}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Firms Directory */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-12">
            {sortedLetters.map((letter) => {
              const companies = companiesByLetter[letter]
              if (!companies || companies.length === 0) return null

              return (
                <div key={letter} id={`letter-${letter}`} className="scroll-mt-32">
                  <h2 className="font-serif text-3xl font-semibold mb-6 text-[var(--cq-text-primary)] border-b border-[var(--cq-stroke-primary)] pb-3">
                    {letter}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-3">
                    {companies.map((company) => (
                      <Link
                        key={company.id}
                        href={`/resources/database/${company.slug}`}
                        className="text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-button-primary)] transition-colors py-1 truncate"
                        title={company.name}
                      >
                        {company.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Empty state if no companies */}
          {sortedLetters.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[var(--cq-text-territory)]">
                No companies found. Add companies to your data/companies.json file.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
