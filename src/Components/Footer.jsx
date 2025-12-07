import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <h3>LoanCalculatorPlanner</h3>
            <p>Free, private loan calculations for everyone.</p>
          </div>
          
          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4>Navigation</h4>
              <Link href="/">Home</Link>
              <Link href="/calculator">Calculator</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/universal-loan-calculator">Universal Loan Calculator</Link>
              <Link href="/calculating-the-true-cost-of-borrowing-beyond-the-monthly-payment">Calculating Cost</Link>
              <Link href="/the-loan-application-toolkit-essential-documents-you-need-to-prepare">Loan Application Toolkit</Link>
              <Link href="/how-to-use-your-amortization-schedule-to-pay-off-your-loan-faster">Amortization Schedule Guide</Link>
              <Link href="/when-to-use-a-home-equity-loan-vs-a-personal-loan-for-renovation">Home Equity vs. Personal Loan</Link>
              <Link href="/the-ultimate-guide-to-student-loan-refinancing-when-to-make-the-move">Student Loan Refinancing Guide</Link>
              <Link href="/30-year-vs-15-year-mortgage-the-true-cost-difference-explained">30-Year vs. 15-Year Mortgage</Link>
              <Link href="/understanding-piti-how-your-mortgage-payment-is-really-calculated">Understanding PITI Calculator</Link>
              
            </div>
            
            <div className={styles.linkGroup}>
              <h4>Features</h4>
              <span>100% Free</span>
              <span>No Sign-up</span>
              <span>Privacy First</span>
              <span>Accurate Results</span>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; 2025 LoanCalculatorPlanner. All rights reserved. Your privacy is our priority.</p>
        </div>
      </div>
    </footer>
  );
}