'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.siteHeader} ${scrolled ? styles.siteHeaderScrolled : ''}`}>
      <div className={styles.inner}>
        <button className={styles.menuBtn} type="button" aria-expanded="false" aria-controls="site-navigation">
          Menu
        </button>
        <nav id="site-navigation" className={styles.nav} aria-label="Primary">
          <ul>
            <li><Link href="/">Projects</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><a href="/CS%20Student%20Resume.pdf" target="_blank" rel="external noreferrer">Resume</a></li>
            <li><a href="https://github.com/Schnitze1" target="_blank" rel="external noreferrer">GitHub</a></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
