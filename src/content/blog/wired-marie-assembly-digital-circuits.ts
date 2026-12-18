import { definePost } from './types';

export const post = definePost({
  slug: 'wired-marie-assembly-digital-circuits',
  title: 'Monash WIRED MARIE, Assembly and Digital Circuits Workshop',
  subtitle: "A slower debugging habit from WIRED's low-level computing workshop",
  description: 'WIRED’s MARIE workshop gave me a practical reason to trace state changes and question what my high-level tools hide.',
  date: '2026-09-08',
  displayDate: '8 September 2026',
  event: 'Monash WIRED MARIE, Assembly and Digital Circuits Workshop',
  organization: 'Monash WIRED',
  category: 'Engineering',
  image: '/assets/blog/wired-marie-assembly-digital-circuits.webp',
  imageAlt: 'Editorial illustration of MARIE assembly instructions connected to digital circuit components.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `
A method name can hide a lot of work. I noticed that again during WIRED's workshop on MARIE, assembly and digital circuits. Most of my coding sits inside model-backed data pipelines, so it is easy for me to treat execution as a detail for later.

MARIE made a program feel more concrete to me: instructions change machine state, one step at a time. I want to remember that when I debug. Instead of reaching for another library, I can find the step where the state stopped matching my expectation. The digital circuits material pushed the same lesson further down. Values have representations and limits, even when my code makes them look weightless.

For students taking FIT1047, Monash's [Computing systems 1: Foundations and operations](https://handbook.monash.edu/current/units/FIT1047), the link is direct. I plan to trace a short program by hand using the [MARIE.js reference](https://marie.js.org). If I get stuck, good. That will show me which part I do not understand yet, which is more useful than nodding through another tutorial.

I also want to write down assumptions about encoding and numeric conversion in my data work. High-level tools still earn their place; I just need to stop letting them hide my uncertainty. Thank you to WIRED and the presenters for making that slower kind of attention feel worth practising.
  `,
  sources: [
    {
      label: 'MARIE.js',
      href: 'https://marie.js.org',
    },
    {
      label: 'FIT1047 in the Monash University Handbook',
      href: 'https://handbook.monash.edu/current/units/FIT1047',
    },
  ],
});
