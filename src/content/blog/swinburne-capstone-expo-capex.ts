import { definePost } from './types';

export const post = definePost({
  slug: 'swinburne-capstone-expo-capex',
  title: 'Swinburne Capstone Project Expo: CapEx',
  subtitle: 'Won best cybersecurity project with Project TrajDeleter',
  description: 'Project TrajDeleter won best cybersecurity project at the Swinburne Capstone Project Expo CapEx.',
  date: '2026-10-20',
  displayDate: '20 October 2026',
  event: 'Swinburne Capstone Project Expo CapEx',
  organization: 'Swinburne University of Technology',
  category: 'Cybersecurity',
  image: 'https://timschnabel.tech/assets/blog/swinburne-capstone-expo-capex/Best%20Award%20Capex.png',
  imageAlt: 'Project TrajDeleter team receiving the CapEx Best Cybersecurity Project award.',
  imageCaption: 'The Project TrajDeleter team with its CapEx award.',
  body: `Project TrajDeleter was awarded best cybersecurity project at the Swinburne Capstone Project Expo CapEx. The year-long capstone project, run on the Swinburne OzSTAR supercomputing cluster, centred on TrajDeleter trajectory unlearning for offline reinforcement learning.

The project evaluated BEAR, IQL, CQL, and TD3+BC on FrankaKitchen and ManiSkill2 benchmarks, studying BAFFLE backdoor poisoning alongside TrajDeleter's ability to remove compromised trajectories without full retraining. A showcase site built with Astro was deployed via GitHub Pages, with core research code running on OzSTAR HPC.

The award recognized the project's contribution to AI safety and trajectory unlearning research.`,
  sources: [
    { label: 'Swinburne University of Technology', href: 'https://www.swinburne.edu.au/' },
  ],
});
