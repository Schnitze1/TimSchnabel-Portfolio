import styles from './Publications.module.css';

const publications = [
  {
    title: 'BEAR-CA: Continuous Anchoring for Policy Stabilization on High-Dimensional Manipulation Benchmarks',
    href: '/assets/publications/BEAR-CA-Continuous-Anchoring-for-Policy-Stabilization-on-High-Dimensional-Manipulation-Benchmarks.pdf',
  },
];

export default function Publications() {
  return (
    <section id="publications" aria-label="Publications">
      <div className={styles.headRow}>
        <h2 className={styles.heading}>Publications</h2>
      </div>
      <div>
        {publications.map(pub => (
          <div className={styles.row} key={pub.title}>
            <a className={styles.title} href={pub.href} target="_blank" rel="external noreferrer">
              {pub.title}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
