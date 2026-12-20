import styles from './Archive.module.css';

const archived = [
  {
    title: 'Proto',
    date: 'May 2026',
    company: 'Swinburne University of Technology',
    subtitle: 'BonziBuddy-style malware for a purple-team lab',
    href: 'https://github.com/Schnitze1',
  },
  {
    title: 'Apache Pig',
    date: 'May 2026',
    company: 'Swinburne University of Technology',
    subtitle: 'Big data analytics on Hadoop and HDFS',
    href: 'https://github.com/Schnitze1',
  },
  {
    title: 'Atlas',
    date: 'Apr 2026',
    company: 'Open Source',
    subtitle: 'Custom model enabler for Google Antigravity',
    href: 'https://github.com/Schnitze1',
  },
  {
    title: 'Portfolio Website',
    date: '2026',
    company: 'Personal Project',
    subtitle: 'Next.js portfolio with video previews and interactive project showcases',
    href: 'https://github.com/Schnitze1/TimSchnabel-Portfolio',
  },
  {
    title: 'DarkClient',
    date: 'Feb 2025',
    company: 'Open Source',
    subtitle: 'Rust Minecraft injection client',
    href: 'https://github.com/TheDarkSword/DarkClient',
  },
  {
    title: 'ROS 2 Rover',
    date: 'Aug 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'Rover controller nodes with an agent-first ROS 2 dev environment',
    href: 'https://github.com/p1tl0rd/antigravity-ros2-skills',
  },
  {
    title: 'Building a Shakespeare LLM',
    date: 'Jul 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'GPT-architecture language model trained on Shakespeare',
    href: 'https://github.com/Schnitze1/Building-a-Shakespeare-LLM-GPT-Model',
  },
  {
    title: 'AI Pathing Algorithms',
    date: 'Jun 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'Pathfinding algorithm assignment (Intro to AI 2A)',
    href: 'https://github.com/Schnitze1',
  },
  {
    title: 'JobSearch',
    date: 'May 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'PHP job-posting web system (COS30020 system development)',
    href: 'https://github.com/Schnitze1/COS30020_Assignment_2_System_development_project',
  },
  {
    title: 'BRITRE Vehicle Crime Data Analysis',
    date: 'May 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'D3 visualisation of police drug enforcement statistics',
    href: 'https://github.com/Schnitze1',
  },
  {
    title: 'Artemis',
    date: '2025',
    company: 'Swinburne University of Technology',
    subtitle: '3NF operational DB + Snowflake analytical schema + Power BI ETL',
    href: 'https://github.com/Schnitze1/ArcherDB-Performance-Prediction-Workflow',
  },
  {
    title: 'Void Ball',
    date: 'Mar 2024',
    company: 'Swinburne University of Technology',
    subtitle: 'Unity webcam ball-tracking project',
    href: 'https://github.com/Schnitze1/Ball_Tracking_Webcam_Project',
  },
  {
    title: 'Quest',
    date: '2024',
    company: 'Swinburne University of Technology',
    subtitle: 'AWS VPC, ALB, Auto Scaling, and RDS Multi-AZ job-posting system',
    href: 'https://github.com/Schnitze1/Cloud-Computing-Arcitecture-COS20019-Assign-2',
  },
];

export default function Archive() {
  return (
    <details className={styles.archive}>
      <summary className={styles.summary}>More projects</summary>
      <ul className={styles.list}>
        {archived.map(p => (
          <li key={p.title} className={styles.row}>
            <a className={styles.title} href={p.href} target="_blank" rel="external noreferrer">
              {p.title}
            </a>
            <span className={styles.date}>{p.date}</span>
            <span className={styles.sub}>
              <span className={styles.company}>{p.company}</span>
              {p.subtitle}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
