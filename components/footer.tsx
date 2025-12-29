import Link from "next/link"
import Image from "next/image"

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/capq-ai/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/CQ-Platform/61564976912375/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/cq_platform",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Product Overview", href: "/product" },
      { label: "LP Database", href: "/product/lp-database" },
      { label: "AI Matching", href: "/product/ai-matching" },
      { label: "Data Room", href: "/product/data-room" },
      { label: "LP Portal", href: "/product/lp-portal" },
      { label: "Commitment Tracking", href: "/product/commitment-tracking" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/resources/insights" },
      { label: "Glossary", href: "/resources/glossary" },
      { label: "Database", href: "/resources/database" },
      { label: "The Fund One Handbook", href: "/resources/handbook" },
      { label: "Help Center", href: "/help" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/company" },
      { label: "News", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--cq-stroke-primary)] py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-2 md:col-span-1">
            <Image
              src="/cq-logo.svg"
              alt="CQ"
              width={56}
              height={56}
              className="mb-4"
            />
            <p className="text-sm text-[var(--cq-text-territory)] max-w-xs mb-5">
              AI-powered fundraising platform for alternative investments.
            </p>
            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-[var(--cq-stroke-primary)] text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] hover:border-[var(--cq-text-secondary)] transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <div className="font-semibold mb-4 text-sm uppercase tracking-wider text-[var(--cq-text-territory)]">
                {col.title}
              </div>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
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

        {/* Bottom Bar */}
        <div className="flex flex-col items-start md:items-center pt-8 border-t border-[var(--cq-stroke-secondary)] gap-3">
          <p className="text-sm text-[var(--cq-text-territory)] text-left md:text-center w-full">
            Copyright &copy; {new Date().getFullYear()} Developed by Renn Labs
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 w-full md:justify-center">
            <Link
              href="/privacy-policy"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/california-privacy-notice"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              California Privacy Notice
            </Link>
            <Link
              href="/cookie-policy"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Cookie Policy
            </Link>
            <Link
              href="/data-processing-agreement"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Data Processing Agreement
            </Link>
            <Link
              href="/platform-agreement"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Platform Agreement
            </Link>
            <Link
              href="/terms-of-service"
              className="text-sm text-[var(--cq-text-territory)] hover:text-[var(--cq-text-primary)] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
