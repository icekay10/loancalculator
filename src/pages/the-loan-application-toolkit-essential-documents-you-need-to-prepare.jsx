import Link from 'next/link';
import { NextSeo } from 'next-seo';
import styles from './LoanApplicationToolkit.module.css';

export default function LoanApplicationToolkit() {
  const seoConfig = {
    title: 'The Loan Application Toolkit: Essential Documents You Need to Prepare',
    description: 'Comprehensive guide to loan application documents: income verification, credit requirements, financial statements. Boost your approval odds with expert tips.',
    canonical: 'https://loancalculatorplanner.com/loan-application-toolkit',
    openGraph: {
      type: 'article',
      url: 'https://loancalculatorplanner.com/loan-application-toolkit',
      title: 'The Loan Application Toolkit: Essential Documents You Need to Prepare',
      description: 'Master the loan application process with our definitive guide to essential documents. Learn exactly what lenders need to maximize approval chances.',
      images: [
        {
          url: 'https://loancalculatorplanner.com/images/loan-documents-toolkit-og.jpg',
          width: 1200,
          height: 630,
          alt: 'Loan Application Documents Toolkit',
        },
      ],
      site_name: 'Loan Calculator Planner',
      article: {
        publishedTime: '2024-01-15T10:00:00+00:00',
        modifiedTime: '2024-01-15T11:00:00+00:00',
        section: 'Loan Application Guide',
        tags: ['loan application', 'documents', 'income verification', 'credit requirements', 'mortgage documents', 'financial planning'],
      },
    },
    twitter: {
      handle: '@LoanCalcPlanner',
      site: '@LoanCalcPlanner',
      cardType: 'summary_large_image',
    },
    additionalMetaTags: [
      {
        name: 'keywords',
        content: 'loan application documents, income verification, W-2 forms, pay stubs, bank statements, credit requirements, mortgage documents, self-employed loan, financial statements, loan approval, debt-to-income ratio, loan checklist'
      },
      {
        name: 'author',
        content: 'Loan Calculator Planner'
      },
      {
        name: 'article:published_time',
        content: '2024-01-15T10:00:00+00:00'
      },
      {
        name: 'article:modified_time',
        content: '2024-01-15T11:00:00+00:00'
      },
      {
        name: 'article:section',
        content: 'Loan Application Guide'
      },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      }
    ],
    additionalLinkTags: [
      {
        rel: 'canonical',
        href: 'https://loancalculatorplanner.com/loan-application-toolkit',
      }
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'The Loan Application Toolkit: Essential Documents You Need to Prepare',
    description: 'Comprehensive guide to loan application documents: income verification, credit requirements, financial statements. Boost your approval odds with expert tips.',
    image: 'https://loancalculatorplanner.com/images/loan-documents-toolkit-og.jpg',
    datePublished: '2024-01-15T10:00:00+00:00',
    dateModified: '2024-01-15T11:00:00+00:00',
    author: {
      '@type': 'Organization',
      name: 'Loan Calculator Planner',
      url: 'https://loancalculatorplanner.com'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Loan Calculator Planner',
      logo: {
        '@type': 'ImageObject',
        url: 'https://loancalculatorplanner.com/logo.png'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://loancalculatorplanner.com/loan-application-toolkit'
    },
    articleSection: 'Loan Application Guide',
    articleBody: `This comprehensive loan application toolkit provides essential information about required documents including income verification (W-2s, pay stubs, tax returns), financial statements, credit requirements, and additional documentation for mortgage, auto, and personal loans. Learn expert tips to boost your approval odds and secure the best loan terms.`,
    keywords: 'loan application, documents, income verification, credit requirements, mortgage documents',
    speaksAbout: [
      'W-2 forms',
      'Pay stubs',
      'Tax returns',
      'Bank statements',
      'Credit reports',
      'Debt-to-income ratio',
      'Self-employed documentation'
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How far back do bank statements need to go for a loan application?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Most lenders require the last 60 days (2 full months) of statements for all checking, savings, and money market accounts. Some programs may require 3-12 months, especially for self-employed borrowers or with certain types of loans like FHA or VA loans.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can I use digital/online bank statements for my loan application?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, digital statements are generally acceptable as long as they show all the same information as paper statements: your name, account number, bank name, and all transactions. Print them as PDFs or take screenshots that include all pages.'
        }
      },
      {
        '@type': 'Question',
        name: 'What if I have gaps in my employment history when applying for a loan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Gaps of more than 30 days typically require a written explanation. Longer gaps may require additional documentation. Consistent employment in the same field for at least two years is ideal, but career changes with increasing income can also be acceptable with proper documentation.'
        }
      },
      {
        '@type': 'Question',
        name: 'How do lenders calculate income for self-employed borrowers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Lenders typically average your last two years of net income from Schedule C (or business returns), adding back certain expenses like depreciation. They may use the lower of the two years if income is declining. Consistent or increasing income over 24+ months yields the best results.'
        }
      }
    ]
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Prepare Your Loan Application Documents',
    description: 'Step-by-step guide to organizing and preparing all required documents for a loan application',
    image: 'https://loancalculatorplanner.com/images/loan-documents-toolkit-og.jpg',
    totalTime: 'PT2H',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '0'
    },
    supply: [
      'Last 30 days of pay stubs',
      'Last two years of W-2 forms',
      'Last two years of tax returns',
      'Last 2 months of bank statements',
      'Government-issued photo ID',
      'Social Security card'
    ],
    tool: [
      'Scanner or smartphone for digital copies',
      'File folders or digital organization system',
      'Calculator for debt-to-income ratio'
    ],
    step: [
      {
        '@type': 'HowToStep',
        name: 'Gather Income Documentation',
        text: 'Collect your most recent 30 days of pay stubs, last two years of W-2 forms, and last two years of federal tax returns. For self-employed borrowers, include business tax returns and year-to-date profit/loss statements.',
        image: 'https://loancalculatorplanner.com/images/step1-income.jpg'
      },
      {
        '@type': 'HowToStep',
        name: 'Collect Financial Statements',
        text: 'Gather the last 2 months of bank statements for all accounts (checking, savings, investment). Include all pages even if blank. Document any large deposits over 50% of your monthly income.',
        image: 'https://loancalculatorplanner.com/images/step2-financial.jpg'
      },
      {
        '@type': 'HowToStep',
        name: 'Prepare Credit and Identity Documents',
        text: 'Have your government-issued photo ID and Social Security card ready. Review your credit report for accuracy and prepare explanations for any issues.',
        image: 'https://loancalculatorplanner.com/images/step3-credit.jpg'
      },
      {
        '@type': 'HowToStep',
        name: 'Organize Additional Documents',
        text: 'For mortgages: include purchase agreement, homeowners insurance quote. For special situations: include divorce decrees, bankruptcy discharge papers, or gift letters for down payment assistance.',
        image: 'https://loancalculatorplanner.com/images/step4-additional.jpg'
      }
    ]
  };

  return (
    <>
      <NextSeo {...seoConfig} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      
      <div className={styles.container}>
        <main className={styles.main}>
          {/* Hero Section */}
          <section className={styles.hero}>
            <h1 className={styles.title}>The Loan Application Toolkit: Essential Documents You Need to Prepare</h1>
            <p className={styles.subtitle}>
              Comprehensive Guide • Expert Tips • Boost Your Approval Odds
            </p>
            <p className={styles.description}>
              Master the loan application process with our definitive guide to essential documents. From income verification to credit requirements, learn exactly what lenders need and how to prepare your paperwork to maximize your chances of approval and secure the best possible terms for your mortgage, auto loan, or personal loan.
            </p>
            <div className={styles.ctaContainer}>
              <Link href="#income-section" className={styles.primaryButton}>
                Start Document Checklist
              </Link>
              <Link href="/free-loan-calculator" className={styles.secondaryButton}>
                Calculate Your Loan
              </Link>
            </div>
          </section>

          {/* Document Categories Grid */}
          <section className={styles.features}>
            <div className={styles.grid}>
              <Link href="#income-section" className={styles.card}>
                <h3>📄 Income & Employment Verification &rarr;</h3>
                <p>Complete guide to W-2s, pay stubs, tax returns, and documentation for self-employed borrowers.</p>
              </Link>
              <Link href="#financial-section" className={styles.card}>
                <h3>💰 Financial Statements & Assets &rarr;</h3>
                <p>Bank statements, investment accounts, retirement funds, and asset documentation requirements.</p>
              </Link>
              <Link href="#credit-section" className={styles.card}>
                <h3>📊 Credit History & Requirements &rarr;</h3>
                <p>Understanding credit reports, scores, inquiries, and how lenders evaluate your creditworthiness.</p>
              </Link>
              <Link href="#additional-section" className={styles.card}>
                <h3>🏠 Property & Additional Documents &rarr;</h3>
                <p>Real estate paperwork, insurance documents, legal forms, and supplementary requirements.</p>
              </Link>
            </div>
          </section>

          {/* Proving Your Income and Employment Stability */}
          <section id="income-section" className={styles.whySection}>
            <h2 className={styles.sectionTitle}>Proving Your Income and Employment Stability</h2>
            <p className={styles.sectionDescription}>
              Lenders need concrete proof of stable, ongoing income to ensure you can repay the loan. Income verification represents 30-40% of the approval decision, making it one of the most critical components of your application.
            </p>
            
            <div className={styles.benefitsGrid}>
              <div className={styles.benefit}>
                <h3>W-2 Employees: Standard Documentation</h3>
                <ul className={styles.checklist}>
                  <li><strong>Most recent 30 days of pay stubs:</strong> Shows year-to-date earnings, deductions, and employment continuity</li>
                  <li><strong>Last two years of W-2 forms:</strong> Demonstrates consistent annual income</li>
                  <li><strong>Last two years of federal tax returns:</strong> Complete returns with all schedules (especially Schedule 1 for additional income)</li>
                  <li><strong>Employer contact information:</strong> HR department details for verification calls</li>
                  <li><strong>Recent promotion letters or raise documentation:</strong> If your income has increased significantly</li>
                </ul>
              </div>
              
              <div className={styles.benefit}>
                <h3>Self-Employed & Business Owners</h3>
                <ul className={styles.checklist}>
                  <li><strong>Last two years of personal tax returns:</strong> Complete returns with all schedules</li>
                  <li><strong>Last two years of business tax returns:</strong> For corporations, partnerships, or LLCs (Forms 1120, 1120S, 1065)</li>
                  <li><strong>Year-to-date profit and loss statement:</strong> Current year financials certified by CPA</li>
                  <li><strong>Business license and documentation:</strong> Proof of legitimate, ongoing business operations</li>
                  <li><strong>1099 forms and client contracts:</strong> For freelancers and independent contractors</li>
                  <li><strong>Bank statements for business accounts:</strong> Minimum 12 months to show cash flow</li>
                </ul>
              </div>
            </div>

            {/* W-2s, Pay Stubs, and Documents for Self-Employed Borrowers */}
            <div className={styles.detailSection}>
              <h3 className={styles.subSectionTitle}>W-2s, Pay Stubs, and Documents for Self-Employed Borrowers</h3>
              <div className={styles.twoColumn}>
                <div className={styles.column}>
                  <h4>🔍 What Lenders Look for in Pay Stubs:</h4>
                  <ul className={styles.detailedList}>
                    <li><strong>Consistency:</strong> Regular deposits from the same employer</li>
                    <li><strong>Year-to-date figures:</strong> Should align with stated annual income</li>
                    <li><strong>Overtime and bonuses:</strong> Must be consistent for at least two years to count fully</li>
                    <li><strong>Gaps in employment:</strong> Any breaks longer than 30 days require explanation</li>
                    <li><strong>Frequency:</strong> Monthly, bi-weekly, or weekly consistency matters</li>
                  </ul>
                </div>
                <div className={styles.column}>
                  <h4>📊 Self-Employed Income Calculation:</h4>
                  <ul className={styles.detailedList}>
                    <li><strong>Average income:</strong> Most lenders use a 2-year average</li>
                    <li><strong>Declining income:</strong> If income decreases year-over-year, lenders use the lower figure</li>
                    <li><strong>Add-backs:</strong> Depreciation, business expenses, and one-time costs may be added back</li>
                    <li><strong>Seasonal businesses:</strong> May require 24-month bank statements</li>
                    <li><strong>Business longevity:</strong> Most require at least 2 years in business</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Why Lenders Verify Employment Right Before Closing */}
            <div className={styles.importantBox}>
              <h3 className={styles.subSectionTitle}>Why Lenders Verify Employment Right Before Closing</h3>
              <p className={styles.importantText}>
                The final employment verification, typically conducted 24-72 hours before closing, is a critical fraud-prevention measure. Lenders check that:
              </p>
              <div className={styles.checkGrid}>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <p>You're still employed at the same position</p>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <p>Your income hasn't changed significantly</p>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <p>You haven't given notice or been terminated</p>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <p>No major company changes affecting your job stability</p>
                </div>
              </div>
              <p className={styles.warning}>
                <strong>⚠️ Important:</strong> Avoid job changes, reduced hours, or switching from salary to commission during the loan process. Even a planned job change can derail your approval if it occurs between application and closing.
              </p>
            </div>
          </section>

          {/* Financial Statements and Credit Requirements */}
          <section id="financial-section" className={styles.howItWorks}>
            <h2 className={styles.sectionTitle}>Financial Statements and Credit Requirements</h2>
            <p className={styles.sectionDescription}>
              Beyond income, lenders need to see your complete financial picture. This includes assets, reserves, liabilities, and credit history. A strong financial profile can compensate for other weaknesses in your application.
            </p>

            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <h3>Asset Documentation</h3>
                <p>Bank statements, investment accounts, retirement funds, and proof of down payment sources</p>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <h3>Liability Review</h3>
                <p>Current debts, monthly obligations, and debt-to-income ratio calculations</p>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <h3>Credit Evaluation</h3>
                <p>Credit scores, payment history, credit utilization, and inquiry analysis</p>
              </div>
            </div>

            {/* Bank Statements: What Lenders Look For (and Why) */}
            <div className={styles.detailSection}>
              <h3 className={styles.subSectionTitle}>Bank Statements: What Lenders Look For (and Why)</h3>
              
              <div className={styles.statementGrid}>
                <div className={styles.statementCard}>
                  <h4>💰 Minimum Requirements:</h4>
                  <ul>
                    <li><strong>Most recent 2 months for all accounts</strong> (checking, savings, money market)</li>
                    <li><strong>All pages of each statement</strong>, even if blank</li>
                    <li><strong>Account numbers visible</strong> but you can redact other sensitive information</li>
                    <li><strong>Name and address matching</strong> your loan application</li>
                  </ul>
                </div>
                
                <div className={styles.statementCard}>
                  <h4>🚩 Common Red Flags:</h4>
                  <ul>
                    <li><strong>Large, undocumented deposits:</strong> Anything over 50% of your monthly income needs explanation</li>
                    <li><strong>Overdrafts or insufficient funds:</strong> Shows financial instability</li>
                    <li><strong>Payday loans or cash advances:</strong> Suggests cash flow problems</li>
                    <li><strong>Undisclosed debts:</strong> Regular payments to creditors not on your application</li>
                  </ul>
                </div>
              </div>
              
              <div className={styles.tipBox}>
                <h4>💡 Pro Tip: Season Your Funds</h4>
                <p>Most lenders require funds for down payment and closing costs to be "seasoned" for at least 60 days. This means the money should be in your account for two months before application. Large recent deposits will require gift letters (if from family) or documentation of source (sale of assets, bonus payment, etc.).</p>
              </div>
            </div>

            {/* Understanding the Credit Pull Process (Soft vs. Hard Inquiry) */}
            <div className={styles.detailSection}>
              <h3 className={styles.subSectionTitle}>Understanding the Credit Pull Process (Soft vs. Hard Inquiry)</h3>
              
              <div className={styles.creditComparison}>
                <div className={styles.creditType}>
                  <h4>🔍 Soft Credit Inquiry</h4>
                  <ul>
                    <li><strong>Does NOT affect your credit score</strong></li>
                    <li><strong>Not visible to other lenders</strong> (only you see it on your report)</li>
                    <li><strong>Typical uses:</strong> Pre-qualification, background checks, employment checks, checking your own credit</li>
                    <li><strong>Duration:</strong> Appears on your report for 24 months</li>
                    <li><strong>Permission:</strong> Generally does not require your explicit permission</li>
                  </ul>
                </div>
                
                <div className={styles.creditType}>
                  <h4>📉 Hard Credit Inquiry</h4>
                  <ul>
                    <li><strong>Can lower your score by 5-10 points</strong> temporarily</li>
                    <li><strong>Visible to all lenders</strong> reviewing your credit report</li>
                    <li><strong>Typical uses:</strong> Mortgage applications, auto loans, credit card applications, student loans</li>
                    <li><strong>Duration:</strong> Affects your score for 12 months, stays on report for 24 months</li>
                    <li><strong>Permission:</strong> Requires your written authorization (included in loan application)</li>
                  </ul>
                </div>
              </div>
              
              <div className={styles.importantNote}>
                <h4>⏱️ Rate Shopping Exception</h4>
                <p>For mortgage, auto, and student loans: Multiple hard inquiries within a 14-45 day period (depending on scoring model) count as a single inquiry for scoring purposes. This allows you to rate shop without excessive score damage. The window starts from the date of the first inquiry.</p>
              </div>
            </div>
          </section>

          {/* Additional Document Requirements */}
          <section id="additional-section" className={styles.popularCalculations}>
            <h2 className={styles.sectionTitle}>Additional Document Requirements</h2>
            <div className={styles.calculationExamples}>
              <div className={styles.example}>
                <h4>🏡 For Mortgage Applicants</h4>
                <ul>
                  <li>Purchase agreement or MLS listing</li>
                  <li>Homeowners insurance quote</li>
                  <li>Property appraisal (ordered by lender)</li>
                  <li>Title insurance documentation</li>
                  <li>Home inspection reports</li>
                </ul>
              </div>
              <div className={styles.example}>
                <h4>👤 Identification & Legal</h4>
                <ul>
                  <li>Government-issued photo ID</li>
                  <li>Social Security card</li>
                  <li>Green card or work permit (if applicable)</li>
                  <li>Divorce decree or separation agreement</li>
                  <li>Bankruptcy discharge papers (if applicable)</li>
                </ul>
              </div>
              <div className={styles.example}>
                <h4>📈 For Investment Properties</h4>
                <ul>
                  <li>Lease agreements for current rentals</li>
                  <li>Tax returns showing rental income</li>
                  <li>Schedule E from tax returns</li>
                  <li>Property management agreements</li>
                  <li>Proof of reserves (6+ months payments)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Checklist Section */}
          <section className={styles.faq}>
            <h2 className={styles.sectionTitle}>Loan Application Document Checklist</h2>
            <div className={styles.faqGrid}>
              <div className={styles.faqItem}>
                <h3>✅ Income Documentation</h3>
                <ul>
                  <li>Last 30 days of pay stubs</li>
                  <li>Last two years W-2 forms</li>
                  <li>Last two years tax returns</li>
                  <li>Year-to-date profit/loss (self-employed)</li>
                  <li>Business tax returns (if applicable)</li>
                </ul>
              </div>
              <div className={styles.faqItem}>
                <h3>✅ Asset Documentation</h3>
                <ul>
                  <li>Last 2 months bank statements (all pages)</li>
                  <li>Investment and retirement account statements</li>
                  <li>Gift letters (if down payment help)</li>
                  <li>Proof of other assets (real estate, vehicles)</li>
                </ul>
              </div>
              <div className={styles.faqItem}>
                <h3>✅ Credit & Identity Documents</h3>
                <ul>
                  <li>Government-issued photo ID</li>
                  <li>Social Security card</li>
                  <li>Explanation of credit issues (if applicable)</li>
                  <li>Bankruptcy/discharge papers (if applicable)</li>
                </ul>
              </div>
              <div className={styles.faqItem}>
                <h3>✅ Property Documents (Mortgage)</h3>
                <ul>
                  <li>Purchase agreement</li>
                  <li>Homeowners insurance quote</li>
                  <li>Proof of earnest money deposit</li>
                  <li>Rental agreements (investment properties)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* SEO-Optimized FAQ Section */}
          <section className={styles.faq}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions About Loan Documents</h2>
            <div className={styles.faqGrid}>
              <div className={styles.faqItem}>
                <h3>How far back do bank statements need to go?</h3>
                <p>Most lenders require the last 60 days (2 full months) of statements for all checking, savings, and money market accounts. Some programs may require 3-12 months, especially for self-employed borrowers or with certain types of loans like FHA or VA loans.</p>
              </div>
              <div className={styles.faqItem}>
                <h3>Can I use digital/online statements?</h3>
                <p>Yes, digital statements are generally acceptable as long as they show all the same information as paper statements: your name, account number, bank name, and all transactions. Print them as PDFs or take screenshots that include all pages.</p>
              </div>
              <div className={styles.faqItem}>
                <h3>What if I have gaps in my employment history?</h3>
                <p>Gaps of more than 30 days typically require a written explanation. Longer gaps may require additional documentation. Consistent employment in the same field for at least two years is ideal, but career changes with increasing income can also be acceptable with proper documentation.</p>
              </div>
              <div className={styles.faqItem}>
                <h3>How do lenders calculate self-employed income?</h3>
                <p>Lenders typically average your last two years of net income from Schedule C (or business returns), adding back certain expenses like depreciation. They may use the lower of the two years if income is declining. Consistent or increasing income over 24+ months yields the best results.</p>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className={styles.finalCta}>
            <h2>Ready to Organize Your Loan Documents?</h2>
            <p>Use our comprehensive checklist and expert tips to prepare your loan application package with confidence. Proper documentation preparation can speed up approval and help secure better loan terms.</p>
            <Link href="/free-loan-calculator" className={styles.primaryButton}>
              Calculate Your Potential Loan Payment
            </Link>
            <p className={styles.ctaSubtext}>Free • No sign up required • 100% private calculations</p>
          </section>
        </main>
      </div>
    </>
  );
}