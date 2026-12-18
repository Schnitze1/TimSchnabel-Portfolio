import { definePost } from './types';

export const post = definePost({
  slug: 'journal-talks-kpmg',
  title: 'Journal Talks with KPMG',
  subtitle: 'A note after Journal Talks with KPMG',
  description: 'Journal Talks with KPMG got me thinking about the gap between a tidy profile and an honest account of my work.',
  date: '2026-09-16',
  displayDate: '16 September 2026',
  event: 'Journal Talks with KPMG',
  organization: 'KPMG',
  category: 'Career',
  image: '/assets/blog/journal-talks-kpmg.webp',
  imageAlt: 'Editorial illustration of a student revising a professional profile after a KPMG career session.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `
The complimentary headshots were the easiest part of Journal Talks with KPMG to get excited about. My LinkedIn summary was the part that needed work. Crystal Kunnikorn, a Talent Attraction Senior Consultant at KPMG, led the free session on professional profiles and graduate pathways, with questions and networking over food.

I have been guilty of using a stack list as a shortcut. TaxCut gives me a better example: each adjustment stays linked to its supporting material, and AI-assisted drafting goes through review. That is how I want to describe my work. It is plainer, and it says much more about the choices I make.

After the session, I spent time on [KPMG Australia's graduate and student careers page](https://kpmg.com/au/en/careers/graduates.html). The programs are separated by stage of study, which gave me a useful way to narrow my research. I plan to pick one pathway and compare its work with my projects. Where there is a gap, I will write it down rather than polish over it.

The Q&A also changed what I want to prepare for employer events. A specific question about a new team member's work will help me more than asking for a general impression of the firm. Before I choose a new photo, I need to fix the text beside it.

Thank you to Crystal for leading the discussion, and to KPMG for hosting a free evening and making space for students to ask questions.
  `,
  sources: [
    {
      label: 'KPMG Australia graduate and student careers',
      href: 'https://kpmg.com/au/en/careers/graduates.html',
    },
  ],
  relatedProject: {
    label: 'Review TaxCut on GitHub',
    href: 'https://github.com/Schnitze1/Tax_Reconciliation_Program',
  },
});
