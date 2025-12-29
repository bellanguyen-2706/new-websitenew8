"use client"

import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  TrendingUp,
  BookOpen,
  Database,
  BookMarked,
  Menu,
  X,
  ChevronDown,
  Mail,
  FolderOpen,
  MessageSquare,
  FileSignature,
  Building2,
  TrendingUp as ChartLine,
  CircleDot,
  HelpCircle,
  Users,
  Newspaper,
  Phone,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import React, { useState, useEffect } from "react"

// Product menu organized by category - links to v2 product pages
const productCategories = [
  {
    title: "FIND INVESTORS",
    items: [
      {
        title: "LP Database",
        href: "/product/lp-database-v2",
        description: "150K+ investor profiles & mandates",
        icon: Database,
      },
      {
        title: "AI Matching",
        href: "/product/ai-matching-v2",
        description: "Score & rank investor fit",
        icon: CircleDot,
      },
    ],
  },
  {
    title: "REACH & ENGAGE",
    items: [
      {
        title: "Cold Email",
        href: "/product/cold-email-v2",
        description: "Personalized outreach sequences",
        icon: Mail,
      },
      {
        title: "Data Room",
        href: "/product/data-room-v2",
        description: "Secure document sharing",
        icon: FolderOpen,
      },
      {
        title: "AI Q&A",
        href: "/product/ai-qa-v2",
        description: "24/7 investor question handling",
        icon: MessageSquare,
      },
    ],
  },
  {
    title: "CLOSE DEALS",
    items: [
      {
        title: "NDA Signing",
        href: "/product/nda-signing-v2",
        description: "Gate access without manual chasing",
        icon: FileSignature,
      },
      {
        title: "LP Portal",
        href: "/product/lp-portal-v2",
        description: "Branded investor experience",
        icon: Building2,
      },
      {
        title: "Commitment Tracking",
        href: "/product/commitment-tracking-v2",
        description: "From soft-circle to hard commit",
        icon: ChartLine,
      },
    ],
  },
]

// Flat list for mobile menu
const productItems = productCategories.flatMap((cat) => cat.items)

const resourceItems = [
  {
    title: "Insights",
    href: "/resources/insights",
    description: "Expertise and trends in alternative investing.",
    icon: TrendingUp,
  },
  {
    title: "Glossary",
    href: "/resources/glossary",
    description: "Comprehensive glossary of alternative investment terms.",
    icon: BookOpen,
  },
  {
    title: "Database",
    href: "/resources/database",
    description: "Access our extensive investor and allocator database.",
    icon: Database,
  },
  {
    title: "The Fund One Handbook",
    href: "/resources/handbook",
    description: "Complete guide for first-time fund managers.",
    icon: BookMarked,
  },
  {
    title: "Help Center",
    href: "/help",
    description: "Get support and answers to common questions.",
    icon: HelpCircle,
  },
]

// Company items - updated to v2 routes
const companyItems = [
  {
    title: "About Us",
    href: "/company-v2",
    description: "Learn about our mission and team.",
    icon: Users,
  },
  {
    title: "News",
    href: "/news",
    description: "Latest updates and announcements.",
    icon: Newspaper,
  },
  {
    title: "Contact",
    href: "/contact-v2",
    description: "Get in touch with our team.",
    icon: Phone,
  },
]

interface NavigationProps {
  currentPage?: "home" | "product" | "pricing" | "resources" | "about" | "contact"
}

