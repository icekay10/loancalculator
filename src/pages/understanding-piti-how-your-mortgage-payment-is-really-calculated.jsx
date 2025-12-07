import Link from 'next/link';
import { NextSeo } from 'next-seo';
import styles from './UnderstandingPITI.module.css';

export default function UnderstandingPITI() {
  const seoConfig = {
    title: 'Understanding PITI: Mortgage Payment Breakdown Explained',
    description: 'Learn what PITI means in mortgage payments: Principal, Interest, Taxes, Insurance. Calculate your true monthly housing costs with escrow explained.',
    canonical: 'https://loancalculatorplanner.com/understanding-piti',
    openGraph: {
      type: 'article',
      url: 'https://loancalculatorplanner.com/understanding-piti',
      title: 'Understanding PITI: Mortgage Payment Breakdown Explained',
      description: 'Complete guide to PITI mortgage payments. Learn about principal, interest, taxes, insurance, and escrow accounts with calculator tools.',
      images: [
        {
          url: 'https://loancalculatorplanner.com/images/piti-mortgage-guide-og.jpg',
          width: 1200,
          height: 630,
          alt: 'PITI Mortgage Payment Guide',
        },
      ],
      site_name: 'Loan Calculator Planner',
      article: {
        publishedTime: '2024-01-15T20:00:00+00:00',
        modifiedTime: '2024-01-15T21:00:00+00:00',
        section: 'Mortgage Education',
        tags: ['PITI', 'mortgage payment', 'escrow account', 'property taxes', 'homeowners insurance', 'PMI', 'mortgage calculator', 'housing costs'],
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
        content: 'PITI mortgage, mortgage payment breakdown, principal interest taxes insurance, escrow account, property tax calculator, homeowners insurance, PMI calculator, mortgage payment calculator, housing costs'
      },
      {
        name: 'author',
        content: 'Loan Calculator Planner'
      },
      {
        name: 'article:published_time',
        content: '2024-01-15T20:00:00+00:00'
      },
      {
        name: 'article:modified_time',
        content: '2024-01-15T21:00:00+00:00'
      },
      {
        name: 'article:section',
        content: 'Mortgage Education'
      },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      }
    ],
    additionalLinkTags: [
      {
        rel: 'canonical',
        href: 'https://loancalculatorplanner.com/understanding-piti',
      }
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Understanding PITI: Mortgage Payment Breakdown Explained',
    description: 'Complete guide to PITI mortgage payments. Learn about principal, interest, taxes, insurance, and escrow accounts with calculator tools.',
    image: 'https://loancalculatorplanner.com/images/piti-mortgage-guide-og.jpg',
    datePublished: '2024-01-15T20:00:00+00:00',
    dateModified: '2024-01-15T21:00:00+00:00',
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
      '@id': 'https://loancalculatorplanner.com/understanding-piti'
    },
    articleSection: 'Mortgage Education',
    articleBody: `This comprehensive guide explains PITI mortgage payments: Principal, Interest, Taxes, and Insurance. Learn about amortization, escrow accounts, property taxes, homeowners insurance, PMI, and how to calculate your true monthly housing costs.`,
    keywords: 'PITI, mortgage payment, escrow, property taxes, homeowners insurance',
    speaksAbout: [
      'Mortgage principal and interest',
      'Property tax calculations',
      'Homeowners insurance costs',
      'Escrow account management',
      'PMI requirements',
      'Mortgage payment breakdown'
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What does PITI stand for in mortgage payments?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PITI stands for Principal, Interest, Taxes, and Insurance. These four components make up your total monthly mortgage payment. Principal reduces your loan balance, interest is the cost of borrowing, taxes are property taxes to your local government, and insurance includes homeowners insurance and possibly mortgage insurance (PMI).'
        }
      },
      {
        '@type': 'Question',
        name: 'How much of my PITI payment typically goes to taxes and insurance?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Taxes and insurance typically make up 25-40% of your total PITI payment. For a $2,500 monthly PITI payment, you can expect $375-$1,000 to go toward taxes and insurance, with the remaining $1,500-$2,125 covering principal and interest. The exact percentage varies by location and property value.'
        }
      },
      {
        '@type': 'Question',
        name: 'What is an escrow account and how does it work with PITI?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'An escrow account is a separate account managed by your lender where a portion of your monthly PITI payment is held to pay property taxes and insurance when they are due. Each month, part of your payment goes into escrow, accumulating until bills are due. This ensures taxes and insurance are paid on time and prevents large lump-sum payments for homeowners.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can I avoid having an escrow account for taxes and insurance?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In some cases, yes. If you have a conventional loan with 20% or more down payment, you may be able to opt out of escrow and pay taxes and insurance directly. However, most lenders require escrow for FHA loans, VA loans, or conventional loans with less than 20% down. Even when optional, 85% of homeowners choose escrow for convenience.'
        }
      }
    ]
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Calculate Your PITI Mortgage Payment',
    description: 'Step-by-step guide to calculating your complete mortgage payment including principal, interest, taxes, and insurance',
    image: 'https://loancalculatorplanner.com/images/piti-mortgage-guide-og.jpg',
    totalTime: 'PT30M',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '0'
    },
    supply: [
      'Loan amount',
      'Interest rate',
      'Property value',
      'Local tax rate',
      'Insurance quotes'
    ],
    tool: [
      'Mortgage calculator',
      'Tax rate lookup tool',
      'Insurance comparison websites'
    ],
    step: [
      {
        '@type': 'HowToStep',
        name: 'Calculate Principal and Interest',
        text: 'Use the mortgage formula: M = P [ i(1 + i)^n ] ÷ [ (1 + i)^n – 1 ] where P = loan amount, i = monthly interest rate (annual ÷ 12), n = total payments (loan term × 12). This gives you your monthly principal and interest payment.',
        image: 'https://loancalculatorplanner.com/images/step1-pi.jpg'
      },
      {
        '@type': 'HowToStep',
        name: 'Determine Annual Property Taxes',
        text: 'Multiply your property value by your local tax rate (found on county assessor website). Divide by 12 to get monthly amount. Example: $350,000 property × 1.5% tax rate = $5,250 annually ÷ 12 = $437.50 monthly.',
        image: 'https://loancalculatorplanner.com/images/step2-taxes.jpg'
      },
      {
        '@type': 'HowToStep',
        name: 'Calculate Insurance Costs',
        text: 'Get homeowners insurance quotes (typically $1,200-$2,000 annually). Add PMI if down payment less than 20% (0.5%-1.5% of loan annually). Example: $1,800 insurance + $2,400 PMI = $4,200 annually ÷ 12 = $350 monthly.',
        image: 'https://loancalculatorplanner.com/images/step3-insurance.jpg'
      },
      {
        '@type': 'HowToStep',
        name: 'Add All Components',
        text: 'Add your monthly amounts: Principal & Interest + Taxes + Insurance = Total PITI Payment. Example: $1,896 P&I + $437.50 taxes + $350 insurance = $2,683.50 total monthly PITI payment.',
        image: 'https://loancalculatorplanner.com/images/step4-total.jpg'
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
            <h1 className={styles.title}>Understanding PITI: How Your Mortgage Payment is Really Calculated</h1>
            <p className={styles.subtitle}>
              Complete PITI Breakdown • Escrow Explained • Real Payment Examples
            </p>
            <p className={styles.description}>
              Discover what PITI really means and why your mortgage payment is more than just principal and interest. 
              Learn how property taxes, insurance, and escrow accounts dramatically impact your monthly housing costs 
              with detailed examples and calculator tools.
            </p>
            <div className={styles.ctaContainer}>
              <Link href="/free-loan-calculator" className={styles.primaryButton}>
                Calculate Your True PITI Payment
              </Link>
              <Link href="#piti-breakdown" className={styles.secondaryButton}>
                Jump to PITI Breakdown
              </Link>
            </div>
          </section>

          {/* Key Statistics Grid */}
          <section className={styles.keyStats}>
            <h2 className={styles.sectionTitle}>PITI By The Numbers: What You're Really Paying</h2>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>25-40%</div>
                <h3>Taxes & Insurance Share</h3>
                <p>Percentage of PITI payment that goes toward taxes and insurance</p>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>$350-800</div>
                <h3>Monthly T&I Costs</h3>
                <p>Average monthly property tax and insurance portion for median homes</p>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>85%</div>
                <h3>Lenders Require Escrow</h3>
                <p>Percentage of mortgages that include escrow for taxes and insurance</p>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>$4,200+</div>
                <h3>Annual Escrow Shortage</h3>
                <p>Average shortage homeowners face when property taxes increase</p>
              </div>
            </div>
          </section>

          {/* H2: Breaking Down the Four Components of PITI */}
          <section className={styles.contentSection} id="piti-breakdown">
            <h2 className={styles.sectionTitle}>Breaking Down the Four Components of PITI</h2>
            <div className={styles.contentCard}>
              <p className={styles.contentIntro}>
                <strong>PITI</strong> stands for <strong>Principal, Interest, Taxes, and Insurance</strong> - 
                the four essential components that make up your total monthly mortgage payment. 
                Understanding each element is crucial for accurate budgeting and financial planning.
              </p>
              
              <div className={styles.pitiVisualization}>
                <div className={styles.pitiChart}>
                  <h4>🔍 Typical $2,500 PITI Payment Breakdown</h4>
                  <div className={styles.chartContainer}>
                    <div className={styles.chartSegment} style={{width: '45%', backgroundColor: 'rgba(59, 130, 246, 0.7)'}}>
                      <span className={styles.chartLabel}>Principal: $625 (25%)</span>
                    </div>
                    <div className={styles.chartSegment} style={{width: '30%', backgroundColor: 'rgba(16, 185, 129, 0.7)'}}>
                      <span className={styles.chartLabel}>Interest: $750 (30%)</span>
                    </div>
                    <div className={styles.chartSegment} style={{width: '15%', backgroundColor: 'rgba(245, 158, 11, 0.7)'}}>
                      <span className={styles.chartLabel}>Taxes: $375 (15%)</span>
                    </div>
                    <div className={styles.chartSegment} style={{width: '10%', backgroundColor: 'rgba(239, 68, 68, 0.7)'}}>
                      <span className={styles.chartLabel}>Insurance: $250 (10%)</span>
                    </div>
                  </div>
                  <p className={styles.chartNote}>
                    <strong>Key Insight:</strong> Taxes and insurance typically make up 25-40% of your total PITI payment, 
                    not just the "extra" costs many homeowners overlook.
                  </p>
                </div>
              </div>

              <div className={styles.componentsGrid}>
                <div className={styles.componentCard}>
                  <div className={styles.componentIcon}>🏦</div>
                  <h3>P = Principal</h3>
                  <p>The actual loan amount you borrowed, paid back in monthly increments.</p>
                  <div className={styles.componentDetail}>
                    <strong>How it works:</strong> Each payment reduces your outstanding loan balance
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Example:</strong> $300,000 loan ÷ 360 months = $833 principal/month (Year 1)
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Unique fact:</strong> Principal payments increase each year as interest decreases
                  </div>
                </div>
                
                <div className={styles.componentCard}>
                  <div className={styles.componentIcon}>💰</div>
                  <h3>I = Interest</h3>
                  <p>The cost of borrowing money, calculated as a percentage of your remaining balance.</p>
                  <div className={styles.componentDetail}>
                    <strong>How it works:</strong> Interest = Remaining Balance × (Annual Rate ÷ 12)
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Example:</strong> $300,000 × (6.5% ÷ 12) = $1,625 interest/month (Year 1)
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Unique fact:</strong> First payments are 70-80% interest, shifting over time
                  </div>
                </div>
                
                <div className={styles.componentCard}>
                  <div className={styles.componentIcon}>🏛️</div>
                  <h3>T = Taxes</h3>
                  <p>Property taxes assessed by your local government, based on home value.</p>
                  <div className={styles.componentDetail}>
                    <strong>How it works:</strong> Annual Tax ÷ 12 months = Monthly escrow payment
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Example:</strong> $4,500 annual tax ÷ 12 = $375/month
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Unique fact:</strong> Can increase 3-7% annually without warning
                  </div>
                </div>
                
                <div className={styles.componentCard}>
                  <div className={styles.componentIcon}>🛡️</div>
                  <h3>I = Insurance</h3>
                  <p>Homeowners insurance plus possibly mortgage insurance (PMI/MIP).</p>
                  <div className={styles.componentDetail}>
                    <strong>How it works:</strong> Protects lender and homeowner from loss
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Example:</strong> $1,200 homeowners + $1,800 PMI ÷ 12 = $250/month
                  </div>
                  <div className={styles.componentDetail}>
                    <strong>Unique fact:</strong> PMI drops at 20% equity, homeowners insurance continues forever
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* H3: Principal and Interest: The Core of Your Loan */}
          <section className={styles.contentSection}>
            <h3 className={styles.subSectionTitle}>Principal and Interest: The Core of Your Loan</h3>
            <div className={styles.contentCard}>
              <p>
                The <strong>Principal and Interest (P&I)</strong> portion is what most people think of as their 
                "mortgage payment," but it's only part of the story. This fixed portion uses amortization 
                formulas to create a predictable payment schedule.
              </p>
              
              <div className={styles.amortizationExample}>
                <h4>📊 Amortization in Action: How P&I Shift Over Time</h4>
                <div className={styles.amortizationTable}>
                  <div className={styles.tableHeader}>
                    <div>Year</div>
                    <div>Monthly Principal</div>
                    <div>Monthly Interest</div>
                    <div>P&I Total</div>
                    <div>Remaining Balance</div>
                  </div>
                  <div className={styles.tableRow}>
                    <div>Year 1</div>
                    <div>$625</div>
                    <div>$1,625</div>
                    <div>$2,250</div>
                    <div>$295,000</div>
                  </div>
                  <div className={styles.tableRow}>
                    <div>Year 5</div>
                    <div>$850</div>
                    <div>$1,400</div>
                    <div>$2,250</div>
                    <div>$275,000</div>
                  </div>
                  <div className={styles.tableRow}>
                    <div>Year 10</div>
                    <div>$1,150</div>
                    <div>$1,100</div>
                    <div>$2,250</div>
                    <div>$240,000</div>
                  </div>
                  <div className={styles.tableRow}>
                    <div>Year 20</div>
                    <div>$1,750</div>
                    <div>$500</div>
                    <div>$2,250</div>
                    <div>$120,000</div>
                  </div>
                  <div className={styles.tableRowHighlight}>
                    <div>Year 30</div>
                    <div>$2,250</div>
                    <div>$0</div>
                    <div>$2,250</div>
                    <div>$0 (Paid Off!)</div>
                  </div>
                </div>
                <p className={styles.tableNote}>
                  <strong>Critical Insight:</strong> In early years, you're mostly paying interest to the bank. 
                  Only after 10+ years does your payment shift toward meaningful principal reduction.
                </p>
              </div>

              <div className={styles.calculationFormula}>
                <h4>🧮 The Math Behind P&I: Standard Amortization Formula</h4>
                <div className={styles.formulaBox}>
                  <p><strong>Monthly P&I Payment Formula:</strong></p>
                  <p className={styles.formula}>M = P [ i(1 + i)^n ] ÷ [ (1 + i)^n – 1 ]</p>
                  <div className={styles.formulaExplanation}>
                    <ul>
                      <li><strong>M</strong> = Monthly mortgage payment</li>
                      <li><strong>P</strong> = Principal loan amount</li>
                      <li><strong>i</strong> = Monthly interest rate (annual rate ÷ 12)</li>
                      <li><strong>n</strong> = Total number of payments (loan term × 12)</li>
                    </ul>
                  </div>
                </div>
                
                <div className={styles.exampleCalculation}>
                  <h5>Real-World Example: $300,000 at 6.5% for 30 Years</h5>
                  <div className={styles.calcSteps}>
                    <div className={styles.calcStep}>
                      <span className={styles.stepNumber}>1</span>
                      <span className={styles.stepText}>Monthly rate: 6.5% ÷ 12 = 0.5417% (0.005417)</span>
                    </div>
                    <div className={styles.calcStep}>
                      <span className={styles.stepNumber}>2</span>
                      <span className={styles.stepText}>Total payments: 30 × 12 = 360 months</span>
                    </div>
                    <div className={styles.calcStep}>
                      <span className={styles.stepNumber}>3</span>
                      <span className={styles.stepText}>Plug into formula: M = $300,000[0.005417(1.005417)^360] ÷ [(1.005417)^360 - 1]</span>
                    </div>
                    <div className={styles.calcStep}>
                      <span className={styles.stepNumber}>4</span>
                      <span className={styles.stepText}>Calculate: <strong>M = $1,896.20</strong> (P&I only)</span>
                    </div>
                  </div>
                  <p className={styles.calcConclusion}>
                    This $1,896 is <strong>just the P&I portion</strong>. You still need to add taxes and insurance 
                    to get your true PITI payment.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* H3: Taxes and Insurance: The Variable Costs You Must Budget For */}
          <section className={styles.contentSection}>
            <h3 className={styles.subSectionTitle}>Taxes and Insurance: The Variable Costs You Must Budget For</h3>
            <div className={styles.contentCard}>
              <p>
                While P&I are relatively fixed, <strong>Taxes and Insurance (T&I)</strong> are the wild cards that 
                can change annually and significantly impact your monthly payment. These costs often surprise 
                first-time homebuyers who only budget for P&I.
              </p>
              
              <div className={styles.tiBreakdown}>
                <div className={styles.tiCategory}>
                  <h4>📝 Property Taxes: Your Largest Variable Cost</h4>
                  <div className={styles.tiDetails}>
                    <div className={styles.detailCard}>
                      <h5>How They're Calculated:</h5>
                      <ul>
                        <li><strong>Assessed Value</strong> × <strong>Tax Rate</strong> = Annual Tax</li>
                        <li>Assessed value is typically 80-90% of market value</li>
                        <li>Tax rates vary wildly: 0.5% to 2.5% of home value</li>
                        <li>Reassessed every 1-3 years, often after improvements</li>
                      </ul>
                    </div>
                    
                    <div className={styles.detailCard}>
                      <h5>Tax Rate Examples by State:</h5>
                      <ul>
                        <li><strong>New Jersey:</strong> 2.49% avg ($7,470/year on $300k)</li>
                        <li><strong>Texas:</strong> 1.80% avg ($5,400/year on $300k)</li>
                        <li><strong>California:</strong> ~1.1% avg ($3,300/year on $300k)</li>
                        <li><strong>Hawaii:</strong> 0.28% avg ($840/year on $300k)</li>
                        <li><strong>National Average:</strong> 1.1% ($3,300/year on $300k)</li>
                      </ul>
                    </div>
                    
                    <div className={styles.detailCard}>
                      <h5>Annual Increases & Escalation:</h5>
                      <ul>
                        <li><strong>Typical annual increase:</strong> 3-7%</li>
                        <li><strong>Cap in some states:</strong> 2-3% max increase</li>
                        <li><strong>Reassessment triggers:</strong> Sale, renovation, addition</li>
                        <li><strong>Special assessments:</strong> Schools, roads, infrastructure</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className={styles.tiCategory}>
                  <h4>🛡️ Insurance Costs: Multiple Layers of Protection</h4>
                  <div className={styles.tiDetails}>
                    <div className={styles.detailCard}>
                      <h5>Homeowners Insurance (HOI):</h5>
                      <ul>
                        <li><strong>National average:</strong> $1,200-$1,800/year</li>
                        <li><strong>Covers:</strong> Structure, personal property, liability</li>
                        <li><strong>Factors affecting cost:</strong> Location, age, construction, claims history</li>
                        <li><strong>Deductibles:</strong> $500-$5,000 (affects premium)</li>
                      </ul>
                    </div>
                    
                    <div className={styles.detailCard}>
                      <h5>Mortgage Insurance (PMI/MIP):</h5>
                      <ul>
                        <li><strong>Required when:</strong> Down payment less than 20%</li>
                        <li><strong>PMI cost:</strong> 0.5%-1.5% of loan annually</li>
                        <li><strong>Example:</strong> $300,000 loan × 1% = $3,000/year ($250/month)</li>
                        <li><strong>Automatic removal:</strong> At 78% loan-to-value ratio</li>
                        <li><strong>Request removal:</strong> At 80% LTV with appraisal</li>
                      </ul>
                    </div>
                    
                    <div className={styles.detailCard}>
                      <h5>Additional Insurance Types:</h5>
                      <ul>
                        <li><strong>Flood insurance:</strong> Required in flood zones ($500-$2,000/year)</li>
                        <li><strong>Earthquake insurance:</strong> High-risk areas ($800-$2,500/year)</li>
                        <li><strong>Wind/Hail:</strong> Required in coastal/tornado areas</li>
                        <li><strong>Umbrella policy:</strong> Extra liability ($150-$300/year)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.costComparison}>
                <h4>💸 True PITI vs P&I: The Shocking Difference</h4>
                <div className={styles.comparisonExample}>
                  <div className={styles.comparisonSide}>
                    <h5>If You Only Budget for P&I:</h5>
                    <p className={styles.paymentAmount}>$1,896/month</p>
                    <p>Monthly shortfall when T&I added: <strong>$625</strong></p>
                    <p>Annual surprise cost: <strong>$7,500</strong></p>
                    <p className={styles.warning}>❌ Budget failure guaranteed</p>
                  </div>
                  
                  <div className={styles.comparisonSide}>
                    <h5>When You Budget for Full PITI:</h5>
                    <p className={styles.paymentAmount}>$2,521/month</p>
                    <p>Includes: $375 taxes + $250 insurance</p>
                    <p>No surprises, proper escrow funding</p>
                    <p className={styles.success}>✅ Financial stability achieved</p>
                  </div>
                </div>
                <p className={styles.comparisonConclusion}>
                  <strong>The bottom line:</strong> Failing to account for T&I is the #1 budgeting mistake 
                  homebuyers make. These costs add 25-40% to your monthly payment and can increase annually.
                </p>
              </div>
            </div>
          </section>

          {/* H2: The Role of Escrow in Managing PITI Payments */}
          <section className={styles.contentSection}>
            <h2 className={styles.sectionTitle}>The Role of Escrow in Managing PITI Payments</h2>
            <div className={styles.contentCard}>
              <p className={styles.contentIntro}>
                An <strong>escrow account</strong> acts as a forced savings account managed by your lender 
                to ensure property taxes and insurance are paid on time. While it adds complexity to your 
                mortgage, it prevents costly lapses in coverage and tax delinquency.
              </p>
              
              <div className={styles.escrowExplanation}>
                <div className={styles.escrowVisual}>
                  <h4>🔄 How Escrow Works: Monthly Flow Diagram</h4>
                  <div className={styles.escrowFlow}>
                    <div className={styles.flowStep}>
                      <div className={styles.flowNumber}>1</div>
                      <div className={styles.flowContent}>
                        <h5>Monthly PITI Payment</h5>
                        <p>You pay $2,521 total PITI</p>
                      </div>
                    </div>
                    
                    <div className={styles.flowArrow}>→</div>
                    
                    <div className={styles.flowStep}>
                      <div className={styles.flowNumber}>2</div>
                      <div className={styles.flowContent}>
                        <h5>Lender Splits Payment</h5>
                        <p>$1,896 → P&I | $625 → Escrow</p>
                      </div>
                    </div>
                    
                    <div className={styles.flowArrow}>→</div>
                    
                    <div className={styles.flowStep}>
                      <div className={styles.flowNumber}>3</div>
                      <div className={styles.flowContent}>
                        <h5>Escrow Accumulation</h5>
                        <p>$625/month × 12 = $7,500/year</p>
                      </div>
                    </div>
                    
                    <div className={styles.flowArrow}>→</div>
                    
                    <div className={styles.flowStep}>
                      <div className={styles.flowNumber}>4</div>
                      <div className={styles.flowContent}>
                        <h5>Annual Payouts</h5>
                        <p>Jan: $4,500 taxes | Jul: $3,000 insurance</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className={styles.escrowBenefits}>
                  <h4>✅ Advantages of Escrow Accounts</h4>
                  <div className={styles.benefitsGrid}>
                    <div className={styles.benefitItem}>
                      <h5>Forced Savings Discipline</h5>
                      <p>Prevents spending money meant for taxes/insurance</p>
                    </div>
                    <div className={styles.benefitItem}>
                      <h5>Payment Convenience</h5>
                      <p>One monthly payment covers everything</p>
                    </div>
                    <div className={styles.benefitItem}>
                      <h5>Timely Payments</h5>
                      <p>Lender handles due dates, avoiding penalties</p>
                    </div>
                    <div className={styles.benefitItem}>
                      <h5>Budget Predictability</h5>
                      <p>Monthly amount smoothed vs large lump sums</p>
                    </div>
                  </div>
                </div>
                
                <div className={styles.escrowRequirements}>
                  <h4>📋 When Escrow is Required vs Optional</h4>
                  <div className={styles.requirementsTable}>
                    <div className={styles.reqRow}>
                      <div className={styles.reqCondition}><strong>Always Required:</strong></div>
                      <div className={styles.reqExplanation}>FHA loans, VA loans, conventional with less than 20% down</div>
                    </div>
                    <div className={styles.reqRow}>
                      <div className={styles.reqCondition}><strong>Usually Required:</strong></div>
                      <div className={styles.reqExplanation}>Conventional loans with 10-19% down payment</div>
                    </div>
                    <div className={styles.reqRow}>
                      <div className={styles.reqCondition}><strong>Often Optional:</strong></div>
                      <div className={styles.reqExplanation}>Conventional loans with 20%+ down payment</div>
                    </div>
                    <div className={styles.reqRow}>
                      <div className={styles.reqCondition}><strong>Rarely Allowed:</strong></div>
                      <div className={styles.reqExplanation}>Investment properties, commercial loans</div>
                    </div>
                  </div>
                  <p className={styles.reqNote}>
                    <strong>Note:</strong> Even when optional, 85% of homeowners choose escrow for convenience 
                    and to avoid payment management headaches.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* H3: How to Estimate Your Annual Property Taxes and Insurance Costs */}
          <section className={styles.contentSection}>
            <h3 className={styles.subSectionTitle}>How to Estimate Your Annual Property Taxes and Insurance Costs</h3>
            <div className={styles.contentCard}>
              <p>
                Accurate T&I estimation is critical for proper budgeting. Here's a step-by-step guide 
                to calculating these costs before you buy, plus tools to avoid surprises.
              </p>
              
              <div className={styles.estimationGuide}>
                <div className={styles.estimationStep}>
                  <div className={styles.stepHeader}>
                    <div className={styles.stepIcon}>1️⃣</div>
                    <h4>Step 1: Research Local Property Tax Rates</h4>
                  </div>
                  <div className={styles.stepContent}>
                    <ul>
                      <li><strong>County assessor website:</strong> Find exact rates for property address</li>
                      <li><strong>Effective tax rate:</strong> Total taxes ÷ market value</li>
                      <li><strong>Millage rates:</strong> Some areas use mills ($1 per $1,000 assessed)</li>
                      <li><strong>Check exemptions:</strong> Homestead, senior, veteran, disability</li>
                    </ul>
                    <div className={styles.toolExample}>
                      <h5>Example Calculation:</h5>
                      <p>Market value: $350,000 × Assessment ratio (85%) = $297,500 assessed value</p>
                      <p>$297,500 × Tax rate (1.5%) = <strong>$4,462.50 annual tax</strong></p>
                      <p>$4,462.50 ÷ 12 = <strong>$371.88 monthly escrow</strong></p>
                    </div>
                  </div>
                </div>
                
                <div className={styles.estimationStep}>
                  <div className={styles.stepHeader}>
                    <div className={styles.stepIcon}>2️⃣</div>
                    <h4>Step 2: Get Homeowners Insurance Quotes</h4>
                  </div>
                  <div className={styles.stepContent}>
                    <ul>
                      <li><strong>Replacement cost:</strong> Cost to rebuild home (not market value)</li>
                      <li><strong>Coverage levels:</strong> Dwelling, contents, liability, loss of use</li>
                      <li><strong>Deductible impact:</strong> Higher deductible = lower premium</li>
                      <li><strong>Discounts:</strong> Bundling, security systems, claims-free</li>
                    </ul>
                    <div className={styles.toolExample}>
                      <h5>Insurance Quote Checklist:</h5>
                      <ul>
                        <li>☑️ Replacement cost appraisal: $400,000</li>
                        <li>☑️ Contents coverage: 50-70% of dwelling ($200,000-$280,000)</li>
                        <li>☑️ Liability: $300,000-$500,000 minimum</li>
                        <li>☑️ Deductible chosen: $1,000 (vs $500 saves 15-20%)</li>
                        <li>☑️ Annual premium: <strong>$1,800</strong> ÷ 12 = <strong>$150/month</strong></li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className={styles.estimationStep}>
                  <div className={styles.stepHeader}>
                    <div className={styles.stepIcon}>3️⃣</div>
                    <h4>Step 3: Calculate PMI If Needed</h4>
                  </div>
                  <div className={styles.stepContent}>
                    <ul>
                      <li><strong>Loan-to-Value (LTV):</strong> Loan ÷ Appraisal value</li>
                      <li><strong>PMI rates:</strong> 0.5%-1.5% annually based on credit and LTV</li>
                      <li><strong>FHA MIP:</strong> Upfront + annual, often for life of loan</li>
                      <li><strong>Automatic termination:</strong> Conventional at 78% LTV</li>
                    </ul>
                    <div className={styles.toolExample}>
                      <h5>PMI Calculation Example:</h5>
                      <p>Loan: $300,000 ÷ Value: $350,000 = 85.7% LTV</p>
                      <p>PMI rate for 680 credit: 0.85% annually</p>
                      <p>$300,000 × 0.85% = <strong>$2,550/year</strong> ÷ 12 = <strong>$212.50/month</strong></p>
                      <p><strong>Total insurance:</strong> $150 HOI + $212.50 PMI = $362.50/month</p>
                    </div>
                  </div>
                </div>
                
                <div className={styles.estimationStep}>
                  <div className={styles.stepHeader}>
                    <div className={styles.stepIcon}>4️⃣</div>
                    <h4>Step 4: Use Our Free PITI Calculator</h4>
                  </div>
                  <div className={styles.stepContent}>
                    <p>
                      Instead of manual calculations, use our integrated PITI calculator that automatically:
                    </p>
                    <ul>
                      <li>✅ Calculates P&I using amortization formulas</li>
                      <li>✅ Adds estimated taxes based on location data</li>
                      <li>✅ Includes average insurance costs for your area</li>
                      <li>✅ Factors PMI if down payment less than 20%</li>
                      <li>✅ Shows monthly and annual totals</li>
                      <li>✅ Provides escrow cushion estimates</li>
                    </ul>
                    <div className={styles.calculatorCta}>
                      <Link href="/free-loan-calculator" className={styles.calculatorButton}>
                        Launch Free PITI Calculator →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* H3: What Happens When Your Escrow Account is Too High or Low? */}
          <section className={styles.contentSection}>
            <h3 className={styles.subSectionTitle}>What Happens When Your Escrow Account is Too High or Low?</h3>
            <div className={styles.contentCard}>
              <p>
                Escrow accounts require careful balancing. When estimates are off, you'll face either 
                a shortage that increases your payment or a surplus that gets refunded. Understanding 
                these scenarios prevents payment shock.
              </p>
              
              <div className={styles.escrowScenarios}>
                <div className={styles.scenario}>
                  <h4>📉 Scenario 1: Escrow Shortage (Most Common)</h4>
                  <div className={styles.scenarioContent}>
                    <h5>What Happens:</h5>
                    <p>Your actual tax/insurance bills exceed what was collected.</p>
                    
                    <h5>Typical Causes:</h5>
                    <ul>
                      <li>Property tax reassessment increases</li>
                      <li>Insurance premium hikes after claims or disasters</li>
                      <li>Initial estimates were too low</li>
                      <li>Added flood/earthquake insurance requirement</li>
                    </ul>
                    
                    <div className={styles.exampleBox}>
                      <h5>Real Example:</h5>
                      <p><strong>Initial estimate:</strong> $4,500 taxes + $1,800 insurance = $6,300/year</p>
                      <p><strong>Actual bills:</strong> $5,200 taxes + $2,100 insurance = $7,300/year</p>
                      <p><strong>Shortage:</strong> $7,300 - $6,300 = <strong>$1,000 deficit</strong></p>
                      <p><strong>Your choices:</strong> Pay $1,000 lump sum OR increase payment $83/month</p>
                    </div>
                  </div>
                </div>
                
                <div className={styles.scenario}>
                  <h4>📈 Scenario 2: Escrow Surplus</h4>
                  <div className={styles.scenarioContent}>
                    <h5>What Happens:</h5>
                    <p>More money collected than needed for bills.</p>
                    
                    <h5>Typical Causes:</h5>
                    <ul>
                      <li>Property tax appeal successful (reduction)</li>
                      <li>Switched to cheaper insurance</li>
                      <li>PMI removed earlier than expected</li>
                      <li>Initial estimates were too conservative</li>
                    </ul>
                    
                    <div className={styles.exampleBox}>
                      <h5>Real Example:</h5>
                      <p><strong>Initial estimate:</strong> $4,500 taxes + $1,800 insurance = $6,300/year</p>
                      <p><strong>Actual bills:</strong> $4,200 taxes + $1,600 insurance = $5,800/year</p>
                      <p><strong>Surplus:</strong> $6,300 - $5,800 = <strong>$500 excess</strong></p>
                      <p><strong>What happens:</strong> Lender refunds $500 check OR reduces future payments</p>
                    </div>
                  </div>
                </div>
                
                <div className={styles.scenario}>
                  <h4>⚖️ Scenario 3: Escrow Analysis & Cushion</h4>
                  <div className={styles.scenarioContent}>
                    <h5>Annual Escrow Analysis:</h5>
                    <p>Lenders must analyze escrow accounts annually (RESPA requirement).</p>
                    
                    <h5>The "Cushion" Rule:</h5>
                    <ul>
                      <li><strong>Legal maximum:</strong> 2 months of escrow payments</li>
                      <li><strong>Typical cushion:</strong> 1-2 months worth</li>
                      <li><strong>Purpose:</strong> Buffer for unexpected increases</li>
                      <li><strong>Your money:</strong> Still yours, just held by lender</li>
                    </ul>
                    
                    <div className={styles.exampleBox}>
                      <h5>Cushion Example:</h5>
                      <p><strong>Monthly escrow:</strong> $625 for T&I</p>
                      <p><strong>Annual need:</strong> $7,500 ÷ 12 = $625/month</p>
                      <p><strong>Required cushion:</strong> 2 × $625 = $1,250 minimum balance</p>
                      <p><strong>Actual collection:</strong> $625 + ($1,250 ÷ 12) = <strong>$729.17/month</strong></p>
                      <p><strong>Extra $104.17/month</strong> builds the required cushion</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.escrowActionSteps}>
                <h4>🛠️ What to Do When Facing Escrow Issues</h4>
                <div className={styles.actionGrid}>
                  <div className={styles.actionCard}>
                    <h5>For Shortages:</h5>
                    <ul>
                      <li><strong>Review bills:</strong> Check tax/insurance statements for errors</li>
                      <li><strong>Appeal taxes:</strong> If assessment seems too high</li>
                      <li><strong>Shop insurance:</strong> Get competitive quotes annually</li>
                      <li><strong>Choose payment:</strong> Lump sum vs increased payments</li>
                      <li><strong>Budget ahead:</strong> Anticipate 3-5% annual increases</li>
                    </ul>
                  </div>
                  
                  <div className={styles.actionCard}>
                    <h5>For Surpluses:</h5>
                    <ul>
                      <li><strong>Request refund:</strong> If over legal cushion amount</li>
                      <li><strong>Apply to principal:</strong> Use refund to pay down loan</li>
                      <li><strong>Update estimates:</strong> Provide new bills to lender</li>
                      <li><strong>Monitor closely:</strong> Check annual escrow statement</li>
                      <li><strong>Consider removing:</strong> If eligible and disciplined</li>
                    </ul>
                  </div>
                  
                  <div className={styles.actionCard}>
                    <h5>Prevention Tips:</h5>
                    <ul>
                      <li><strong>Get accurate estimates:</strong> Use county tax calculators</li>
                      <li><strong>Factor increases:</strong> Budget for 5% annual T&I growth</li>
                      <li><strong>Review annually:</strong> Check escrow statement each year</li>
                      <li><strong>Maintain cushion:</strong> Don't fight the required buffer</li>
                      <li><strong>Document everything:</strong> Keep tax/insurance records</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PITI Decision Checklist */}
          <section className={styles.checklistSection}>
            <h2 className={styles.sectionTitle}>Your PITI Planning Checklist</h2>
            <div className={styles.checklistCard}>
              <div className={styles.checklistColumn}>
                <h3>✅ Before Buying: PITI Verification Steps</h3>
                <ul className={styles.checklist}>
                  <li>✓ Get official property tax rate from county assessor</li>
                  <li>✓ Obtain 3+ homeowners insurance quotes</li>
                  <li>✓ Calculate PMI if down payment less than 20%</li>
                  <li>✓ Add 5% buffer for annual T&I increases</li>
                  <li>✓ Use PITI calculator for accurate monthly total</li>
                  <li>✓ Ensure PITI less than or equal to 28% of gross monthly income</li>
                  <li>✓ Budget for escrow cushion requirement</li>
                </ul>
              </div>
              
              <div className={styles.checklistColumn}>
                <h3>✅ Annual PITI Maintenance Tasks</h3>
                <ul className={styles.checklist}>
                  <li>✓ Review escrow analysis statement each year</li>
                  <li>✓ Shop insurance rates annually (save 10-20%)</li>
                  <li>✓ Monitor property tax assessments</li>
                  <li>✓ Request PMI removal at 80% LTV</li>
                  <li>✓ Appeal property taxes if too high</li>
                  <li>✓ Update lender with new insurance bills</li>
                  <li>✓ Adjust budget for T&I increases</li>
                </ul>
              </div>
              
              <div className={styles.checklistNote}>
                <h4>💡 Pro Tip: The 25% Rule for Safe Homeownership</h4>
                <p>
                  For maximum financial safety, keep your <strong>total PITI payment less than or equal to 25% of your 
                  take-home pay</strong> (not gross income). This allows room for T&I increases, 
                  home maintenance, and unexpected expenses without straining your budget.
                </p>
              </div>
            </div>
          </section>

          {/* Final CTA with Calculator */}
          <section className={styles.finalCta}>
            <h2>Calculate Your Exact PITI Payment</h2>
            <p>
              Don't guess at your true housing costs. Use our free PITI calculator to get an accurate 
              breakdown of principal, interest, taxes, and insurance. See exactly what you'll pay each 
              month with escrow included.
            </p>
            <Link href="/free-loan-calculator" className={styles.primaryButton}>
              Calculate Full PITI Payment Now
            </Link>
            <p className={styles.ctaSubtext}>
              No sign up required • Includes tax and insurance estimates • 100% private calculations
            </p>
            
            <div className={styles.benefitsGrid}>
              <div className={styles.benefit}>
                <h3>🏠 Complete PITI Breakdown</h3>
                <p>See exact amounts for all four components</p>
              </div>
              <div className={styles.benefit}>
                <h3>📊 Escrow Simulation</h3>
                <p>Includes required cushion and annual analysis</p>
              </div>
              <div className={styles.benefit}>
                <h3>📍 Location-Based Taxes</h3>
                <p>Estimates based on actual county tax rates</p>
              </div>
              <div className={styles.benefit}>
                <h3>🛡️ Insurance & PMI Included</h3>
                <p>Calculates all insurance costs accurately</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}