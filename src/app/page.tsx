'use client';

import { useState } from 'react';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import VideoBackground from '@/components/VideoBackground';
import Publications from '@/components/Publications';
import BlogSection from '@/components/blog/BlogSection';
import Archive from '@/components/Archive';
import ProjectGrid from '@/components/ProjectGrid';
import gridStyles from '@/components/ProjectGrid.module.css';
import ProjectCard, { Project } from '@/components/ProjectCard';

const rawProjects: Project[] = [
  {
    id: 'zephyrus',
    title: 'Zephyrus',
    titleLink: 'https://github.com/Schnitze1/PLE-Rust-Harness',
    sourceType: 'source available',
    date: 'Oct 2026',
    mediaType: 'image',
    mediaSrc: '/assets/zephyrus/37-populated-draft.png',
    gallerySrc: [
      '/assets/zephyrus/01-new-session-desktop.png',
      '/assets/zephyrus/02-agent-preset-catalog.png',
      '/assets/zephyrus/03-configured-session-inputs.png',
      '/assets/zephyrus/04-second-mind-empty-workspace.png',
      '/assets/zephyrus/05-second-mind-source-anchor.png',
      '/assets/zephyrus/06-second-mind-empty-draft.png',
      '/assets/zephyrus/07-harness-chat-graph-desktop.png',
      '/assets/zephyrus/08-session-artifacts.png',
      '/assets/zephyrus/09-live-protocol.png',
      '/assets/zephyrus/10-runtime-settings.png',
      '/assets/zephyrus/11-harness-chat-narrow.png',
      '/assets/zephyrus/12-new-session-narrow.png',
      '/assets/zephyrus/13-reasoning-active-desktop.png',
      '/assets/zephyrus/14-reasoning-active-narrow.png',
      '/assets/zephyrus/15-timeline-message-preview.png',
      '/assets/zephyrus/16-tool-activity-desktop.png',
      '/assets/zephyrus/17-tool-activity-narrow.png',
      '/assets/zephyrus/18-field-instrument-overview.png',
      '/assets/zephyrus/19-field-instrument-constraints.png',
      '/assets/zephyrus/20-field-instrument-evidence.png',
      '/assets/zephyrus/21-field-instrument-telemetry.png',
      '/assets/zephyrus/22-field-instrument-model-self-test.png',
      '/assets/zephyrus/23-field-instrument-mobile-overview.png',
      '/assets/zephyrus/24-preset-menu.png',
      '/assets/zephyrus/25-model-menu.png',
      '/assets/zephyrus/26-reasoning-depth-menu.png',
      '/assets/zephyrus/27-staged-session-local.png',
      '/assets/zephyrus/28-finish-run-confirmation.png',
      '/assets/zephyrus/29-terminal-run-summary.png',
      '/assets/zephyrus/30-protocol-filtered-paused.png',
      '/assets/zephyrus/31-second-mind-research-brief.png',
      '/assets/zephyrus/32-second-mind-planning-waiting-runtime.png',
      '/assets/zephyrus/33-add-source-dialog.png',
      '/assets/zephyrus/34-populated-source-library.png',
      '/assets/zephyrus/35-vision-notes.png',
      '/assets/zephyrus/36-knowledge-graph-related-sources.png',
      '/assets/zephyrus/37-populated-draft.png',
      '/assets/zephyrus/38-multiple-documents.png',
      '/assets/zephyrus/39-pending-edit-review.png',
      '/assets/zephyrus/40-accepted-edit.png',
      '/assets/zephyrus/41-rejected-edit.png',
      '/assets/zephyrus/42-draft-comments.png',
    ],
    mediaFit: 'contain',
    mediaLink: 'https://github.com/Schnitze1/PLE-Rust-Harness',
    subtitle: 'Zephyrus desktop for autonomous engineering and research workflows',
    description: (
      <>
        A Rust harness and Electron desktop for Physical‑Engineering&apos;s Last Exam, combining planner/worker/preflight/audit execution with inspectable sessions, model and reasoning controls, interactive graphs, artifacts, protocol filters, and a Field Instrument dashboard. Second Mind adds local source libraries, verbatim evidence anchors, vision notes, a knowledge graph, multi‑document drafts, review edits, comments, and reload persistence. The 42‑frame gallery uses genuine offline scripted demonstrations—not live benchmark scores. The current Second Mind runtime connector remains bounded and is not presented as a completed panel deliberation.
      </>
    ),
    technologies: ['Rust', 'Tokio', 'Electron', 'React', 'TypeScript', 'Vite', 'MCP', 'WebSocket', 'Docker'],
    company: 'Google Deepmind',
    companyLogo: '/assets/logos/googledeepmind.svg',
    competitionLink: 'https://ple-bench.com',
    competitionLabel: 'View Competition',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/PLE-Rust-Harness', type: 'primary' }]
  },
  {
    id: 'trajdeleter',
    title: 'Trajdeleter',
    titleLink: 'https://github.com/Schnitze1/COS40005-P37-Capstone-Project',
    sourceType: 'source available',
    date: 'Oct 2026',
    mediaType: 'image',
    mediaSrc: '/assets/trajdeleter/The-Kinova-Gen3-robot-b-and-the-assembly-scenario-.png',
    gallerySrc: ['/assets/trajdeleter/The-Kinova-Gen3-robot-b-and-the-assembly-scenario-.png', '/assets/trajdeleter/hero_all_tasks_complete.png', '/assets/trajdeleter/slide_cabinet.png', '/assets/trajdeleter/kettle.png'],
    mediaLink: 'https://github.com/Schnitze1/COS40005-P37-Capstone-Project',
    subtitle: 'Trajectory unlearning in offline RL',
    description: (
      <>
        Year‑long capstone with Atlassian run on the Swinburne OzSTAR supercomputing cluster, centred on TrajDeleter trajectory unlearning for offline reinforcement learning. Evaluated BEAR, IQL, CQL, and TD3+BC on FrankaKitchen and ManiSkill2 benchmarks, studying BAFFLE backdoor poisoning alongside TrajDeleter&apos;s ability to remove compromised trajectories without full retraining. Showcase site built with Astro and deployed via GitHub Pages; core research code runs on OzSTAR HPC.
      </>
    ),
    technologies: ['Python', 'PyTorch', 'Offline RL', 'TrajDeleter', 'BAFFLE', 'Machine Unlearning', 'OzSTAR HPC', 'Slurm'],
    company: 'Atlassian',
    companyLogo: '/assets/logos/atlassian.svg',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/COS40005-P37-Capstone-Project', type: 'primary' }]
  },
  {
    id: 'awebo',
    title: 'Equinox',
    titleLink: 'https://github.com/Schnitze1/jane-street',
    sourceType: 'source available',
    date: 'Aug 2026',
    mediaType: 'image',
    mediaSrc: '/assets/jane-street/thumbnail.svg',
    gallerySrc: ['/assets/awebo/04_hero_lmt.png', '/assets/awebo/figure2_portfolio_value.png', '/assets/awebo/figure1_trading_strategy.png', '/assets/awebo/gallery-1.png'],
    mediaLink: 'https://github.com/Schnitze1/jane-street',
    subtitle: 'Real‑time market data forecasting',
    description: (
      <>
        Jane Street&apos;s Real‑Time Market Data Forecasting competition: rolling supervised LightGBM baselines blended with PPO‑trained residual policies and an online MLP that adapts as each trading date streams in. Ingests the parquet feature set through PyArrow with robust preprocessing, scored per‑date weighted R². Public‑leaderboard rank: 87th out of 1,242 teams.
      </>
    ),
    technologies: ['Python', 'PyTorch', 'Transformer', 'Feature Engineering', 'Real-Time Inference', 'FastAPI', 'Redis'],
    company: 'Jane Street',
    competitionLink: 'https://www.kaggle.com/competitions/jane-street-real-time-market-data-forecasting/overview',
    companyLogo: '/assets/logos/janestreet.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/jane-street', type: 'primary' }]
  },
  {
    id: 'zebra',
    title: 'Zebra',
    titleLink: 'https://github.com/Schnitze1/biohub-cell-tracking-during-development',
    sourceType: 'source available',
    date: 'Aug 2026',
    mediaType: 'image',
    mediaSrc: '/assets/biohub/public-source-preview.png',
    gallerySrc: ['/assets/biohub/public-source-preview.png', '/assets/biohub/09-competition-eov.png', '/assets/biohub/01-viewer.png', '/assets/biohub/06-real-focal-planes.png'],
    mediaLink: 'https://github.com/Schnitze1/biohub-cell-tracking-during-development',
    subtitle: 'Cell tracking during development',
    description: (
      <>
        Cell‑lineage tracking during development for the BioHub Kaggle competition, built as a Rust service tier with a Svelte frontend. Image processing runs GPU‑accelerated across brightfield and fluorescence time‑lapses, with NATS Jetstream carrying tracking events between services and PostgreSQL storing lineage metadata. The full stack deploys on Kubernetes. Public‑leaderboard rank: 42nd out of 837 teams.
      </>
    ),
    technologies: ['Rust', 'Svelte', 'PostgreSQL', 'NATS Jetstream', 'Kubernetes'],
    company: 'Bio Hub',
    competitionLink: 'https://www.kaggle.com/competitions/biohub-cell-tracking-during-development/overview',
    companyLogo: '/assets/biohub/logo_256.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/biohub-cell-tracking-during-development', type: 'primary' }]
  },
  {
    id: 'aiga',
    title: 'Aiga',
    titleLink: 'https://github.com/Schnitze1/-2026-Humanitarian-Innovation-Hackathon',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/-2026-Humanitarian-Innovation-Hackathon',
    date: 'Jul 2026',
    mediaType: 'image',
    mediaSrc: '/assets/aiga/homepage-demo.png',
    gallerySrc: ['/assets/aiga/homepage-demo.png', '/assets/aiga/accuracy-scoring-demo.png', '/assets/aiga/disclosure-export-demo.png'],
    mediaLink: 'https://2026-humanitarian-innovation-hac-git-adb2c6-schnitze1s-projects.vercel.app',
    subtitle: 'AI reporting with provenance and disclosure',
    description: (
      <>
        AI reporting assistant built for the <a className="link" href="https://hack-eng.sydney.edu.au" target="_blank" rel="external noreferrer">2026 Humanitarian Innovation Hackathon</a>, helping resource‑constrained NGOs draft reports without sacrificing accuracy or trust. Retrieval‑augmented generation restricts the model to ingested source material, and every generated claim is traced back to its exact source chunk and scored 0‑100% for semantic accuracy via cosine‑similarity embeddings. Triple disclosure views for donors, the public, and internal audit render natively with one‑click PDF export, backed by PostgreSQL‑stored NGO guidelines injected into the system prompt.
      </>
    ),
    technologies: ['Python', 'FastAPI', 'RAG', 'Embeddings', 'Hugging Face Transformers', 'React', 'PostgreSQL', 'Docker'],
    company: 'University of Sydney',
    companyLogo: '/assets/logos/usyd.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/-2026-Humanitarian-Innovation-Hackathon', type: 'primary' }]
  },
  {
    id: 'kestrel',
    title: 'Kestrel',
    titleLink: 'https://github.com/Schnitze1/RL_Trading_Strategies',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/RL_Trading_Strategies',
    date: 'Jul 2026',
    mediaType: 'image',
    mediaSrc: '/assets/kestrel/01-new-model.png',
    gallerySrc: ['/assets/kestrel/gallery-1.png', '/assets/kestrel/gallery-2.png', '/assets/kestrel/gallery-4.png'],
    mediaLink: 'https://github.com/Schnitze1/RL_Trading_Strategies',
    subtitle: 'Desktop RL trading research terminal',
    description: (
      <>
        Open‑source desktop GUI for tracking XAU/USD and equities, built on historical data rather than live feeds. A PySide6 terminal covers the full research loop: model creation, PPO training with multi‑seed queues and hyperparameter tuning, and run‑scoped charts where model metrics update in real time. Leakage‑aware execution fills at next‑open with gap‑aware brackets and proportional costs, and append‑only prediction records export with frozen model and normalizer identities.
      </>
    ),
    technologies: ['Python', 'PyTorch', 'PPO', 'PySide6', 'Hyperparameter Tuning', 'Walk-Forward', 'Leakage Audits'],
    company: 'Swinburne University of Technology',
    companyLogo: '/assets/logos/Swinburne.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/RL_Trading_Strategies', type: 'primary' }]
  },
  {
    id: 'lip-sync',
    title: 'Osprey',
    titleLink: 'https://github.com/Schnitze1/COS30082_Facial_Recognition_with_Emotion_and_Liveness',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/COS30082_Facial_Recognition_with_Emotion_and_Liveness',
    date: 'Jun 2026',
    mediaType: 'image',
    mediaSrc: '/auris-poster.png',
    gallerySrc: ['/assets/lip-sync/1___Default__identity_only_.png', '/assets/lip-sync/2___All_modules_on.png', '/assets/lip-sync/3___Training_in_progress.png', '/assets/lip-sync/4___Models_hot-swapped__details_open.png', '/assets/lip-sync/5___Liveness_and_lip-reading_tuning.png'],
    mediaLink: 'https://github.com/Schnitze1/COS30082_Facial_Recognition_with_Emotion_and_Liveness',
    subtitle: 'Lip reading to speech with recognition and anti‑spoofing',
    description: (
      <>
        Desktop app combining lip reading‑to‑speech, facial recognition, emotion detection, and anti‑spoofing. Train models in the background via the dashboard with real‑time progress, hot‑swap architectures (FNN vs MLP) on the fly, and lip‑reading vocal thresholding to prevent inference during idle periods. Every entrance, exit, spoken phrase, spoof attempt, and detected emotion is time‑stamped and logged automatically.
      </>
    ),
    technologies: ['Python', 'TensorFlow', 'Keras', 'RNN', 'CNN-LSTM', 'MobileNetV2', 'Transfer Learning', 'Anti-Spoofing'],
    company: 'Swinburne University of Technology',
    companyLogo: '/assets/logos/Swinburne.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/COS30082_Facial_Recognition_with_Emotion_and_Liveness', type: 'primary' }]
  },
  {
    id: 'taxcut',
    title: 'TaxCut',
    titleLink: 'https://github.com/Schnitze1/Tax_Reconciliation_Program',
    sourceType: 'source available',
    date: 'Jun 2026',
    mediaType: 'image',
    mediaSrc: '/assets/taxcut/10-overview-dashboard.png',
    gallerySrc: [
      '/assets/taxcut/01-sign-in.png',
      '/assets/taxcut/02-password-reset.png',
      '/assets/taxcut/03-password-reset-sent.png',
      '/assets/taxcut/04-create-account.png',
      '/assets/taxcut/05-two-step-setup.png',
      '/assets/taxcut/06-recovery-codes.png',
      '/assets/taxcut/07-mfa-challenge.png',
      '/assets/taxcut/08-engagement-scope.png',
      '/assets/taxcut/09-scope-boundaries.png',
      '/assets/taxcut/10-overview-dashboard.png',
      '/assets/taxcut/11-customise-overview.png',
      '/assets/taxcut/12-new-engagement.png',
      '/assets/taxcut/13-engagement-switcher.png',
      '/assets/taxcut/14-trial-balance-mapping.png',
      '/assets/taxcut/15-import-csv.png',
      '/assets/taxcut/16-visible-columns.png',
      '/assets/taxcut/17-add-account.png',
      '/assets/taxcut/18-map-accounts.png',
      '/assets/taxcut/19-trial-balance-mapped.png',
      '/assets/taxcut/20-adjustments-evidence.png',
      '/assets/taxcut/21-add-adjustment.png',
      '/assets/taxcut/22-assistant-evidence-search.png',
      '/assets/taxcut/23-evidence-document-viewer.png',
      '/assets/taxcut/24-evidence-attached.png',
      '/assets/taxcut/25-adjustment-reviewed.png',
      '/assets/taxcut/26-taxable-income-bridge.png',
      '/assets/taxcut/27-snapshot-comparison.png',
      '/assets/taxcut/28-review-ready.png',
      '/assets/taxcut/29-add-review-note.png',
      '/assets/taxcut/30-approve-reconciliation.png',
      '/assets/taxcut/31-reconciliation-approved.png',
      '/assets/taxcut/32-export-step-up.png',
      '/assets/taxcut/33-export-complete.png',
      '/assets/taxcut/34-audit-trail.png',
      '/assets/taxcut/35-command-palette.png',
      '/assets/taxcut/36-help-shortcuts.png',
      '/assets/taxcut/37-profile-and-session.png',
    ],
    mediaFit: 'contain',
    mediaLink: 'https://github.com/Schnitze1/Tax_Reconciliation_Program',
    subtitle: 'Guided Australian company tax reconciliation workpaper',
    description: (
      <>
        A complete Rust/Dioxus walkthrough for a standalone Australian private company in the 2025–26 income year. The guided demo covers account creation, MFA and recovery codes, engagement scope checks, a customisable dashboard, CSV import and account mapping, evidence‑linked adjustments, a source‑aware assistant, taxable‑income and base‑rate‑entity calculations, snapshot comparison, human approval and CSV export. Synthetic records make the full workflow safe to explore; production integrations and tax treatment remain explicitly bounded.
      </>
    ),
    technologies: ['Rust', 'Axum', 'Dioxus', 'SQLite', 'Rule Engines', 'Python', 'PyTorch', 'scikit-learn', 'Pandas'],
    company: 'PwC',
    companyLogo: '/assets/logos/pwc.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/Tax_Reconciliation_Program', type: 'primary' }]
  },
  {
    id: 'poco',
    title: 'Poco',
    titleLink: 'https://github.com/Schnitze1/Poco',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/Poco',
    date: 'Jun 2026',
    mediaType: 'image',
    mediaSrc: '/poco.png',
    gallerySrc: ['/poco.png', '/assets/poco/gallery-1.webp', '/assets/poco/gallery-2.webp', '/assets/poco/gallery-3.webp'],
    mediaLink: 'https://github.com/Schnitze1/Poco',
    subtitle: 'Reversible PII detection & tokenisation',
    description: (
      <>
        Reversible PII detection and tokenisation for safely sharing documents with LLMs. Detects personal information in text and uploaded PDFs/DOCXs, replaces it with readable tokens such as [Email_1] and [Name_1], and restores originals from session mappings. Users transfer text to and from their chosen AI service themselves; redacted output still needs review. Rust core API on AWS Lambda + API Gateway, TypeScript frontend, Python ML models, DynamoDB session mappings, S3 document storage. CI/CD via GitHub Actions across four environments.
      </>
    ),
    technologies: ['Rust', 'AWS', 'AWS Lambda', 'DynamoDB', 'S3', 'DagsHub', 'Tokenisation', 'TypeScript'],
    company: '',
    companyLogo: ['/assets/logos/deloitte.png', '/assets/logos/servicenow.png'],
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/Poco', type: 'primary' }]
  },
  {
    id: 'voicemail-triage',
    title: 'Lanner',
    titleLink: 'https://github.com/COS40007-2026-Classrooms/applied-project-cl01-g07',
    sourceType: 'open source',
    sourceLink: 'https://github.com/COS40007-2026-Classrooms/applied-project-cl01-g07',
    date: 'May 2026',
    mediaType: 'image',
    mediaSrc: '/assets/voicemail/model-results.png',
    gallerySrc: ['/assets/voicemail-triage/Priority queue.png', '/assets/voicemail-triage/Voicemail detail.png', '/assets/voicemail-triage/Performance report.png', '/assets/voicemail-triage/Training monitor.png'],
    mediaLink: 'https://github.com/COS40007-2026-Classrooms/applied-project-cl01-g07',
    subtitle: 'Whisper + PyTorch voicemail triage for clinics',
    description: (
      <>
        AI‑powered voicemail processing pipeline for clinics. Raw voicemails are transcribed with Whisper, classified by a custom PyTorch model for urgency and intent, then delivered to admin staff as a structured priority queue with one‑click triage actions. An MLOps pipeline on GitHub Actions and DVC automatically preprocesses, retrains, and evaluates the intent classifier whenever new labelled data lands, with metrics published per run.
      </>
    ),
    technologies: ['Python', 'Whisper', 'TensorFlow', 'Keras', 'Deep Learning', 'MLOps', 'DevOps', 'DVC'],
    company: 'Heidi Health',
    companyLogo: '/assets/logos/heidi.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/COS40007-2026-Classrooms/applied-project-cl01-g07', type: 'primary' }]
  },
  {
    id: 'openhome',
    title: 'Merlin',
    titleLink: 'https://github.com/Schnitze1/Agentic-System-Hardening',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/Just_use_a_VPS_bro',
    date: 'Jan 2026',
    mediaType: 'image',
    mediaSrc: '/assets/openhome/gallery-1.png?v=2',
    gallerySrc: ['/assets/openhome/gallery-1.png?v=2', '/assets/openhome/Chat.png', '/assets/openhome/Agents.png', '/assets/openhome/Scheduled jobs.png', '/assets/openhome/Slack.png'],
    mediaLink: 'https://github.com/Schnitze1/Agentic-System-Hardening',
    subtitle: 'Self-hosted LLM serving on hardened Kubernetes',
    company: 'Open Source',
    description: (
      <>
        Self-hosted LLM architecture for Kimi K3.1 serving from its own KV cache, deployed as a hardened OpenClaw agent in production Kubernetes. The Ubuntu 24.04 container runs non‑root with hardened SSH on port 2222 reachable solely over a private Tailscale WireGuard mesh — zero NodePorts, zero ingress, default‑denied at the CNI layer. Resource‑bounded to 1 vCPU, 4 GB RAM, and 20 GB storage with strict secret hygiene, and continuously verified against federal and international security benchmarks using Lynis and OpenSCAP compliance scanners.
      </>
    ),
    technologies: ['Kubernetes', 'Docker', 'vLLM', 'Tailscale', 'WireGuard', 'OpenSCAP', 'Lynis'],
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/Agentic-System-Hardening', type: 'primary' }]
  },
  {
    id: 'hcr',
    title: 'Kite',
    titleLink: 'https://github.com/Schnitze1/Handwritten-Character-Recognition',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/Handwritten-Character-Recognition',
    date: 'Nov 2025',
    mediaType: 'image',
    mediaSrc: '/assets/hcr/Batch.png',
    gallerySrc: ['/assets/hcr/Batch.png', '/assets/hcr/Models.png', '/assets/hcr/Recognise.png', '/assets/hcr/Benchmarks.png'],
    mediaLink: 'https://github.com/Schnitze1/Handwritten-Character-Recognition',
    subtitle: 'Real‑time handwritten character recognition',
    description: (
      <>
        Web‑based handwritten character recognition trained across MNIST and the more complex EMNIST dataset. Users draw a digit on a canvas or upload an image, and pre‑trained CNN, FNN, and Sequential models classify it in real time. Benchmarks the supervised and deep learning models against each other on both datasets to surface where the extended character set degrades accuracy.
      </>
    ),
    technologies: ['Python', 'TensorFlow', 'Keras', 'YOLOv8', 'RNN', 'CNN', 'MLP', 'FNN'],
    company: 'Swinburne University of Technology',
    companyLogo: '/assets/logos/Swinburne.png',
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/Handwritten-Character-Recognition', type: 'primary' }]
  },
  {
    id: 'commit',
    title: 'Comet',
    titleLink: 'https://github.com/Schnitze1/COS30018-vLLM-Cybersecurity-Support-Agent-',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/COS30018-vLLM-Cybersecurity-Support-Agent-',
    date: 'Oct 2025',
    mediaType: 'image',
    mediaSrc: '/assets/commit/thumbnail.svg',
    gallerySrc: ['/assets/commit/thumbnail.svg', '/assets/commit/architecture.svg', '/assets/commit/multiagent-flow.svg'],
    mediaLink: 'https://github.com/Schnitze1/COS30018-vLLM-Cybersecurity-Support-Agent-',
    subtitle: 'Multiagent LLM system on Google Cloud',
    company: 'Open Source',
    description: (
      <>
        LLM‑powered autonomous support agent for cybersecurity, developed and deployed on Google Cloud. Built on a Gemini architecture with vLLM for high‑throughput inference, and scaled out to a multiagent system of interacting LLM‑powered agents across a cloud network VPS. Analyses security incidents, answers from a structured knowledge base, and maintains context across conversations with role management, API endpoints, and full logging and auditing for compliance.
      </>
    ),
    technologies: ['Python', 'vLLM', 'Multiagent', 'Autonomous Agents', 'Gemini', 'Google Cloud', 'TPU'],
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/COS30018-vLLM-Cybersecurity-Support-Agent-', type: 'primary' }]
  },
  {
    id: 'auris',
    title: 'Auris',
    titleLink: 'https://github.com/Schnitze1/COS30049-Computing-Technology-Innovation-Project-2',
    sourceType: 'source available',
    sourceLink: 'https://github.com/Schnitze1/COS30049-Computing-Technology-Innovation-Project-2',
    date: 'Oct 2025',
    mediaType: 'image',
    mediaSrc: '/auris-poster.png',
    gallerySrc: ['/assets/auris/gallery-1.png', '/assets/auris/gallery-2.png', '/assets/auris/gallery-3.png'],
    mediaLink: 'https://github.com/Schnitze1/COS30049-Computing-Technology-Innovation-Project-2',
    subtitle: 'Network anomaly detection that separates normal behaviour from threats',
    company: 'Open Source',
    description: (
      <>
        Network anomaly detection that compares supervised, unsupervised, and deep learning models on network traffic and classifies eight traffic types, including Bruteforce, DoS, Information Gathering, and Mirai. A FastAPI backend serves real‑time inference through an API, and a React frontend lets you explore and visualise the results. A Random Forest reached 96% accuracy on binary malicious‑versus‑benign classification.
      </>
    ),
    technologies: ['Python', 'PyTorch', 'Scikit-learn', 'Anomaly Detection', 'Intrusion Detection', 'FastAPI', 'React', 'D3.js'],
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/Schnitze1/COS30049-Computing-Technology-Innovation-Project-2', type: 'primary' }]
  },
  {
    id: 'pathtrace',
    title: 'PathTrace',
    titleLink: 'https://github.com/102107806-JH/Intro-to-AI-Assignment-2B',
    sourceType: 'open source',
    sourceLink: 'https://github.com/102107806-JH/Intro-to-AI-Assignment-2B',
    date: 'Aug 2025',
    mediaType: 'image',
    mediaSrc: '/assets/pathtrace/thumbnail.svg',
    gallerySrc: ['/assets/pathtrace/thumbnail.svg', '/assets/pathtrace/hourly-volume.svg', '/assets/pathtrace/top-sites.svg'],
    mediaLink: 'https://github.com/102107806-JH/Intro-to-AI-Assignment-2B',
    subtitle: 'Traffic prediction for the City of Boroondara',
    company: 'Open Source',
    description: (
      <>
        Traffic mapping and prediction built with the City of Boroondara using their SCAT site sensor data, aimed at improving roads and planning new public transport routes. LSTM, GRU, and TCN models forecast hourly vehicle volumes per site, feeding a Dash GUI with an interactive map, colour‑coded live site status, and K‑best path finding between origin and destination sites with per‑path ETA estimates and hourly timeline playback.
      </>
    ),
    technologies: ['Python', 'PyTorch', 'Time-Series Forecasting', 'Hyperparameter Tuning', 'Dash', 'Plotly'],
    links: [{ label: 'View Source on GitHub', href: 'https://github.com/102107806-JH/Intro-to-AI-Assignment-2B', type: 'primary' }]
  }
];
const monthIndex: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11
};

