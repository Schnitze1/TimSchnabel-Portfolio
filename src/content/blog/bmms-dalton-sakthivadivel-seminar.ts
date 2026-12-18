import { definePost } from './types';

export const post = definePost({
  slug: 'bmms-dalton-sakthivadivel-seminar',
  title: 'BMMS Theory Seminar with Dalton Sakthivadivel',
  subtitle: 'Learning to separate local gradients from stationary action',
  description: 'What I learned about whole trajectories and the observer’s role in Dalton Sakthivadivel’s BMMS lecture.',
  date: '2026-06',
  displayDate: 'Semester 1, 2026',
  event: 'BMMS Theory Seminar with Dalton Sakthivadivel',
  organization: 'Brains Minds & Machines Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/bmms-dalton-sakthivadivel-seminar.webp',
  imageAlt: 'Editorial illustration of persistent flow patterns connected to statistical inference.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `Dalton Sakthivadivel’s lecture began with the difference between every path I can imagine and those a physical system can take. The laws of motion constrain that larger set. Within allowed trajectories, action becomes stationary under small variations. Comparing whole routes made the idea accessible to me, though I still need to work through the derivation.

That is also why a gradient is not the principle of least action. A gradient describes local change, including the direction of fastest increase at a point. Stationary action concerns an entire trajectory and how it compares with nearby alternatives. “Least” can make the idea sound simpler than it is; stationary is the word I want to hold onto. I had not separated those ideas carefully enough before.

The lecture then entered statistical mechanics. In the equilibrium account, driven motion and spreading fluctuations balance into a stationary distribution. Open systems complicate this because energy and entropy can cross the boundary. The next step was a variational description of non-equilibrium steady states, where a process can look as if it minimises variational free energy. I want to understand “looks as if” before treating it as a conclusion.

Anthropic computation shifted the question again. Rather than imagining a particle literally performing gradient descent, the lecture considered how intrinsic computation might be identified in physical state transitions. The prompt involving a stone and its environment, with an observer present, made that concrete for me. I now see the observer as part of the modelling problem. That is my interpretation, and it remains separate from the derivations I still need to learn.

Thank you to Dalton for connecting mechanics to these difficult questions with mathematical care. I am still working through the stationary action derivation and the variational account of steady states. The seminar gave me a clearer reason to do that work slowly.`,
  sources: [],
});
