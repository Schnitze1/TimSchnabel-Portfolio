import styles from './Archive.module.css';

type ArchivedProject = {
  title: string;
  date: string;
  company: string;
  subtitle: string;
  href: string;
  technologies: { name: string; color: string }[];
};

const archived: ArchivedProject[] = [
  {
    title: 'Proto',
    date: 'May 2026',
    company: 'Swinburne University of Technology',
    subtitle: 'BonziBuddy-style malware for a purple-team lab',
    href: 'https://github.com/Schnitze1',
    technologies: [
      { name: 'MITRE ATT&CK', color: '#ed7878' },
      { name: 'C', color: '#78ed9a' },
      { name: 'GDI Screen Capture', color: '#bc78ed' },
    ],
  },
  {
    title: 'Apache Pig',
    date: 'May 2026',
    company: 'Swinburne University of Technology',
    subtitle: 'Big data analytics on Hadoop and HDFS',
    href: 'https://github.com/Schnitze1',
    technologies: [
      { name: 'Apache Pig', color: '#edde78' },
      { name: 'Hadoop', color: '#78d9ed' },
      { name: 'HDFS', color: '#ed78b7' },
    ],
  },
  {
    title: 'Atlas',
    date: 'Apr 2026',
    company: 'Open Source',
    subtitle: 'Custom model enabler for Google Antigravity',
    href: 'https://github.com/Schnitze1',
    technologies: [
      { name: 'TypeScript', color: '#95ed78' },
      { name: 'Electron', color: '#7d78ed' },
      { name: 'Multi-Provider AI Integration', color: '#ed9f78' },
    ],
  },
  {
    title: 'Portfolio Website',
    date: '2026',
    company: 'Personal Project',
    subtitle: 'Next.js portfolio with video previews and interactive project showcases',
    href: 'https://github.com/Schnitze1/TimSchnabel-Portfolio',
    technologies: [
      { name: 'Next.js', color: '#78edc1' },
      { name: 'React', color: '#e378ed' },
      { name: 'TypeScript', color: '#d4ed78' },
    ],
  },
  {
    title: 'DarkClient',
    date: 'Feb 2025',
    company: 'Open Source',
    subtitle: 'Rust Minecraft injection client',
    href: 'https://github.com/TheDarkSword/DarkClient',
    technologies: [
      { name: 'Rust', color: '#78b2ed' },
      { name: 'JNI', color: '#ed7890' },
      { name: 'egui', color: '#78ed82' },
    ],
  },
  {
    title: 'ROS 2 Rover',
    date: 'Aug 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'Rover controller nodes with an agent-first ROS 2 dev environment',
    href: 'https://github.com/p1tl0rd/antigravity-ros2-skills',
    technologies: [
      { name: 'ROS 2', color: '#a478ed' },
      { name: 'Rover Control Nodes', color: '#edc678' },
      { name: 'Agent-First Dev Environment', color: '#78ede8' },
    ],
  },
  {
    title: 'Building a Shakespeare LLM',
    date: 'Jul 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'GPT-architecture language model trained on Shakespeare',
    href: 'https://github.com/Schnitze1/Building-a-Shakespeare-LLM-GPT-Model',
    technologies: [
      { name: 'Python', color: '#ed78cf' },
      { name: 'PyTorch', color: '#aded78' },
      { name: 'GPT Transformer', color: '#788bed' },
    ],
  },
  {
    title: 'AI Pathing Algorithms',
    date: 'Jun 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'Pathfinding algorithm assignment (Intro to AI 2A)',
    href: 'https://github.com/Schnitze1',
    technologies: [
      { name: 'Python', color: '#ed8778' },
      { name: 'A* Search', color: '#78eda9' },
      { name: "Dijkstra's Algorithm", color: '#cb78ed' },
    ],
  },
  {
    title: 'JobSearch',
    date: 'May 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'PHP job-posting web system (COS30020 system development)',
    href: 'https://github.com/Schnitze1/COS30020_Assignment_2_System_development_project',
    technologies: [
      { name: 'PHP', color: '#eced78' },
      { name: 'Job Listings', color: '#78caed' },
      { name: 'Application Processing', color: '#ed78a8' },
    ],
  },
  {
    title: 'BRITRE Vehicle Crime Data Analysis',
    date: 'May 2025',
    company: 'Swinburne University of Technology',
    subtitle: 'D3 visualisation of police drug enforcement statistics',
    href: 'https://github.com/Schnitze1',
    technologies: [
      { name: 'D3.js', color: '#86ed78' },
      { name: 'JavaScript', color: '#8c78ed' },
      { name: 'Interactive Data Visualization', color: '#edae78' },
    ],
  },
  {
    title: 'Artemis',
    date: '2025',
    company: 'Swinburne University of Technology',
    subtitle: '3NF operational DB + Snowflake analytical schema + Power BI ETL',
    href: 'https://github.com/Schnitze1/ArcherDB-Performance-Prediction-Workflow',
    technologies: [
      { name: '3NF Database Design', color: '#78edd0' },
      { name: 'Snowflake', color: '#ed78e7' },
      { name: 'Power BI ETL', color: '#c5ed78' },
    ],
  },
  {
    title: 'Void Ball',
    date: 'Mar 2024',
    company: 'Swinburne University of Technology',
    subtitle: 'Unity webcam ball-tracking project',
    href: 'https://github.com/Schnitze1/Ball_Tracking_Webcam_Project',
    technologies: [
      { name: 'Unity', color: '#78a3ed' },
      { name: 'C#', color: '#ed7882' },
      { name: 'Webcam Ball Tracking', color: '#78ed91' },
    ],
  },
  {
    title: 'Quest',
    date: '2024',
    company: 'Swinburne University of Technology',
    subtitle: 'AWS VPC, ALB, Auto Scaling, and RDS Multi-AZ job-posting system',
    href: 'https://github.com/Schnitze1/Cloud-Computing-Arcitecture-COS20019-Assign-2',
    technologies: [
      { name: 'AWS VPC', color: '#b378ed' },
      { name: 'Application Load Balancer', color: '#edd578' },
      { name: 'Auto Scaling + RDS Multi-AZ', color: '#78e2ed' },
    ],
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
              <span className={styles.subText}>
                <span className={styles.company}>{p.company}</span>
                {p.subtitle}
              </span>
              <span className={styles.technologies} aria-label={`${p.title} technologies`}>
                {p.technologies.map(technology => (
                  <span
                    key={technology.name}
                    className={styles.technology}
                    style={{
                      color: technology.color,
                      background: `${technology.color}1A`,
                      borderColor: `${technology.color}73`,
                    }}
                  >
                    {technology.name}
                  </span>
                ))}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
