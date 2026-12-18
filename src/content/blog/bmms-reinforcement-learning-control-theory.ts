import { definePost } from './types';

export const post = definePost({
  slug: 'bmms-reinforcement-learning-control-theory',
  title: 'BMMS Paper Club: Reinforcement Learning and Control Theory',
  subtitle: 'A paper club about control theory and the assumptions I usually skip',
  description: 'My reflection on comparing RL with control theory and being more precise about probabilistic inference and FEP.',
  date: '2026-03-23',
  displayDate: '23 March 2026',
  event: 'BMMS Paper Club: Reinforcement Learning and Control Theory',
  organization: 'Brains Minds & Machines Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/bmms-reinforcement-learning-control-theory.webp',
  imageAlt: 'Editorial illustration of a feedback loop linking an environment, a policy, and observed outcomes.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `RL can feel suspiciously familiar when I have written agent code. Reward and policy already have a place in my head, and that familiarity can get in the way of theory. This paper club made me slow down and compare that vocabulary with control theory.

One preparation habit helped: I separated quantities learned from experience from assumptions about dynamics and objectives. RL often learns value functions or policies from reward. Control theory makes feedback and stability explicit. They meet in sequential decision problems, but 'model-free RL' and 'model-based control' is far too tidy as a dividing line.

My interest in offline RL made the shortfalls feel practical. A fixed dataset may not cover the actions a learned policy later prefers, so distribution shift remains a concern. Reward design and costly interaction were also on my mind. I did not need to attach these issues to a particular project result for them to matter.

Levine's review gave me a precise connection: maximum-entropy RL can be written as exact probabilistic inference with deterministic dynamics, and as variational inference with stochastic dynamics. I like how specific that is. FEP shifts the formulation again by using prior preferences and inference over policies. I want to work through a small finite-horizon example before attempting a teach-back. If I cannot show where reward goes and which objective is being optimised, I should not claim to have recontextualised anything.

Thank you to the members who made room for implementation talk and uncertainty. I appreciated being able to bring project experience into the discussion without pretending it answered the theory.
  `,
  sources: [
    {
      label: 'Sutton and Barto, Reinforcement Learning: An Introduction, second edition',
      href: 'https://incompleteideas.net/book/the-book-2nd.html',
    },
    {
      label: 'Levine, Reinforcement Learning and Control as Probabilistic Inference: Tutorial and Review',
      href: 'https://arxiv.org/abs/1805.00909',
    },
    {
      label: 'Friston, Daunizeau, and Kiebel, Reinforcement Learning or Active Inference?',
      href: 'https://doi.org/10.1371/journal.pone.0006421',
    },
  ],
});
