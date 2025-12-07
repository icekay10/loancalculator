import styles from './PrivacyPolicyPage.module.css';

export default function Privacy() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Privacy Policy</h1>
        
        <div className={styles.section}>
          <h2>Your Privacy Matters</h2>
          <p>
            At LoanCalc, we are committed to protecting your privacy and ensuring transparency 
            about how we handle your information. Here's our straightforward privacy policy:
          </p>
        </div>

        <div className={styles.section}>
          <h2>What We Don't Collect</h2>
          <ul className={styles.list}>
            <li>We don't require any personal information to use our calculator</li>
            <li>We don't store your loan calculations or input data</li>
            <li>We don't use cookies to track your activity</li>
            <li>We don't share any data with third parties</li>
            <li>We don't require account creation or sign-up</li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2>Contact Form Data</h2>
          <p>
            If you choose to contact us through our contact form, your message is sent directly 
            to our email via FormSubmit.co. We only use this information to respond to your 
            inquiry and don't store it on our servers.
          </p>
        </div>

        <div className={styles.section}>
          <h2>100% Anonymous Usage</h2>
          <p>
            Our loan calculator works entirely in your browser. All calculations happen locally 
            on your device, and no data is transmitted to our servers. You can use our service 
            with complete confidence that your financial information remains private.
          </p>
        </div>

        <div className={styles.section}>
          <h2>Changes to This Policy</h2>
          <p>
            Should we ever need to change this privacy policy, we will update this page 
            transparently. Our commitment to your privacy will always remain our top priority.
          </p>
        </div>
      </div>
    </div>
  );
}