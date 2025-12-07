'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          LoanCalculatorPlanner
        </Link>
        
        {/* Desktop Navigation */}
        <ul className={styles.navLinks}>
          <li>
            <Link 
              href="/" 
              className={pathname === '/' ? styles.active : ''}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              href="/free-loan-calculator" 
              className={pathname === '/free-loan-calculator' ? styles.active : ''}
            >
              Calculator
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className={pathname === '/about' ? styles.active : ''}
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className={pathname === '/contact' ? styles.active : ''}
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className={`${styles.menuButton} ${isMenuOpen ? styles.open : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span className={styles.menuBar}></span>
          <span className={styles.menuBar}></span>
          <span className={styles.menuBar}></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.menuOpen : ''}`}>
        <div className={styles.mobileMenuContent}>
          <ul className={styles.mobileNavLinks}>
            <li>
              <Link 
                href="/" 
                className={`${styles.mobileLink} ${pathname === '/' ? styles.mobileActive : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                href="/free-loan-calculator" 
                className={`${styles.mobileLink} ${pathname === '/free-loan-calculator' ? styles.mobileActive : ''}`}
              >
                Calculator
              </Link>
            </li>
            <li>
              <Link 
                href="/about" 
                className={`${styles.mobileLink} ${pathname === '/about' ? styles.mobileActive : ''}`}
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                href="/contact" 
                className={`${styles.mobileLink} ${pathname === '/contact' ? styles.mobileActive : ''}`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}