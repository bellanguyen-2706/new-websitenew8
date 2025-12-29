"use client"

import {
  GlossaryTermLayout,
  GlossarySection,
  GlossaryH2,
  GlossaryParagraph,
  GlossaryKeyInsight,
  GlossaryComparisonGrid,
  GlossaryProsConsGrid,
  GlossaryContentCard,
  GlossaryStatsGrid,
  GlossaryFAQ,
  GlossaryKeyTakeaways,
  TOCItem,
  RelatedTerm,
  FAQItem,
} from "@/components/glossary-term-layout"

// Table of contents for the 2 and 20 page
const tableOfContents: TOCItem[] = [
  { id: "what-is", title: "What is the 2 and 20 Fee Structure?", level: 1 },
  { id: "role", title: "The Role in Alternative Investments", level: 1 },
  { id: "advantages", title: "Advantages and Criticisms", level: 1 },
  { id: "evolution", title: "Evolution and Alternatives", level: 1 },
  { id: "faq", title: "Common Questions", level: 1 },
  { id: "conclusion", title: "Conclusion", level: 1 },
]

// Related glossary terms
const relatedTerms: RelatedTerm[] = [
  { title: "Management Fee", slug: "management-fee", description: "The annual fee charged by fund managers" },
  { title: "Performance Fee", slug: "performance-fee", description: "Fee based on investment returns" },
  { title: "Hurdle Rate", slug: "hurdle-rate", description: "Minimum return before performance fees apply" },
  { title: "High-Water Mark", slug: "high-water-mark", description: "Peak value benchmark for fees" },
  { title: "Carried Interest", slug: "carried-interest", description: "Share of profits for fund managers" },
  { title: "Clawback Provision", slug: "clawback-provision", description: "Return of excess fees to investors" },
]

// FAQ data
const faqItems: FAQItem[] = [
  {
    question: "How does the 2% management fee work?",
    answer: "The 2% management fee is calculated on the total assets under management (AUM) and is collected annually. This fee covers operational expenses and provides a stable income stream for the fund manager."
  },
  {
    question: "What happens if the fund underperforms?",
    answer: "If a fund underperforms, the manager still receives the management fee but may not earn a performance fee. Some funds have \"high-water marks\" ensuring performance fees are only paid on profits exceeding previous peaks."
  },
  {
    question: "Are there any alternatives to the 2 and 20 structure?",
    answer: "Yes, some funds use variations like 1 and 10 or 1.5 and 15, or even fee structures with hurdle rates, which require achieving a minimum return before performance fees are applied."
  },
  {
    question: "Why do investors agree to the 2 and 20 structure?",
    answer: "Investors opt for the 2 and 20 structure as it aligns the manager's incentives with their own, potentially leading to higher returns. The performance fee motivates managers to exceed market expectations."
  },
]

