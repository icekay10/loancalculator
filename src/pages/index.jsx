import Link from 'next/link';
import { NextSeo } from 'next-seo';
import Head from 'next/head';
import styles from './HomePage.module.css';

// Core SEO Data
const SEO_CONFIG = {
  title: 'Free Loan Calculator - Calculate Mortgage, Auto, Student & Personal Loan Payments Instantly | No Sign Up',
  description: '100% free online loan calculator with no sign up required. Calculate mortgage payments, auto loans, student loans, personal loans instantly. Get amortization schedules and payment breakdowns privately. Most accurate loan calculator online.',
  canonical: 'https://loancalculatorplanner.com',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://loancalculatorplanner.com',
    siteName: 'Free Loan Calculator',
    title: 'Free Loan Calculator - Calculate All Loan Types Instantly',
    description: '100% free online loan calculator. Calculate mortgage, auto, student, and personal loans instantly with no sign up required. Most accurate calculator available.',
    images: [
      {
        url: 'https://loancalculatorplanner.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Free Loan Calculator - Instant Loan Calculations',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    handle: '@loancalculator',
    site: '@loancalculator',
    cardType: 'summary_large_image',
  },
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1, maximum-scale=5',
    },
    {
      name: 'theme-color',
      content: '#0056b3',
    },
    {
      name: 'keywords',
      content: 'free loan calculator, loan calculator, mortgage calculator, auto loan calculator, car loan calculator, student loan calculator, personal loan calculator, best loan calculator, online loan calculator, free mortgage calculator, calculate loan payments, loan payment calculator, monthly payment calculator',
    },
  ],
};

// FAQ Data for Structured Data
const FAQ_DATA = [
  {
    questionName: "Is this loan calculator really free?",
    acceptedAnswerText: "Yes! Our loan calculator is 100% free with no hidden charges, subscription fees, or trial periods. We believe financial tools should be accessible to everyone without any cost barriers."
  },
  {
    questionName: "Do I need to create an account or sign up?",
    acceptedAnswerText: "No account required! You can use our calculator immediately without any registration process. We value your time and privacy - just open and calculate."
  },
  {
    questionName: "How accurate are the loan calculations?",
    acceptedAnswerText: "Our calculator uses professional-grade amortization formulas that match those used by banks and financial institutions. All calculations are verified for accuracy and provide results within 99.9% precision."
  },
  {
    questionName: "Is my personal and financial data stored or shared?",
    acceptedAnswerText: "Absolutely not! All calculations happen locally in your browser. We don't store, track, or share any of your personal or financial information. Your privacy is our top priority."
  },
];

