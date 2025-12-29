/**
 * Shared Components Index
 *
 * This file re-exports all shared layout and UI components
 * for convenient importing throughout the application.
 *
 * Usage:
 * import { Footer, PageHero, Section, FeatureCard, CheckList } from "@/components/shared"
 */

// Layout Components
export { Footer } from "./footer"
export { PageHero, BrandedHero } from "./page-hero"
export { Section, SectionHeader } from "./section"

// Card Components
export {
  FeatureCard,
  ResourceCard,
  StatCard,
  InfoCard,
} from "./feature-card"

// List Components
export {
  CheckList,
  BulletList,
  NumberedList,
  IconList,
  BulletListLight,
} from "./lists"

// CTA Components
export { CTASection, SimpleCTA } from "./cta-section"
