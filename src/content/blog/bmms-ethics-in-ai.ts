import { definePost } from './types';

export const post = definePost({
  slug: 'bmms-ethics-in-ai',
  title: 'BMMS Ethics in AI with Peter',
  subtitle: 'My notes from Peter’s BMMS workshop on organisational responsibility',
  description: 'A one-page decision note I am drafting after Peter’s BMMS Ethics in AI workshop at BA709.',
  date: '2026-05-19',
  displayDate: '19 May 2026',
  event: 'BMMS Ethics in AI with Peter',
  organization: 'Brains Minds & Machines Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/bmms-ethics-in-ai.webp',
  imageAlt: 'Editorial illustration of an AI system review with organisational responsibilities made visible.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `On 19 May, Peter’s Ethics in AI workshop gave me a useful discomfort: an AI output can look correct while the decision around it is still poorly owned. The session at Swinburne BA709 covered AI systems and the organisational processes around their use. I keep returning to the people who have to live with the final decision, especially when they were never part of building the tool.

My clearest opinion from the workshop is that every AI-assisted workflow needs a named owner. A drafting suggestion inside an internal note carries different stakes from a ranking that affects a person. Context has to change the review. A generic checklist cannot do that work for me.

I am drafting a one-page decision note for a small workflow. It names the owner and describes what information enters the system. It also records when use should stop and how someone can challenge the result. Before using it, I will ask another BMMS member to read the page without my explanation. Anything they miss belongs in the revision.

I will use the NIST AI RMF 1.0 as further reading, while keeping the judgement with the people doing the work. A special thank you to Peter for connecting the discussion to real organisational practice, and to BMMS for making room for both technical and human concerns at BA709.`,
  sources: [
    {
      label: 'NIST Artificial Intelligence Risk Management Framework 1.0',
      href: 'https://doi.org/10.6028/NIST.AI.100-1',
    },
  ],
});
