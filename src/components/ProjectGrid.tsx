import styles from './ProjectGrid.module.css';

export default function ProjectGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-title">
      <h2 className={styles.heading} id="projects-title">Projects</h2>
      <div className={styles.grid} role="list">
        {children}
      </div>
    </section>
  );
}
