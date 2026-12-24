'use client';

import { Fragment, useEffect, useState } from 'react';
import styles from './ProjectCard.module.css';

export type Project = {
  id: string;
  title: string;
  titleLink?: string;
  sourceType?: 'open source' | 'closed source' | 'community / ecosystem' | 'source available';
  sourceLink?: string;
  date?: string;
  mediaType: 'video' | 'image' | 'schematic' | 'frame';
  mediaSrc: string;
  mediaLink?: string;
  gallerySrc?: string[];
  mediaFit?: 'cover' | 'contain' | 'fill';
  subtitle: string;
  description: React.ReactNode;
  technologies: string[];
  links: { label: string; href: string; type: 'primary' | 'ghost' }[];
  company?: string;
  companyLogo?: string | string[];
  competitionLink?: string;
  competitionLabel?: string;
};

/* Conventional brand colours per stack item */
const TECH_INFO: Record<string, { color: string; kind: string }> = {
  Python: { color: '#3776AB', kind: 'Language' },
  Rust: { color: '#DEA584', kind: 'Language' },
  TypeScript: { color: '#3178C6', kind: 'Language' },
  JavaScript: { color: '#F1E05A', kind: 'Language' },
  PyTorch: { color: '#EE4C2C', kind: 'Library' },
  LangChain: { color: '#1C3C3C', kind: 'Framework' },
  TensorFlow: { color: '#FF8F00', kind: 'Library' },
  Keras: { color: '#E5484D', kind: 'Library' },
  'Scikit-learn': { color: '#F89939', kind: 'Library' },
  'Scikit-Learn': { color: '#F89939', kind: 'Library' },
  MobileNetV2: { color: '#4A90E2', kind: 'Model' },
  d3rlpy: { color: '#00A0E9', kind: 'Library' },
  LightGBM: { color: '#21B573', kind: 'Library' },
  'Online Learning': { color: '#FCD34D', kind: 'Technique' },
  Polars: { color: '#4D9FE8', kind: 'Library' },
  SciPy: { color: '#8CA6DB', kind: 'Library' },
  Svelte: { color: '#FF3E00', kind: 'Framework' },
  'NATS Jetstream': { color: '#27AA3B', kind: 'Messaging' },
  React: { color: '#61DAFB', kind: 'Library' },
  RAG: { color: '#9B8CF5', kind: 'Technique' },
  PPO: { color: '#FF7043', kind: 'Algorithm' },
  FastAPI: { color: '#05998B', kind: 'Framework' },
  Flask: { color: '#9CA3AF', kind: 'Framework' },
  Dash: { color: '#119DFF', kind: 'Framework' },
  'Tailwind CSS': { color: '#06B6D4', kind: 'Framework' },
  'Node.js': { color: '#339933', kind: 'Runtime' },
  Tokio: { color: '#DE643F', kind: 'Runtime' },
  vLLM: { color: '#F5A623', kind: 'Inference' },
  Plotly: { color: '#636EFA', kind: 'Visualisation' },
  WebSocket: { color: '#0FA7CE', kind: 'Protocol' },
  MCP: { color: '#00A67E', kind: 'Protocol' },
  Reqwest: { color: '#C46A4A', kind: 'Library' },
  Vite: { color: '#646CFF', kind: 'Build Tool' },
  Docker: { color: '#2496ED', kind: 'Tool' },
  Kubernetes: { color: '#326CE5', kind: 'Tool' },
  Tailscale: { color: '#4B70CC', kind: 'Tool' },
  OpenSCAP: { color: '#0066CC', kind: 'Tool' },
  Lynis: { color: '#E5533D', kind: 'Tool' },
  Apptainer: { color: '#20B2AA', kind: 'Tool' },
  Slurm: { color: '#185A9D', kind: 'Infrastructure' },
  'Feature Engineering': { color: '#8B5CF6', kind: 'Technique' },
  'Tokenisation': { color: '#F59E0B', kind: 'Technique' },
  'Rule Engines': { color: '#E11D48', kind: 'Technique' },
  'MLOps': { color: '#0EA5E9', kind: 'Practice' },
  'Multiagent': { color: '#A78BFA', kind: 'Architecture' },
  'Offline RL': { color: '#F97316', kind: 'Technique' },
  'BAFFLE': { color: '#DC2626', kind: 'Attack' },
  'OzSTAR HPC': { color: '#64748B', kind: 'Infrastructure' },
  'Machine Unlearning': { color: '#C084FC', kind: 'Technique' },
  'Real-Time Inference': { color: '#22D3EE', kind: 'Technique' },
  'Computer Vision': { color: '#38BDF8', kind: 'Field' },
  'Anti-Spoofing': { color: '#F472B6', kind: 'Technique' },
  'CNN-LSTM': { color: '#34D399', kind: 'Architecture' },
  'Transfer Learning': { color: '#FBBF24', kind: 'Technique' },
  'Reinforcement Learning': { color: '#FB923C', kind: 'Field' },
  'Walk-Forward': { color: '#94A3B8', kind: 'Technique' },
  'Leakage Audits': { color: '#F43F5E', kind: 'Practice' },
  'CNN': { color: '#60A5FA', kind: 'Architecture' },
  'Anomaly Detection': { color: '#C084FC', kind: 'Technique' },
  'Intrusion Detection': { color: '#EF4444', kind: 'Domain' },
  'Time-Series Forecasting': { color: '#4ADE80', kind: 'Technique' },
  'Model Monitoring': { color: '#38BDF8', kind: 'Practice' },
  'Autonomous Agents': { color: '#A78BFA', kind: 'Architecture' },
  'TPU': { color: '#4285F4', kind: 'Hardware' },
  'Embeddings': { color: '#22D3EE', kind: 'Technique' },
  'Transformer': { color: '#F472B6', kind: 'Architecture' },
  'AWS Lambda': { color: '#FF9900', kind: 'Service' },
  'API Gateway': { color: '#FF9900', kind: 'Service' },
  S3: { color: '#569A31', kind: 'Service' },
  DynamoDB: { color: '#4053D6', kind: 'Database' },
  PostgreSQL: { color: '#336791', kind: 'Database' },
  Redis: { color: '#DC382D', kind: 'Database' },
  'Google Cloud': { color: '#4285F4', kind: 'Platform' },
  Gemini: { color: '#9167F1', kind: 'Model' },
  Whisper: { color: '#10A37F', kind: 'Model' },
  'D4RL': { color: '#4C72B0', kind: 'Dataset' },
  MuJoCo: { color: '#DD6B4D', kind: 'Simulation' },
  'GitHub Actions': { color: '#2088FF', kind: 'CI/CD' },
  Serde: { color: '#CE422B', kind: 'Library' },
  SSE: { color: '#7DD3FC', kind: 'Protocol' },
  YOLOv8: { color: '#8B5CF6', kind: 'Model' },
  DagsHub: { color: '#DB2777', kind: 'Platform' },
  'Hugging Face Transformers': { color: '#FFD21E', kind: 'Library' },
  DevOps: { color: '#2DD4BF', kind: 'Practice' },
  RNN: { color: '#A5B4FC', kind: 'Architecture' },
  AWS: { color: '#FF9900', kind: 'Platform' },
  'Deep Learning': { color: '#E879F9', kind: 'Field' },
  Axum: { color: '#0C87C8', kind: 'Framework' },
  Dioxus: { color: '#69DCFC', kind: 'Framework' },
  GenAI: { color: '#F0ABFC', kind: 'Technique' },
  'Hugging Face': { color: '#FFD21E', kind: 'Platform' },
  WireGuard: { color: '#89B4FA', kind: 'Protocol' },
  MLP: { color: '#818CF8', kind: 'Model' },
  FNN: { color: '#93C5FD', kind: 'Model' },
};

