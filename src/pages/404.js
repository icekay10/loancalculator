'use client';
import Link from 'next/link';
import Head from 'next/head';

const Custom404 = () => {
  return (
    <>
      <Head>
        <title>Page Not Found | Free Loan Calculator</title>
        <meta 
          name="description" 
          content="The page you're looking for doesn't exist. Return to our free loan calculator for instant, accurate loan calculations with no sign-up required." 
        />
        <meta name="robots" content="noindex, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </Head>

      <div className="notFoundPage">
        <main className="notFoundMain">
          <div className="notFoundContainer">
            <div className="container">
              <div className="content">
                
                {/* Title Section */}
                <h1 className="title">404 - Page Not Found</h1>
                
                {/* What Happened Section */}
                <div className="section">
                  <h2>What Might Have Happened?</h2>
                  <p>
                    The page you're looking for seems to have gone missing. Don't worry! 
                    This might be because the page was moved, there's a typo in the URL, 
                    or we're temporarily updating the content.
                  </p>
                </div>

                {/* Features Section */}
                <div className="section">
                  <h2>Why Choose Our Loan Calculator?</h2>
                  <div className="features">
                    <div className="feature">
                      <h3>100% Free</h3>
                      <p>No hidden fees, no subscriptions, completely free forever.</p>
                    </div>
                    <div className="feature">
                      <h3>No Sign-up Required</h3>
                      <p>Start calculating immediately without creating an account.</p>
                    </div>
                    <div className="feature">
                      <h3>Privacy First</h3>
                      <p>We don't store any of your data. Your calculations remain private.</p>
                    </div>
                    <div className="feature">
                      <h3>Accurate Results</h3>
                      <p>Professional-grade calculations for precise loan planning.</p>
                    </div>
                  </div>
                </div>

                {/* How It Works Section */}
                <div className="section">
                  <h2>Get Back to Loan Calculations</h2>
                  <p>
                    While we fix this, why not use our free loan calculator? Simply enter your loan amount, 
                    interest rate, and loan term to get accurate monthly payments, total interest costs, 
                    and overall loan costs instantly.
                  </p>
                  
                  <div className="privacyHighlight">
                    <strong>Your privacy matters: Zero data collection, instant calculations</strong>
                  </div>
                </div>

                {/* CTA Section */}
                <div className="ctaSection">
                  <Link href="/" className="ctaButton">
                    Calculate Loan Payments Now
                  </Link>
                  <p className="ctaSubtext">
                    Free, private, and accurate - plan your finances with confidence
                  </p>
                </div>

              </div>
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        /* CSS Variables matching About page styling */
        :root {
          --primary-bg: #ffffff;
          --text-primary: #374151;
          --text-secondary: #6b7280;
          --accent-color: #2563eb;
          --accent-hover: #1d4ed8;
          --border-color: #e5e7eb;
          --card-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
          --card-shadow-hover: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          --feature-bg: #f8fafc;
        }

        /* Base Styles - Mobile First */
        .notFoundPage {
          background-color: var(--primary-bg);
          color: var(--text-primary);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
        }

        .notFoundMain {
          flex: 1;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 1rem;
          width: 100%;
          margin-top: 1rem;
        }

        .notFoundContainer {
          width: 100%;
          max-width: 48rem;
          margin: 0 auto;
        }

        .container {
          width: 100%;
        }

        .content {
          background: var(--primary-bg);
          border: 1px solid var(--border-color);
          border-radius: 0.75rem;
          box-shadow: var(--card-shadow);
          padding: 2rem;
          width: 100%;
          box-sizing: border-box;
          margin-top: 1rem;
        }

        /* Title Styles */
        .title {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 2rem;
          line-height: 1.2;
          text-align: center;
          word-wrap: break-word;
          overflow-wrap: break-word;
        }

        /* Section Styles */
        .section {
          margin-bottom: 2.5rem;
        }

        .section h2 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .section p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        /* Features Grid */
        .features {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-top: 1.5rem;
        }

        .feature {
          background: var(--feature-bg);
          border: 1px solid var(--border-color);
          border-radius: 0.5rem;
          padding: 1.5rem;
          transition: all 0.2s ease-in-out;
        }

        .feature:hover {
          transform: translateY(-2px);
          box-shadow: var(--card-shadow-hover);
        }

        .feature h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .feature p {
          color: var(--text-secondary);
          line-height: 1.5;
          font-size: 0.875rem;
          margin: 0;
        }

        /* Privacy Highlight */
        .privacyHighlight {
          background-color: var(--feature-bg);
          border-left: 4px solid var(--accent-color);
          padding: 1rem 1.25rem;
          margin: 1.5rem 0;
          border-radius: 0 0.375rem 0.375rem 0;
          color: var(--text-primary);
        }

        /* CTA Section */
        .ctaSection {
          text-align: center;
          margin-top: 2.5rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border-color);
        }

        .ctaButton {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: var(--accent-color);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          transition: all 0.2s ease-in-out;
          border: none;
          cursor: pointer;
          min-height: 3rem;
          min-width: 12rem;
        }

        .ctaButton:hover {
          background-color: var(--accent-hover);
          transform: translateY(-1px);
          box-shadow: var(--card-shadow-hover);
        }

        .ctaButton:active {
          transform: translateY(0);
        }

        .ctaSubtext {
          margin-top: 1rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        /* ===== RESPONSIVE BREAKPOINTS ===== */

        /* Small Phones (320px - 374px) */
        @media (max-width: 374px) {
          .notFoundMain {
            padding: 0.5rem;
            margin-top: 0.5rem;
          }

          .content {
            padding: 1.25rem;
            border-radius: 0.5rem;
            margin-top: 0.5rem;
          }

          .title {
            font-size: 1.375rem;
            margin-bottom: 1.5rem;
            padding-top: 0.25rem;
          }

          .section h2 {
            font-size: 1.125rem;
          }

          .section p {
            font-size: 0.95rem;
          }

          .features {
            gap: 1rem;
          }

          .feature {
            padding: 1.25rem;
          }

          .feature h3 {
            font-size: 1rem;
          }

          .ctaButton {
            width: 100%;
            min-width: auto;
            padding: 0.875rem 1rem;
          }

          .privacyHighlight {
            padding: 0.875rem 1rem;
            margin: 1.25rem 0;
          }

          .ctaSection {
            margin-top: 2rem;
          }
        }

        /* Medium Phones (375px - 424px) */
        @media (min-width: 375px) and (max-width: 424px) {
          .notFoundMain {
            padding: 0.75rem;
            margin-top: 0.75rem;
          }

          .content {
            padding: 1.5rem;
            margin-top: 0.75rem;
          }

          .title {
            font-size: 1.5rem;
            padding-top: 0.5rem;
          }
        }

        /* Large Phones (425px - 767px) */
        @media (min-width: 425px) and (max-width: 767px) {
          .notFoundMain {
            padding: 1rem;
            margin-top: 1rem;
          }

          .content {
            padding: 1.75rem;
            margin-top: 1rem;
          }

          .title {
            font-size: 1.625rem;
            padding-top: 0.5rem;
          }
        }

        /* Tablets (768px - 1023px) */
        @media (min-width: 768px) and (max-width: 1023px) {
          .notFoundMain {
            padding: 1.5rem;
            margin-top: 1.5rem;
            align-items: center;
          }

          .notFoundContainer {
            max-width: 56rem;
          }

          .content {
            padding: 2.5rem;
            margin-top: 0;
          }

          .title {
            font-size: 2rem;
            padding-top: 0;
          }

          .features {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .ctaButton {
            padding: 1rem 2rem;
            font-size: 1.125rem;
            min-height: 3.5rem;
          }
        }

        /* Desktop (1024px - 1439px) */
        @media (min-width: 1024px) and (max-width: 1439px) {
          .notFoundMain {
            padding: 2rem;
            margin-top: 2rem;
            align-items: center;
          }

          .notFoundContainer {
            max-width: 64rem;
          }

          .content {
            padding: 3rem;
            margin-top: 0;
          }

          .title {
            font-size: 2.25rem;
            padding-top: 0;
          }

          .section h2 {
            font-size: 1.375rem;
          }

          .section p {
            font-size: 1.125rem;
          }

          .features {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }

          .feature {
            padding: 1.75rem;
          }

          .feature h3 {
            font-size: 1.25rem;
          }

          .feature p {
            font-size: 1rem;
          }
        }

        /* Large Desktop (1440px and above) */
        @media (min-width: 1440px) {
          .notFoundMain {
            padding: 2.5rem;
            margin-top: 2.5rem;
            align-items: center;
          }

          .notFoundContainer {
            max-width: 72rem;
          }

          .content {
            padding: 3.5rem;
            margin-top: 0;
          }

          .title {
            font-size: 2.5rem;
            padding-top: 0;
          }

          .section h2 {
            font-size: 1.5rem;
          }

          .section p {
            font-size: 1.125rem;
          }

          .features {
            grid-template-columns: repeat(4, 1fr);
            gap: 1.5rem;
          }

          .ctaButton {
            padding: 1.125rem 2.25rem;
            font-size: 1.125rem;
            min-height: 3.75rem;
          }
        }

        /* ===== ACCESSIBILITY & ENHANCEMENTS ===== */

        /* Reduced Motion Support */
        @media (prefers-reduced-motion: reduce) {
          .ctaButton,
          .feature {
            transition: none;
          }
          
          .ctaButton:hover,
          .feature:hover {
            transform: none;
          }
        }

        /* Dark Mode Support */
        @media (prefers-color-scheme: dark) {
          :root {
            --primary-bg: #1f2937;
            --text-primary: #f9fafb;
            --text-secondary: #d1d5db;
            --border-color: #374151;
            --card-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px 0 rgba(0, 0, 0, 0.2);
            --card-shadow-hover: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2);
            --feature-bg: #374151;
          }

          .privacyHighlight {
            background-color: #4a5568;
            border-left-color: var(--accent-color);
          }
        }

        /* High Contrast Support */
        @media (prefers-contrast: high) {
          .ctaButton {
            border: 2px solid currentColor;
          }
          
          .content {
            border-width: 2px;
          }

          .feature {
            border-width: 2px;
          }

          .privacyHighlight {
            border-width: 3px;
          }
        }

        /* Focus States */
        .ctaButton:focus-visible {
          outline: 2px solid var(--accent-color);
          outline-offset: 2px;
        }

        /* Touch Device Optimizations */
        @media (hover: none) and (pointer: coarse) {
          .ctaButton:hover,
          .feature:hover {
            transform: none;
          }
          
          .ctaButton:active {
            transform: scale(0.98);
          }
        }

        /* Landscape Orientation Optimizations */
        @media (max-height: 500px) and (orientation: landscape) {
          .notFoundMain {
            padding: 0.75rem;
            margin-top: 0.75rem;
            align-items: flex-start;
          }
          
          .content {
            padding: 1.25rem;
            margin-top: 0.5rem;
          }
          
          .title {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            padding-top: 0.25rem;
          }
          
          .section {
            margin-bottom: 1.5rem;
          }

          .features {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
        }

        /* Very small height screens */
        @media (max-height: 400px) {
          .notFoundMain {
            align-items: flex-start;
            padding-top: 1rem;
            margin-top: 0.5rem;
          }

          .content {
            padding: 1rem;
            margin-top: 0.5rem;
          }

          .title {
            font-size: 1.375rem;
            margin-bottom: 0.75rem;
            padding-top: 0.25rem;
          }

          .section h2 {
            font-size: 1.125rem;
            margin-bottom: 0.5rem;
          }

          .section p {
            font-size: 0.95rem;
            margin-bottom: 0.5rem;
          }

          .features {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }

          .feature {
            padding: 1rem;
          }
        }

        /* Safe area insets for notched devices */
        @supports(padding: max(0px)) {
          .notFoundMain {
            padding-left: max(1rem, env(safe-area-inset-left));
            padding-right: max(1rem, env(safe-area-inset-right));
            padding-top: max(1rem, env(safe-area-inset-top));
          }
          
          .content {
            padding-left: max(2rem, env(safe-area-inset-left));
            padding-right: max(2rem, env(safe-area-inset-right));
          }
        }
      `}</style>
    </>
  );
};

export default Custom404;