export default function GlossaryTermPage() {
  return (
    <GlossaryTermLayout
      term="2 and 20 Fee Structure"
      definition="The standard compensation framework in hedge funds and private equity, combining a 2% management fee with a 20% performance fee."
      readTime="5 min read"
      tableOfContents={tableOfContents}
      relatedTerms={relatedTerms}
    >
      {/* What is Section */}
      <GlossarySection id="what-is">
        <GlossaryH2>What is the 2 and 20 Fee Structure?</GlossaryH2>
        <GlossaryParagraph>
          The 2 and 20 fee structure is a compensation framework commonly used in hedge funds and private equity, where managers charge a 2% management fee and a 20% performance fee.
        </GlossaryParagraph>
        <GlossaryParagraph>
          This approach aligns the interests of asset managers with investors by providing a steady income through management fees while incentivizing strong performance through performance fees. For example, if a fund manages $100 million and earns a 10% return, the manager collects a $2 million management fee and $2 million from performance.
        </GlossaryParagraph>

        <GlossaryKeyInsight>
          On a $100M fund with 10% returns: 2% management fee = $2M + 20% of $10M gains = $2M performance fee = $4M total compensation.
        </GlossaryKeyInsight>
      </GlossarySection>

      {/* Role Section */}
      <GlossarySection id="role">
        <GlossaryH2>The Role of the 2 and 20 Fee Structure in Alternative Investments</GlossaryH2>
        <GlossaryParagraph>
          The 2 and 20 fee structure is pivotal in alternative investments due to its dual capability: generating income and promoting high returns. It offers managers a consistent revenue stream while motivating them to outperform market benchmarks.
        </GlossaryParagraph>
        <GlossaryParagraph>
          In private equity, this structure supports long-term investment strategies, allowing managers to focus on value creation without immediate pressure. In hedge funds, it encourages risk-managed approaches that aim for alpha generation.
        </GlossaryParagraph>

        <GlossaryComparisonGrid
          items={[
            { title: "Private Equity", description: "Supports long-term investment strategies and value creation focus" },
            { title: "Hedge Funds", description: "Encourages risk-managed approaches for alpha generation" },
          ]}
        />
      </GlossarySection>

      {/* Advantages Section */}
      <GlossarySection id="advantages">
        <GlossaryH2>Advantages and Criticisms of the 2 and 20 Fee Structure</GlossaryH2>
        <GlossaryParagraph>
          One advantage is that it aligns managers&apos; incentives with investors by tying compensation to fund performance. This can lead to aggressive growth strategies that benefit both parties.
        </GlossaryParagraph>
        <GlossaryParagraph>
          However, the model faces criticism for potentially encouraging excessive risk-taking to achieve high returns. Additionally, the fixed management fee can be seen as unreasonably high, particularly in underperforming years.
        </GlossaryParagraph>

        <GlossaryProsConsGrid
          advantages={[
            "Aligns manager and investor interests",
            "Motivates pursuit of strong returns",
            "Provides stable operational funding",
          ]}
          criticisms={[
            "May encourage excessive risk-taking",
            "High fees during underperformance",
            "Fixed fees regardless of results",
          ]}
        />
      </GlossarySection>

      {/* Evolution Section */}
      <GlossarySection id="evolution">
        <GlossaryH2>Evolution and Alternatives to the 2 and 20 Fee Structure</GlossaryH2>
        <GlossaryParagraph>
          Over time, market dynamics and investor demands have led to variations of the 2 and 20 structure, such as hurdle rates and clawback provisions, which add additional layers of performance-based incentives or investor protections.
        </GlossaryParagraph>
        <GlossaryParagraph>
          Some funds have shifted towards lower base fees coupled with higher performance incentives, or even fee structures based solely on returns, to better align interests and adapt to evolving market conditions.
        </GlossaryParagraph>

        <GlossaryContentCard title="Common Variations">
          <GlossaryStatsGrid
            items={[
              { value: "1.5 / 15", label: "Lower fee structure" },
              { value: "1 / 10", label: "Investor-friendly" },
              { value: "0 / 30", label: "Performance-only" },
            ]}
          />
        </GlossaryContentCard>
      </GlossarySection>

      {/* FAQ Section */}
      <GlossarySection id="faq">
        <GlossaryH2>Common Questions About the 2 and 20 Fee Structure</GlossaryH2>
        <GlossaryFAQ items={faqItems} />
      </GlossarySection>

      {/* Conclusion Section */}
      <GlossarySection id="conclusion">
        <GlossaryH2>Conclusion</GlossaryH2>
        <GlossaryParagraph>
          The 2 and 20 fee structure remains a cornerstone in alternative investments, offering both steady income and performance incentives for fund managers. Despite its criticisms, it continues to evolve, reflecting a balance between rewarding high performance and addressing investor concerns.
        </GlossaryParagraph>

        <GlossaryKeyTakeaways
          items={[
            "2% annual management fee on AUM provides operational stability",
            "20% performance fee aligns manager interests with investors",
            "Variations like hurdle rates and clawbacks offer investor protection",
          ]}
        />
      </GlossarySection>
    </GlossaryTermLayout>
  )
}
