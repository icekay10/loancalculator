'use client';
import { useState } from 'react';
import styles from './ContactPage.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.description}>
          Have questions or feedback about our free loan calculator? We'd love to hear from you. 
          Remember, we don't require any sign-up and your privacy is always protected.
        </p>

        <form 
          action="https://formsubmit.co/your-email@domain.com" 
          method="POST"
          className={styles.form}
        >
          <input type="hidden" name="_subject" value="New contact from loan calculator site" />
          <input type="hidden" name="_captcha" value="false" />
          
          <div className={styles.inputGroup}>
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className={styles.submitButton}>
            Send Message
          </button>
        </form>

        <div className={styles.info}>
          <h2>Why We're Different</h2>
          <p>
            Unlike other financial tools, we respect your privacy. We don't store your contact information 
            or message content beyond what's necessary to respond to your inquiry. Our service remains 
            completely free and accessible to everyone.
          </p>
        </div>
      </div>
    </div>
  );
}