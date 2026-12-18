import { definePost } from './types';

export const post = definePost({
  slug: 'how-to-grind-leetcode',
  title: 'Monash Association of Coding How to Grind LeetCode',
  subtitle: 'A practice method built around reasoning and mock interviews.',
  description: 'After Monash Association of Coding’s session, I am changing how I review algorithm problems and explain my reasoning in mock interviews.',
  date: '2026-08-03',
  displayDate: '3 August 2026',
  event: 'Monash Association of Coding How to Grind LeetCode',
  organization: 'Monash Association of Coding',
  category: 'Engineering',
  image: '/assets/blog/how-to-grind-leetcode.webp',
  imageAlt: 'Editorial illustration of a candidate mapping algorithm patterns onto an interview preparation notebook.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `An empty input can undo a memorised solution faster than any hard problem. That is why Monash Association of Coding's How to Grind LeetCode session stayed with me. Incoming engineers at Google and Atlassian spoke about approaching problems instead of memorising them. Their wider method included pattern recognition and intuition.

My practice now begins on paper. I restate the required output and mark the constraints before trying a small example. Then I write the plain baseline, even if I can already see a faster option. The baseline earns its keep. If a data structure earns a place, I name the operation it improves and its cost. Without that reasoning, pattern recognition can turn into guesswork with better vocabulary.

My review note has two parts: the cue that helped and a variation that would break the approach. A familiar answer can feel finished long before it is useful.

The technical and mock interview discussion filled in the other half. I need to say what I am assuming and explain when that assumption changes. Empty inputs and repeated values belong in the spoken test run too. For my next practice block, I will keep each attempt with its review, then hide the code and reconstruct the reasoning in a mock interview.

Thank you to Monash Association of Coding for organising the session, and to the incoming engineers at Google and Atlassian for laying out their approach so plainly. I am keeping the practice queue, but the badge is no longer the point.`,
});
