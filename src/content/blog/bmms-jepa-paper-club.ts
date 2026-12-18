import { definePost } from './types';

export const post = definePost({
  slug: 'bmms-jepa-paper-club',
  title: 'BMMS Paper Club: Joint Embedding Predictive Architectures',
  subtitle: 'My first BMMS paper club and the sketch I want to use next time',
  description: 'My reflection on reading I-JEPA for our first BMMS paper club and learning to explain embeddings without turning them into a slogan.',
  date: '2026-03-16',
  displayDate: '16 March 2026',
  event: 'BMMS Paper Club: Joint Embedding Predictive Architectures',
  organization: 'Brains Minds & Machines Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/bmms-jepa-paper-club.webp',
  imageAlt: 'Editorial illustration of image regions becoming context and target embeddings for a JEPA discussion.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `The original I-JEPA paper has a distinction I find genuinely useful: a context block predicts representations of target blocks rather than filling in their pixels. That gave our first BMMS paper club something solid to work with. I think getting this small point right matters more than making a big claim about the future of AI.

I-JEPA is non-generative, which makes more sense to me when I picture an image split into context and target regions. The prediction happens in representation space. And one implementation is not the whole JEPA family, so I want to be careful about which details belong to this paper.

That boundary also keeps JEPA separate from the Free Energy Principle and reinforcement learning. JEPA does not arrive with prior preferences or a policy for action. I'm still working through the training details and evaluation design. For a teach-back, I would use the sketch and check whether someone can point to where the prediction lives.

Thank you to everyone who made time for careful reading in our first BMMS paper club. I really appreciated having room to say my explanation still needs work.
  `,
  sources: [
    {
      label: 'Assran et al., Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture',
      href: 'https://arxiv.org/abs/2301.08243',
    },
  ],
});