function parseDate(date?: string): number {
  if (!date) return 0;
  const [mon, yr] = date.split(' ');
  return (parseInt(yr, 10) || 0) * 12 + (monthIndex[mon] ?? 0);
}

// Newest first: top-left of the grid is the most recent project
const projects = [...rawProjects].sort((a, b) => parseDate(b.date) - parseDate(a.date));

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const email = 'Timothy.Schnabel@hotmail.com';
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback: mailto still works via right-click
    }
  };

  return (
    <div style={{ display: 'contents' }}>
      <Header />
      <main id="top">
        <VideoBackground />

        <div className="shell">
          <Hero />

          <Publications />

          <ProjectGrid>
            {projects.slice(0, projects.length - (projects.length % 3 || 3)).map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ProjectGrid>

          {(projects.length % 3) > 0 && (
            <div className={gridStyles.endRow}>
              {projects.slice(projects.length - (projects.length % 3)).map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}

          <Archive />

          <BlogSection />

          <footer className="footer" id="contact" style={{
            marginTop: 'clamp(2.25rem, 5vw, 3.5rem)',
            paddingTop: '1.25rem',
            borderTop: '1px solid var(--border-2)',
            position: 'relative'
          }}>
            <div className="footer__inner" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--muter)',
              fontSize: '0.95rem'
            }}>
              <a className="link" href="https://linkedin.com/in/tim-schnabel-68b3bb215/" target="_blank" rel="external noreferrer">
                LinkedIn
              </a>
              <span style={{ color: 'rgba(243, 246, 255, 0.35)' }}>&middot;</span>
              <a className="link" href="https://github.com/Schnitze1" target="_blank" rel="external noreferrer">
                GitHub: <span className="link__mono"><strong>@Schnitze1</strong></span>
              </a>
              <span style={{ color: 'rgba(243, 246, 255, 0.35)' }}>&middot;</span>
              <button
                className="link"
                onClick={handleCopyEmail}
                title="Copy email to clipboard"
              >
                Timothy.Schnabel@hotmail.com
              </button>
              {copiedEmail && (
                <div style={{
                  position: 'absolute',
                  bottom: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  marginBottom: '0.75rem',
                  padding: '0.5rem 1rem',
                  background: 'rgba(18, 8, 5, 0.9)',
                  color: '#f4e9e1',
                  borderRadius: '4px',
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-mono)',
                  whiteSpace: 'nowrap',
                  zIndex: 50,
                  border: '1px solid rgba(244, 233, 225, 0.12)'
                }}>
                  Timothy.Schnabel@hotmail.com saved to clipboard
                </div>
              )}
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: '0.75rem',
              color: 'var(--muter)',
              fontSize: '0.95rem'
            }}>
              <a href="#top" className="link" style={{ background: 'none', padding: 0, font: 'inherit', cursor: 'pointer' }}>
                Back to top
              </a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