function techInfo(tag: string): { color: string; kind: string } {
  return TECH_INFO[tag] ?? { color: '#A8B0BF', kind: 'Technology' };
}

export default function ProjectCard({ project }: { project: Project }) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const ctx = project.company ?? project.sourceType;
  const ctxLogos = project.companyLogo
    ? (Array.isArray(project.companyLogo) ? project.companyLogo : [project.companyLogo])
    : [];
  const galleryImages = project.gallerySrc?.length ? project.gallerySrc : [project.mediaSrc];
  const currentSrc = galleryImages[galleryIndex];

  useEffect(() => {
    if (galleryImages.length < 2) return;
    const next = new Image();
    next.src = galleryImages[(galleryIndex + 1) % galleryImages.length];
  }, [galleryIndex, project.gallerySrc]);

  const mediaContent = project.mediaType === 'video' ? (
    <video
      className={styles.video}
      src={project.mediaSrc}
      muted
      autoPlay
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      controlsList="nodownload noplaybackrate noremoteplayback"
      aria-label={`${project.title} thumbnail`}
    />
  ) : (
    <img
      key={currentSrc}
      className={`${styles.img} ${styles.galleryImg}`}
      style={{ objectFit: project.mediaFit ?? 'cover' }}
      src={currentSrc}
      alt={`${project.title} screenshot ${galleryIndex + 1} of ${galleryImages.length}`}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <article id={project.id} className={styles.card} aria-labelledby={`${project.id}-title`}>
      <div className={styles.media} aria-label="Project media">
        {project.mediaType !== 'video' ? (
          <a
            className={styles.mediaLink}
            href={project.mediaLink ?? galleryImages[galleryIndex]}
            target="_blank"
            rel="noopener noreferrer"
          >
            {mediaContent}
          </a>
        ) : project.mediaLink ? (
          <a className={styles.mediaLink} href={project.mediaLink} target="_blank" rel="external noreferrer">
            {mediaContent}
          </a>
        ) : (
          mediaContent
        )}

        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.galleryArrow} ${styles.galleryPrev}`}
              onClick={() => setGalleryIndex((galleryIndex - 1 + galleryImages.length) % galleryImages.length)}
              aria-label={`Previous image for ${project.title}`}
            >
              &#8249;
            </button>
            <button
              type="button"
              className={`${styles.galleryArrow} ${styles.galleryNext}`}
              onClick={() => setGalleryIndex((galleryIndex + 1) % galleryImages.length)}
              aria-label={`Next image for ${project.title}`}
            >
              &#8250;
            </button>
            <div className={styles.galleryDots} aria-label={`${project.title} screenshots`}>
              {galleryImages.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className={`${styles.galleryDot} ${index === galleryIndex ? styles.galleryDotActive : ''}`}
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Show image ${index + 1} of ${galleryImages.length} for ${project.title}`}
                  aria-current={index === galleryIndex}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className={styles.head}>
        <h3 className={styles.title} id={`${project.id}-title`}>
          {project.titleLink ? (
            <a className={styles.titleLink} href={project.titleLink} target="_blank" rel="external noreferrer">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        {project.date && <span className={styles.date}>{project.date}</span>}
      </div>

      {ctxLogos.length > 0 && (
        <p className={styles.ctx}>
          {ctxLogos.map((logo, i) => (
            <Fragment key={i}>
              {i > 0 && <span className={styles.ctxX}>&times;</span>}
              <img className={styles.ctxLogo} src={logo} alt="" aria-hidden="true" />
            </Fragment>
          ))}
          {ctx && <span>{ctx}</span>}
        </p>
      )}
      {ctxLogos.length === 0 && ctx && (
        <p className={styles.ctx}>
          <span>{ctx}</span>
        </p>
      )}

      <p className={styles.lead}>{project.subtitle}</p>
      <p className={styles.desc}>{project.description}</p>

      {project.technologies.length > 0 && (
        <div className={styles.tags} aria-label="Technologies used">
          {project.technologies.map(tech => {
            const info = techInfo(tech);
            return (
              <span
                key={tech}
                className={styles.tag}
                style={{
                  color: info.color,
                  background: `${info.color}1A`,
                  borderColor: `${info.color}73`,
                }}
              >
                {tech}
              </span>
            );
          })}
        </div>
      )}

      {(project.links.length > 0 || project.competitionLink) && (
        <div className={styles.foot} aria-label="Project links">
          <div className={styles.footLeft}>
            {project.links.map((link, idx) => (
              <a key={idx} className={styles.footLink} href={link.href} target="_blank" rel="external noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          {project.competitionLink && (
            <a className={`${styles.footLink} ${styles.competitionLink}`} href={project.competitionLink} target="_blank" rel="external noreferrer">
              {project.competitionLabel ?? 'Kaggle Competition'}
            </a>
          )}
        </div>
      )}

    </article>
  );
}
