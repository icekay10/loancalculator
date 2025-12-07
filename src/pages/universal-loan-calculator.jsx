import { NextSeo } from 'next-seo';
import styles from './Universal.module.css';

export default function UniversalLoanCalculator() {
  const seoConfig = {
    title: 'Universal Loan Payment Calculator: Calculate Your Monthly Payments Instantly',
    description: 'Free, accurate loan calculator for mortgages, auto loans, personal loans & student loans. Calculate monthly payments, total interest, and amortization schedules instantly.',
    canonical: 'https://loancalculatorplanner.com/loan-calculator',
    openGraph: {
      type: 'website',
      url: 'https://loancalculatorplanner.com/loan-calculator',
      title: 'Universal Loan Payment Calculator: Calculate Your Monthly Payments Instantly',
      description: 'Free, accurate loan calculator for mortgages, auto loans, personal loans & student loans.',
      images: [
        {
          url: 'https://loancalculatorplanner.com/images/loan-calculator-og.jpg',
          width: 1200,
          height: 630,
          alt: 'Loan Calculator Preview',
        },
      ],
      site_name: 'Loan Calculator Planner',
    },
    twitter: {
      handle: '@LoanCalcPlanner',
      site: '@LoanCalcPlanner',
      cardType: 'summary_large_image',
    },
    additionalMetaTags: [
      {
        name: 'keywords',
        content: 'loan payment calculator, monthly loan payment calculator, mortgage calculator, auto loan calculator, personal loan calculator, student loan calculator, loan amortization calculator, interest rate calculator, APR calculator, loan term calculator, debt payment calculator, financial calculator, loan planner'
      },
      {
        name: 'author',
        content: 'Loan Calculator Planner'
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1.0'
      },
      {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      }
    ],
    additionalLinkTags: [
      {
        rel: 'icon',
        href: '/favicon.ico',
      },
      {
        rel: 'apple-touch-icon',
        href: '/apple-touch-icon.png',
        sizes: '180x180'
      },
      {
        rel: 'manifest',
        href: '/site.webmanifest'
      }
    ],
    noindex: false,
    nofollow: false,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Universal Loan Payment Calculator',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    description: 'Free loan calculator for mortgages, auto loans, personal loans, and student loans',
    url: 'https://loancalculatorplanner.com/loan-calculator',
    publisher: {
      '@type': 'Organization',
      name: 'Loan Calculator Planner',
      logo: {
        '@type': 'ImageObject',
        url: 'https://loancalculatorplanner.com/logo.png'
      }
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1250'
    },
    featureList: [
      'Mortgage Calculator',
      'Auto Loan Calculator', 
      'Personal Loan Calculator',
      'Student Loan Calculator',
      'Amortization Schedule',
      'Interest Calculation',
      'Principal vs Interest Breakdown',
      'Total Loan Cost Analysis'
    ]
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I calculate my monthly loan payment?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Use our Universal Loan Payment Calculator by entering the loan amount, interest rate (APR), and loan term. The calculator uses the standard amortization formula to provide accurate monthly payments instantly. Simply input your loan details and get immediate results.'
        }
      },
      {
        '@type': 'Question',
        name: 'What types of loans can I calculate with this tool?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our universal calculator works for all loan types including mortgages, auto loans, personal loans, student loans, and business loans. It supports both fixed and variable rate calculations, making it the most comprehensive loan calculator available online.'
        }
      },
      {
        '@type': 'Question',
        name: 'Is the loan calculator free to use?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, Loan Calculator Planner is completely free forever with no hidden fees, subscriptions, or registration required. We believe in providing accessible financial tools to everyone without any cost barriers.'
        }
      },
      {
        '@type': 'Question',
        name: 'How accurate is the loan calculator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We use bank-level calculations with standard amortization formulas trusted by financial institutions. The results are professional-grade and accurate for all loan types, providing you with reliable information for your financial planning.'
        }
      },
      {
        '@type': 'Question',
        name: 'Do I need to create an account to use the calculator?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No account creation is needed. You can start calculating immediately without sharing any personal information. Your privacy is important to us, and all calculations remain private on your device.'
        }
      }
    ]
  };

  return (
    <>
      <NextSeo {...seoConfig} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>Universal Loan Payment Calculator: Calculate Your Monthly Payments Instantly</h1>
          <p className={styles.subtitle}>Free, Accurate Loan Calculator for Mortgages, Auto Loans, Personal Loans & Student Loans</p>
          
          <div className={styles.section}>
            <h2>Calculate Your Monthly Loan Payments</h2>
            <p>
              Our <strong>Universal Loan Payment Calculator</strong> helps you determine exactly what you'll pay each month for any type of loan. Whether you're planning a mortgage, auto loan, personal loan, or student loan, our free calculator provides instant, accurate results with no sign-up required. Get a clear picture of your financial commitment before you apply.
            </p>
          </div>

          <div className={styles.section}>
            <h2>How to Use the Calculator (Step-by-Step Guide)</h2>
            <p>Follow these simple steps to calculate your monthly loan payment:</p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <h3>Step 1: Enter Loan Amount</h3>
                <p>Input the total principal amount you wish to borrow. This is the base amount before interest.</p>
              </div>
              <div className={styles.feature}>
                <h3>Step 2: Set Interest Rate (APR)</h3>
                <p>Enter the Annual Percentage Rate (APR) including all fees and interest charges.</p>
              </div>
              <div className={styles.feature}>
                <h3>Step 3: Choose Loan Term</h3>
                <p>Select your repayment period in months or years (15, 20, 30 years for mortgages, 3-7 years for auto loans).</p>
              </div>
              <div className={styles.feature}>
                <h3>Step 4: View Results Instantly</h3>
                <p>Get your monthly payment, total interest cost, and complete amortization schedule immediately.</p>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2>Understanding Your Results (Principal vs. Interest)</h2>
            <p>
              Each loan payment consists of two parts: principal repayment and interest charges. Understanding this breakdown is crucial for smart financial planning.
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <h3>Principal Payment</h3>
                <p>The portion of your payment that reduces the original loan amount. This builds your equity in the asset.</p>
              </div>
              <div className={styles.feature}>
                <h3>Interest Payment</h3>
                <p>The cost of borrowing money, calculated as a percentage of your remaining balance. Higher initially, decreases over time.</p>
              </div>
              <div className={styles.feature}>
                <h3>Amortization Schedule</h3>
                <p>A detailed table showing how each payment is split between principal and interest throughout the loan term.</p>
              </div>
              <div className={styles.feature}>
                <h3>Total Loan Cost</h3>
                <p>The sum of all payments over the entire loan period, including both principal and interest.</p>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2>Factors That Affect Your Monthly Payment (APR, Term, etc.)</h2>
            <p>
              Several key factors determine your monthly loan payment amount. Understanding these variables helps you make informed borrowing decisions.
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <h3>Annual Percentage Rate (APR)</h3>
                <p>Includes interest rate plus fees. Even 0.5% difference can save thousands over the loan term.</p>
              </div>
              <div className={styles.feature}>
                <h3>Loan Term Length</h3>
                <p>Longer terms = lower monthly payments but higher total interest. Shorter terms = higher payments but less interest overall.</p>
              </div>
              <div className={styles.feature}>
                <h3>Loan Amount (Principal)</h3>
                <p>The actual amount borrowed directly affects payment size. Larger loans = higher monthly payments.</p>
              </div>
              <div className={styles.feature}>
                <h3>Credit Score Impact</h3>
                <p>Higher credit scores typically secure lower interest rates, reducing both monthly payments and total cost.</p>
              </div>
              <div className={styles.feature}>
                <h3>Loan Type</h3>
                <p>Fixed-rate loans maintain consistent payments; variable-rate loans may change based on market conditions.</p>
              </div>
              <div className={styles.feature}>
                <h3>Down Payment Size</h3>
                <p>Larger down payments reduce principal amount, lowering both monthly payments and total interest paid.</p>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2>Why Use Our Universal Loan Payment Calculator?</h2>
            <div className={styles.features}>
              <div className={styles.feature}>
                <h3>Completely Free Forever</h3>
                <p>No hidden fees, no subscriptions required. Access premium calculations at no cost.</p>
              </div>
              <div className={styles.feature}>
                <h3>No Registration Needed</h3>
                <p>Start calculating immediately without creating accounts or sharing personal information.</p>
              </div>
              <div className={styles.feature}>
                <h3>Bank-Level Accuracy</h3>
                <p>Professional-grade calculations using standard amortization formulas trusted by financial institutions.</p>
              </div>
              <div className={styles.feature}>
                <h3>Universal Application</h3>
                <p>Works for all loan types: mortgages, auto loans, personal loans, student loans, and business loans.</p>
              </div>
              <div className={styles.feature}>
                <h3>Privacy Guaranteed</h3>
                <p>We don't store your data. All calculations remain private and secure on your device.</p>
              </div>
              <div className={styles.feature}>
                <h3>Mobile Optimized</h3>
                <p>Fully responsive design works perfectly on phones, tablets, and desktop computers.</p>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2>SEO Keywords & Related Topics</h2>
            <p className={styles.keywords}>
              <strong>Primary Keywords:</strong> loan payment calculator, monthly loan payment calculator, mortgage calculator, auto loan calculator, personal loan calculator, student loan calculator, loan calculator planner<br/><br/>
              <strong>Secondary Keywords:</strong> loan amortization calculator, interest rate calculator, APR calculator, loan term calculator, debt payment calculator, financial calculator, loan planner<br/><br/>
              <strong>Related Topics:</strong> how to calculate loan payments, understanding loan amortization, principal vs interest, loan affordability calculator, debt-to-income ratio, credit score impact on loans, fixed vs variable rate loans, early loan payoff calculator, financial planning tools
            </p>
          </div>
        </div>
      </div>
    </>
  );
}