export default function Home() {
  return (
    <>
      {/* Use NextSeo OR Head, not both for same tags */}
      <NextSeo {...SEO_CONFIG} />
      
      {/* Additional Head elements that NextSeo might not cover */}
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/manifest.json" />
        
        {/* Structured Data - FAQPage */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": FAQ_DATA.map(faq => ({
                "@type": "Question",
                "name": faq.questionName,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.acceptedAnswerText
                }
              }))
            })
          }}
        />
        
        {/* Structured Data - WebApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Free Loan Calculator",
              "description": "Free online loan calculator for mortgage, auto, student, and personal loans. Calculate payments instantly with no sign up required.",
              "url": "https://loancalculatorplanner.com",
              "applicationCategory": "FinanceApplication",
              "operatingSystem": "Any",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "featureList": [
                "Mortgage Calculator",
                "Auto Loan Calculator",
                "Student Loan Calculator",
                "Personal Loan Calculator",
                "Amortization Schedule",
                "Payment Calculator",
                "100% Free",
                "No Registration Required"
              ],
              "publisher": {
                "@type": "Organization",
                "name": "Loan Calculator Planner",
                "url": "https://loancalculatorplanner.com"
              }
            })
          }}
        />
        
        {/* Structured Data - BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://loancalculatorplanner.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Loan Calculator",
                  "item": "https://loancalculatorplanner.com/free-loan-calculator"
                }
              ]
            })
          }}
        />
      </Head>

      <div className={styles.container}>
        <main className={styles.main}>
          {/* Hero Section */}
          <section className={styles.hero}>
            <h1 className={styles.title}>
              Free Loan Calculator - Calculate Mortgage, Auto, Student & Personal Loan Payments Instantly
            </h1>
            
            <p className={styles.subtitle}>
              <span className={styles.highlight}>No Sign Up Required</span> • 
              <span className={styles.highlight}> 100% Private</span> • 
              <span className={styles.highlight}> Most Accurate Results</span>
            </p>
            
            <p className={styles.description}>
              Calculate <strong>mortgage payments</strong>, <strong>auto loans</strong>, <strong>personal loans</strong>, and <strong>student loans</strong> with our 
              completely free loan calculator. Get instant <strong>amortization schedules</strong> and <strong>payment breakdowns</strong> 
              without sharing any personal information.
            </p>
            
            <div className={styles.ctaContainer}>
              <Link href="/free-loan-calculator" className={styles.primaryButton}>
                Start Calculating Now - 100% Free
              </Link>
              <Link href="/about" className={styles.secondaryButton}>
                Learn More
              </Link>
            </div>
            
            <div className={styles.trustSignals}>
              <div className={styles.trustItem}>✅ No Credit Card Required</div>
              <div className={styles.trustItem}>🔒 Bank-Level Security</div>
              <div className={styles.trustItem}>📈 Updated Daily Rates</div>
            </div>
          </section>

          {/* Calculator Types Grid */}
          <section className={styles.features}>
            <h2 className={styles.sectionTitle}>Loan Calculator Types</h2>
            <p className={styles.sectionSubtitle}>Specialized calculators for every loan type</p>
            
            <div className={styles.grid}>
              <div className={styles.card}>
                <h3>🏠 Mortgage Calculator</h3>
                <p>Calculate home loan payments, interest costs, and amortization schedules for your dream home.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Mortgage →
                </Link>
              </div>
              
              <div className={styles.card}>
                <h3>🚗 Auto Loan Calculator</h3>
                <p>Determine car payments and total loan costs before visiting the dealership.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Auto Loan →
                </Link>
              </div>
              
              <div className={styles.card}>
                <h3>🎓 Student Loan Calculator</h3>
                <p>Plan your education financing with accurate student loan payment calculations.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Student Loan →
                </Link>
              </div>
              
              <div className={styles.card}>
                <h3>💳 Personal Loan Calculator</h3>
                <p>Calculate payments for debt consolidation, home improvements, or major purchases.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Personal Loan →
                </Link>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className={styles.whySection}>
            <h2 className={styles.sectionTitle}>Why Choose Our Loan Calculator?</h2>
            
            <div className={styles.benefitsGrid}>
              <div className={styles.benefit}>
                <h3>🔒 Complete Privacy</h3>
                <p>We don't store any of your data. Your calculations remain private and anonymous.</p>
              </div>
              
              <div className={styles.benefit}>
                <h3>💰 100% Free</h3>
                <p>No hidden fees, no subscriptions. Completely free with unlimited calculations.</p>
              </div>
              
              <div className={styles.benefit}>
                <h3>⚡ Instant Results</h3>
                <p>Get precise loan calculations immediately using professional financial formulas.</p>
              </div>
              
              <div className={styles.benefit}>
                <h3>📱 Mobile Optimized</h3>
                <p>Works perfectly on all devices - desktop, tablet, and mobile phones.</p>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className={styles.howItWorks}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            
            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <h3>Enter Loan Details</h3>
                <p>Input loan amount, interest rate, and term</p>
              </div>
              
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <h3>Calculate Instantly</h3>
                <p>Get results in real-time</p>
              </div>
              
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <h3>View Detailed Results</h3>
                <p>See payment breakdown and schedule</p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className={styles.faq}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            
            <div className={styles.faqGrid}>
              {FAQ_DATA.map((faq, index) => (
                <div key={index} className={styles.faqItem}>
                  <h3>{faq.questionName}</h3>
                  <p>{faq.acceptedAnswerText}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section className={styles.finalCta}>
            <h2>Calculate Your Loan Now</h2>
            <p>Start planning your finances with our free, accurate loan calculator.</p>
            
            <div className={styles.ctaButtons}>
              <Link href="/free-loan-calculator" className={styles.primaryButton}>
                Start Free Calculation
              </Link>
            </div>
            
            <p className={styles.ctaSubtext}>
              No sign up required • Instant results • 100% private
            </p>
          </section>
        </main>
      </div>
    </>
  );
}