export function NavigationV2({ currentPage }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productExpanded, setProductExpanded] = useState(false)
  const [resourcesExpanded, setResourcesExpanded] = useState(false)
  const [companyExpanded, setCompanyExpanded] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch from Radix UI NavigationMenu
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--cq-stroke-primary)] bg-background/80 backdrop-blur-lg">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-10">
            <Link href="/home-v2" onClick={() => setMobileMenuOpen(false)}>
              <Image src="/cq-logo.svg" alt="CQ" width={48} height={48} />
            </Link>
            {mounted && (
            <div className="hidden md:flex items-center gap-6">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "text-sm bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 h-auto font-normal",
                        currentPage === "product"
                          ? "text-[var(--cq-text-primary)]"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      )}
                    >
                      Product
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-[720px] p-6">
                        {/* Product Overview Link - v2 */}
                        <NavigationMenuLink asChild>
                          <Link
                            href="/product-v2"
                            className="flex items-center gap-4 select-none rounded-md p-3 mb-4 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)] border-b border-[var(--cq-stroke-primary)] pb-4"
                          >
                            <div>
                              <div className="text-sm font-medium leading-none mb-1">Product Overview</div>
                              <p className="text-sm leading-snug text-[var(--cq-text-secondary)]">
                                Explore all CQ features and capabilities
                              </p>
                            </div>
                          </Link>
                        </NavigationMenuLink>

                        {/* Three Column Categories */}
                        <div className="grid grid-cols-3 gap-8">
                          {productCategories.map((category) => (
                            <div key={category.title}>
                              <h3 className="text-xs font-semibold tracking-wider text-[var(--cq-text-territory)] mb-4">
                                {category.title}
                              </h3>
                              <ul className="space-y-1">
                                {category.items.map((item) => (
                                  <li key={item.title}>
                                    <NavigationMenuLink asChild>
                                      <Link
                                        href={item.href}
                                        className="flex items-start gap-3 select-none rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                                      >
                                        <div className="mt-0.5 p-1.5 rounded-md border border-[var(--cq-stroke-primary)] bg-background">
                                          <item.icon className="h-4 w-4 text-[var(--cq-text-primary)]" />
                                        </div>
                                        <div>
                                          <div className="text-sm font-medium leading-none mb-1">{item.title}</div>
                                          <p className="text-xs leading-snug text-[var(--cq-text-secondary)]">
                                            {item.description}
                                          </p>
                                        </div>
                                      </Link>
                                    </NavigationMenuLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <Link
                href="/pricing-v2"
                className={cn(
                  "text-sm transition-colors",
                  currentPage === "pricing"
                    ? "text-[var(--cq-text-primary)] font-medium"
                    : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                )}
              >
                Pricing
              </Link>

              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "text-sm bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 h-auto font-normal",
                        currentPage === "resources"
                          ? "text-[var(--cq-text-primary)]"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      )}
                    >
                      Resources
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-[400px] p-6">
                        {/* Resources Overview Link */}
                        <NavigationMenuLink asChild>
                          <Link
                            href="/resources"
                            className="flex items-center gap-4 select-none rounded-md p-3 mb-4 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)] border-b border-[var(--cq-stroke-primary)] pb-4"
                          >
                            <div>
                              <div className="text-sm font-medium leading-none mb-1">Resources Overview</div>
                              <p className="text-sm leading-snug text-[var(--cq-text-secondary)]">
                                Guides, templates, and best practices
                              </p>
                            </div>
                          </Link>
                        </NavigationMenuLink>

                        {/* Resource Items */}
                        <ul className="space-y-1">
                          {resourceItems.map((item) => (
                            <li key={item.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={item.href}
                                  className="flex items-start gap-3 select-none rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                                >
                                  <div className="mt-0.5 p-1.5 rounded-md border border-[var(--cq-stroke-primary)] bg-background">
                                    <item.icon className="h-4 w-4 text-[var(--cq-text-secondary)]" />
                                  </div>
                                  <div>
                                    <div className="text-sm font-medium leading-none mb-1">{item.title}</div>
                                    <p className="text-xs leading-snug text-[var(--cq-text-secondary)]">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger
                      className={cn(
                        "text-sm bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent px-2 h-auto font-normal",
                        currentPage === "about" || currentPage === "contact"
                          ? "text-[var(--cq-text-primary)]"
                          : "text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      )}
                    >
                      Company
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-[300px] p-6">
                        <ul className="space-y-1">
                          {companyItems.map((item) => (
                            <li key={item.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={item.href}
                                  className="flex items-start gap-3 select-none rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-[var(--cq-surface-secondary)] focus:bg-[var(--cq-surface-secondary)]"
                                >
                                  <div className="mt-0.5 p-1.5 rounded-md border border-[var(--cq-stroke-primary)] bg-background">
                                    <item.icon className="h-4 w-4 text-[var(--cq-text-secondary)]" />
                                  </div>
                                  <div>
                                    <div className="text-sm font-medium leading-none mb-1">{item.title}</div>
                                    <p className="text-xs leading-snug text-[var(--cq-text-secondary)]">
                                      {item.description}
                                    </p>
                                  </div>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-sm hidden sm:inline-flex" asChild>
              <Link href="https://app.capq.ai/home/" target="_blank" rel="noopener noreferrer">
                Log in
              </Link>
            </Button>
            <Button size="sm" className="text-sm bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90 hidden sm:inline-flex" asChild>
              <Link href="/contact-v2">
                Book a demo
              </Link>
            </Button>
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--cq-stroke-primary)] bg-background">
          <div className="px-6 py-4 space-y-1">
            {/* Product Section */}
            <div>
              <button
                className="flex items-center justify-between w-full py-3 text-left"
                onClick={() => setProductExpanded(!productExpanded)}
              >
                <span className={cn(
                  "text-base font-medium",
                  currentPage === "product" ? "text-[var(--cq-text-primary)]" : "text-[var(--cq-text-secondary)]"
                )}>
                  Product
                </span>
                <ChevronDown className={cn(
                  "w-5 h-5 text-[var(--cq-text-territory)] transition-transform",
                  productExpanded && "rotate-180"
                )} />
              </button>
              {productExpanded && (
                <div className="pl-4 pb-2 space-y-1">
                  <Link
                    href="/product-v2"
                    className="block py-2.5 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Product Overview
                  </Link>
                  {productItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2.5 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Pricing - v2 */}
            <Link
              href="/pricing-v2"
              className={cn(
                "block py-3 text-base font-medium",
                currentPage === "pricing" ? "text-[var(--cq-text-primary)]" : "text-[var(--cq-text-secondary)]"
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </Link>

            {/* Resources Section */}
            <div>
              <button
                className="flex items-center justify-between w-full py-3 text-left"
                onClick={() => setResourcesExpanded(!resourcesExpanded)}
              >
                <span className={cn(
                  "text-base font-medium",
                  currentPage === "resources" ? "text-[var(--cq-text-primary)]" : "text-[var(--cq-text-secondary)]"
                )}>
                  Resources
                </span>
                <ChevronDown className={cn(
                  "w-5 h-5 text-[var(--cq-text-territory)] transition-transform",
                  resourcesExpanded && "rotate-180"
                )} />
              </button>
              {resourcesExpanded && (
                <div className="pl-4 pb-2 space-y-1">
                  <Link
                    href="/resources"
                    className="block py-2.5 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Resources Overview
                  </Link>
                  {resourceItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2.5 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Company Section - v2 links */}
            <div>
              <button
                className="flex items-center justify-between w-full py-3 text-left"
                onClick={() => setCompanyExpanded(!companyExpanded)}
              >
                <span className={cn(
                  "text-base font-medium",
                  currentPage === "about" || currentPage === "contact" ? "text-[var(--cq-text-primary)]" : "text-[var(--cq-text-secondary)]"
                )}>
                  Company
                </span>
                <ChevronDown className={cn(
                  "w-5 h-5 text-[var(--cq-text-territory)] transition-transform",
                  companyExpanded && "rotate-180"
                )} />
              </button>
              {companyExpanded && (
                <div className="pl-4 pb-2 space-y-1">
                  {companyItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2.5 text-sm text-[var(--cq-text-secondary)] hover:text-[var(--cq-text-primary)]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile CTA buttons - v2 links */}
            <div className="pt-4 space-y-3 border-t border-[var(--cq-stroke-primary)] mt-2">
              <Button variant="outline" className="w-full justify-center" asChild>
                <Link href="https://app.capq.ai/home/" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                  Log in
                </Link>
              </Button>
              <Button className="w-full justify-center bg-[var(--cq-button-black)] hover:bg-[var(--cq-button-black)]/90" asChild>
                <Link href="/contact-v2" onClick={() => setMobileMenuOpen(false)}>
                  Book a demo
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
