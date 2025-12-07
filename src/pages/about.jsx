import { NextSeo } from 'next-seo';
import Head from 'next/head';
import Link from 'next/link';
import styles from './About.module.css';

// Core SEO Data for About Page
const SEO_CONFIG = {
  title: 'About Our Free Loan Calculator - 100% Free, No Sign Up Required | Privacy-First Tool',
  description: 'Learn about our mission to provide free financial tools. Our 100% free loan calculator requires no sign up, stores no data, and delivers accurate mortgage, auto, student & personal loan calculations.',
  canonical: 'https://loancalculatorplanner.com/about',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://loancalculatorplanner.com/about',
    siteName: 'Free Loan Calculator',
    title: 'About Our Free Loan Calculator - Privacy-First Financial Tool',
    description: 'Discover our mission to provide free, accurate loan calculations with complete privacy. No sign up required, no data stored.',
    images: [
      {
        url: 'https://loancalculatorplanner.com/about-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'About Our Free Loan Calculator - Privacy First Financial Tool',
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
      content: 'about loan calculator, free financial tools, privacy-first calculator, no sign up required, about mortgage calculator, about auto loan calculator, about student loan calculator, about personal loan calculator, financial planning tools, free loan calculation, loan calculator features, how loan calculator works, loan calculator mission',
    },
  ],
};

// FAQ Data for Structured Data
const ABOUT_FAQ_DATA = [
  {
    questionName: "Is this loan calculator really 100% free forever?",
    acceptedAnswerText: "Yes! Our loan calculator is completely free with no hidden charges, subscription fees, or trial periods. We believe financial tools should be accessible to everyone without any cost barriers. We are committed to keeping it free forever."
  },
  {
    questionName: "How do you ensure user privacy with your loan calculator?",
    acceptedAnswerText: "We take privacy seriously. All calculations happen locally in your browser, and we don't store, track, or share any of your personal or financial information. Your data never leaves your device, ensuring complete privacy and security."
  },
  {
    questionName: "What types of loans can I calculate with your tool?",
    acceptedAnswerText: "Our calculator supports all major loan types including mortgage loans, auto/car loans, student loans, personal loans, business loans, and debt consolidation loans. We provide specialized calculations for each loan type with accurate amortization schedules."
  },
  {
    questionName: "How accurate are your loan calculations?",
    acceptedAnswerText: "Our calculator uses professional-grade amortization formulas that match those used by banks and financial institutions. All calculations are verified for accuracy and provide results within 99.9% precision, making it reliable for serious financial planning."
  },
  {
    questionName: "Can I use this calculator on mobile devices?",
    acceptedAnswerText: "Absolutely! Our loan calculator is fully responsive and works perfectly on all devices including desktop computers, tablets, and mobile phones. The interface is optimized for touch screens and smaller displays."
  },
  {
    questionName: "Do you offer support or have customer service?",
    acceptedAnswerText: "Yes, we provide comprehensive help documentation and are continuously improving our tool based on user feedback. While we don't offer phone support due to being a free service, we regularly update our FAQ and help sections to address common questions."
  }
];

