'use client';

import styles from './Hero.module.css';

export default function Hero() {
  return (
    <header className={styles.hero} aria-label="Introduction">
      <div className={styles.ruleBlock}>
        <div className={styles.rule} aria-hidden="true" />
        <h1 className={styles.name}>Timothy Schnabel</h1>
        <a className={styles.email} href="mailto:Timothy.Schnabel@hotmail.com">
          Timothy.Schnabel@hotmail.com
        </a>
      </div>

      <div className={styles.bottomRow}>
        <p className={styles.description}>
          Computer science graduate specializing in AI and data science, building ML pipelines,
          algorithmic trading systems and the distributed infrastructure behind them.
        </p>
      </div>
    </header>
  );
}
