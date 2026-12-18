import { definePost } from './types';

export const post = definePost({
  slug: 'melbcss-atlassian-december',
  title: 'MelbCSS End of Year Event hosted by Atlassian',
  subtitle: 'My favourite part of MelbCSS was the range of work people shared.',
  description: 'Amal’s theme generator and Dylan’s T# project gave me two small things to try after MelbCSS’s December meetup at Atlassian.',
  date: '2026-12-01',
  displayDate: '1 December 2026',
  event: 'MelbCSS End of Year Event hosted by Atlassian',
  organization: 'MelbCSS × Atlassian',
  category: 'Community',
  image: '/assets/blog/melbcss-atlassian-december.webp',
  imageAlt: 'Editorial illustration of CSS theme tokens beside a language parse tree at a community meetup.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `Amal’s theme generator was the first thing that caught my attention at MelbCSS’s December meetup at [Atlassian](https://www.atlassian.com/). I liked the idea immediately, but my main thought was about everything that happens after the colours are generated. A theme can look lovely on a sample card and still be awkward to read or use.

I want to try a small test page with long paragraphs and keyboard states. Those are usually where my tidy styling decisions start to look less clever. It feels more useful than making another set of colour swatches, and it is small enough that I will actually finish it.

Dylan’s talk on T# was a complete change of pace. His mixed-paradigm language uses ANTLR and C++, which is well outside my usual front-end work. I enjoyed that part too. There was no pressure to turn it into a CSS analogy. I have added [ANTLR](https://www.antlr.org/) to my list for a tiny grammar experiment because I want to see how a parse tree behaves when I write the rules.

Asbed’s year recap and the fun that followed gave the night a relaxed ending. I liked seeing such different projects in one program. My CSS knowledge did not suddenly include compiler design, and that is probably for the best.

Thank you to Amal and Dylan for sharing their work, and to Asbed for closing the year in good spirits. Thank you as well to MelbCSS and Atlassian for bringing everyone together for the December meetup.`,
  sources: [
    { label: 'Atlassian', href: 'https://www.atlassian.com/' },
    { label: 'ANTLR', href: 'https://www.antlr.org/' },
  ],
});