export default function About() {
  return (
    <>
      {/* SEO Optimization */}
      <NextSeo {...SEO_CONFIG} />
      
      {/* Additional Head elements */}
      <Head>
        <link rel="canonical" href="https://loancalculatorplanner.com/about" />
        
        {/* Structured Data - FAQPage */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": ABOUT_FAQ_DATA.map(faq => ({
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
        
        {/* Structured Data - AboutPage */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "name": "About Our Free Loan Calculator",
              "description": "Information about our free loan calculator tool that provides accurate mortgage, auto, student, and personal loan calculations with complete privacy.",
              "url": "https://loancalculatorplanner.com/about",
              "mainContentOfPage": {
                "@type": "WebPageElement",
                "cssSelector": ".container"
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
                  "name": "About",
                  "item": "https://loancalculatorplanner.com/about"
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
              About Our Free Loan Calculator - 100% Free Financial Tool with Complete Privacy
            </h1>
            
            <p className={styles.subtitle}>
              <span className={styles.highlight}>No Sign Up Required</span> • 
              <span className={styles.highlight}> 100% Private Calculations</span> • 
              <span className={styles.highlight}> Bank-Level Accuracy</span>
            </p>
            
            <p className={styles.description}>
              Discover our mission to provide <strong>accessible financial tools</strong> for everyone, 
              completely <strong>free and private</strong>. We're committed to helping you make 
              <strong> informed financial decisions</strong> without compromising your privacy.
            </p>
            
            <div className={styles.ctaContainer}>
              <Link href="/calculator" className={styles.primaryButton}>
                Try Free Calculator Now
              </Link>
              <Link href="/" className={styles.secondaryButton}>
                Return to Home
              </Link>
            </div>
            
            <div className={styles.trustSignals}>
              <div className={styles.trustItem}>✅ 100% Free Forever</div>
              <div className={styles.trustItem}>🔒 No Data Stored</div>
              <div className={styles.trustItem}>📈 Professional Accuracy</div>
            </div>
          </section>

          {/* Mission & Vision Section */}
          <section className={styles.features}>
            <h2 className={styles.sectionTitle}>Our Mission & Vision</h2>
            <p className={styles.sectionSubtitle}>Making financial tools accessible to everyone</p>
            
            <div className={styles.grid}>
              <div className={styles.card}>
                <h3>🌟 Our Mission</h3>
                <p>To provide completely free, accurate loan calculation tools that anyone can use without sharing personal information or paying hidden fees.</p>
              </div>
              
              <div className={styles.card}>
                <h3>🎯 Our Vision</h3>
                <p>To create a world where financial planning tools are accessible to everyone, regardless of their economic situation.</p>
              </div>
              
              <div className={styles.card}>
                <h3>💡 Our Values</h3>
                <p>Privacy first, complete transparency, 100% free access, and professional-grade accuracy in all our calculations.</p>
              </div>
              
              <div className={styles.card}>
                <h3>🤝 Our Commitment</h3>
                <p>We are committed to keeping our tools free forever and continuously improving based on user feedback.</p>
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section className={styles.whySection}>
            <h2 className={styles.sectionTitle}>Why Choose Our Calculator?</h2>
            
            <div className={styles.benefitsGrid}>
              <div className={styles.benefit}>
                <h3>💰 100% Free Forever</h3>
                <p>No hidden fees, no subscriptions, no trial periods. Completely free with unlimited calculations.</p>
              </div>
              
              <div className={styles.benefit}>
                <h3>🔒 No Sign-up Required</h3>
                <p>Start calculating immediately without creating an account. No email collection required.</p>
              </div>
              
              <div className={styles.benefit}>
                <h3>🛡️ Privacy First Design</h3>
                <p>We don't store any of your data. All computations happen locally in your browser.</p>
              </div>
              
              <div className={styles.benefit}>
                <h3>📈 Professional Accuracy</h3>
                <p>Professional-grade calculations using bank-standard amortization formulas with 99.9% accuracy.</p>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className={styles.howItWorks}>
            <h2 className={styles.sectionTitle}>How Our Calculator Works</h2>
            
            <div className={styles.steps}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <h3>Input Parameters</h3>
                <p>Enter loan amount, interest rate, loan term, and any additional parameters</p>
              </div>
              
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <h3>Real-time Computation</h3>
                <p>Our algorithm calculates monthly payments and generates amortization schedules instantly</p>
              </div>
              
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <h3>Detailed Results</h3>
                <p>View comprehensive results including payment breakdown and complete amortization tables</p>
              </div>
            </div>
          </section>

          {/* Supported Loan Types */}
          <section className={styles.features}>
            <h2 className={styles.sectionTitle}>Supported Loan Types</h2>
            <p className={styles.sectionSubtitle}>Versatile calculations for all major loan types</p>
            
            <div className={styles.grid}>
              <div className={styles.card}>
                <h3>🏠 Mortgage Loans</h3>
                <p>Calculate home loan payments, interest costs, and amortization schedules for your dream home.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Mortgage →
                </Link>
              </div>
              
              <div className={styles.card}>
                <h3>🚗 Auto/Car Loans</h3>
                <p>Determine car payments and total loan costs before visiting dealerships. Calculate lease vs buy scenarios.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Auto Loan →
                </Link>
              </div>
              
              <div className={styles.card}>
                <h3>🎓 Student Loans</h3>
                <p>Plan your education financing with accurate student loan payment calculations for federal and private loans.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Student Loan →
                </Link>
              </div>
              
              <div className={styles.card}>
                <h3>💳 Personal Loans</h3>
                <p>Calculate payments for debt consolidation, home improvements, medical expenses, or major purchases.</p>
                <Link href="/free-loan-calculator" className={styles.cardLink}>
                  Calculate Personal Loan →
                </Link>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className={styles.faq}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            
            <div className={styles.faqGrid}>
              {ABOUT_FAQ_DATA.map((faq, index) => (
                <div key={index} className={styles.faqItem}>
                  <h3>{faq.questionName}</h3>
                  <p>{faq.acceptedAnswerText}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section className={styles.finalCta}>
            <h2>Experience Our Free Loan Calculator</h2>
            <p>Start planning your finances with our free, accurate loan calculator - no sign up required.</p>
            
            <div className={styles.ctaButtons}>
              <Link href="/calculator" className={styles.primaryButton}>
                Start Free Calculation Now
              </Link>
              <Link href="/" className={styles.secondaryButton}>
                Return to Home
              </Link>
            </div>
            
            <p className={styles.ctaSubtext}>
              No sign up required • 100% private calculations • Unlimited free use
            </p>
          </section>
        </main>
      </div>
    </>
  );
}