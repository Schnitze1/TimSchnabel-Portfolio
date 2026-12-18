import styles from './ProjectGrid.module.css';

export default function ProjectGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-title">
      <div className={styles.grid} role="list">
        {children}
      </div>
    </section>
  );
}
