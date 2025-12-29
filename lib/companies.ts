import companiesData from "@/data/companies.json"

// Types for company data
export interface CompanyOverview {
  values: string
  ownership: string
  demographics: string
  risk_tolerance: string
  case_studies: string
}

export interface CompanyTrackRecord {
  team_experience: string
  notable_achievements: string
  project_track_record: string
}

export interface CompanyLegalCompliance {
  registration: string
  compliance_notes: string
}

export interface CompanyContact {
  email: string
  phone: string
  linkedin: string
  twitter: string
  website: string
  address: string
}

export interface CompanyFAQ {
  question: string
  answer: string
}

export interface Company {
  id: string
  name: string
  slug: string
  logo_url: string
  description: string
  firm_types: string[]
  investment_strategies: string[]
  investment_roles: string[]
  establishment_year: string
  mission: string
  investment_philosophy: string
  overview: CompanyOverview
  track_record: CompanyTrackRecord
  legal_and_compliance: CompanyLegalCompliance
  contact_information: CompanyContact
  faq: CompanyFAQ[]
  similar_firms: string[]
}

// Get all companies
export function getAllCompanies(): Company[] {
  return companiesData as Company[]
}

// Get all company slugs for static generation
export function getAllCompanySlugs(): string[] {
  return (companiesData as Company[]).map((company) => company.slug)
}

// Get a single company by slug
export function getCompanyBySlug(slug: string): Company | undefined {
  return (companiesData as Company[]).find((company) => company.slug === slug)
}

// Get companies grouped by first letter (for directory page)
export function getCompaniesByLetter(): Record<string, Company[]> {
  const companies = companiesData as Company[]
  const grouped: Record<string, Company[]> = {}

  companies.forEach((company) => {
    const firstChar = company.name.charAt(0).toUpperCase()
    // Group special characters under "#"
    const key = /[A-Z]/.test(firstChar) ? firstChar : "#"

    if (!grouped[key]) {
      grouped[key] = []
    }
    grouped[key].push(company)
  })

  // Sort each group alphabetically
  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => a.name.localeCompare(b.name))
  })

  return grouped
}

// Search companies by name
export function searchCompanies(query: string): Company[] {
  const companies = companiesData as Company[]
  const lowerQuery = query.toLowerCase()

  return companies.filter((company) =>
    company.name.toLowerCase().includes(lowerQuery) ||
    company.description.toLowerCase().includes(lowerQuery) ||
    company.firm_types.some((type) => type.toLowerCase().includes(lowerQuery))
  )
}

// Get similar companies by name
export function getSimilarCompanies(similarFirmNames: string[]): Company[] {
  const companies = companiesData as Company[]

  return companies.filter((company) =>
    similarFirmNames.some((name) =>
      company.name.toLowerCase().includes(name.toLowerCase())
    )
  )
}

// Generate slug from company name
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
}
