'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuClick = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false);
    }
  }, [isOpen]);

  return (
    <header className={`${styles.siteHeader} ${scrolled ? styles.siteHeaderScrolled : ''}`}>
      <div className={styles.inner}>
        <button
          className={styles.menuBtn}
          type="button"
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={handleMenuClick}
        >
          Menu
        </button>
        <nav
          id="site-navigation"
          className={`${styles.nav} ${isOpen ? styles.navOpen : ''}`}
          aria-label="Primary"
          onKeyDown={handleKeyDown}
        >
          <ul>
            <li><Link href="/" onClick={() => setIsOpen(false)}>Projects</Link></li>
            <li><Link href="/blog" onClick={() => setIsOpen(false)}>Blog</Link></li>
            <li><a href="/CS%20Student%20Resume.pdf" target="_blank" rel="external noreferrer">Resume</a></li>
            <li><a href="https://github.com/Schnitze1" target="_blank" rel="external noreferrer">GitHub</a></li>
            <li><Link href="/#contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
