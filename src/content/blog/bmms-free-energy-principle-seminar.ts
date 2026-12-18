import { definePost } from './types';

export const post = definePost({
  slug: 'bmms-free-energy-principle-seminar',
  title: 'BMMS Theory Seminar: The Free Energy Principle',
  subtitle: 'What I am still learning after the BMMS theory seminar',
  description: 'My reflection on the FEP seminar and the caution I want to keep while learning variational free energy.',
  date: '2026-03-17',
  displayDate: '17 March 2026',
  event: 'BMMS Theory Seminar: The Free Energy Principle',
  organization: 'Brains Minds & Machines Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/bmms-free-energy-principle-seminar.webp',
  imageAlt: 'Editorial illustration of a generative model comparing predicted sensations with observations.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `The FEP seminar started with compositionality and distributed representations, with factorisation included in the same discussion of learning and inference. I liked that choice. It exposed a bad habit in my reading: treating different kinds of flexibility as though they were interchangeable.

Compositionality involves reusable parts, while a distributed representation spreads information across units. Factorisation separates variables or factors in a model. These ideas can work together, but a distributed code need not be compositional. That distinction is worth keeping before the conversation gets to FEP.

Friston's account uses an internal generative model and a variational free-energy bound on surprise. Perception can change predictions, and action can change the sensory inputs an agent receives. Active inference goes beyond the bound itself. Surprise also has a technical meaning here, separate from the everyday feeling of being startled.

Body and Soul took most of the later discussion, while Mind received only a little time. I'm not ready to turn that breadth into a tidy personal theory. I still need to work through a small derivation and see where the bound enters before explaining policy selection with prior preferences. When I teach this back, I want to start with the representation questions and postpone the larger claims.

Thank you to Oscar for the scheduling remark, and to the members who stayed with the difficult material across Body and Soul, including the short Mind section. I appreciated the patience around explanations that needed another pass.
  `,
  sources: [
    {
      label: 'Friston, The free-energy principle: a unified brain theory?',
      href: 'https://www.nature.com/articles/nrn2787',
    },
    {
      label: 'Friston, Daunizeau, and Kiebel, Reinforcement Learning or Active Inference?',
      href: 'https://doi.org/10.1371/journal.pone.0006421',
    },
  ],
});
