import { definePost } from './types';

export const post = definePost({
  slug: 'melbcss-atlassian-august',
  title: 'MelbCSS Halfway Through the Year Meetup hosted by Atlassian',
  subtitle: 'My MelbCSS notes on cascade debugging and AI-assisted component work.',
  description: 'At MelbCSS, I reconsidered the CSS override and how I review component boundaries and AI-assisted styling.',
  date: '2026-08-04',
  displayDate: '4 August 2026',
  event: 'MelbCSS Halfway Through the Year Meetup hosted by Atlassian',
  organization: 'MelbCSS × Atlassian',
  category: 'Community',
  image: '/assets/blog/melbcss-atlassian-august.webp',
  imageAlt: 'Editorial illustration of layered interface components being inspected with a magnifying glass.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `A stronger selector can make a broken screen look fixed in seconds. It can also leave me with a stylesheet I no longer understand. At MelbCSS at Atlassian, that tension connected my notes on Rajan Pusalkar's Layers and Lies and Zach Jensz's CSS in the agentic era. Yash Shrestha's Design Systems...From Chaos to Components brought the same question into component work. I am leaving Phil Nash's surprise session undescribed because I do not have enough detail.

My own rule now is to find the owner before writing another rule. I check inheritance and specificity first, then source order and existing layers. If the problem survives, I shrink the page until the behaviour is easy to see. That takes longer than an override for five minutes, but it costs less when I return to the file later and have to understand what happened.

The component work needs the same restraint. Before extracting one, I want its content limits on paper, with empty states and keyboard focus included. Long labels and narrow screens belong there too. AI gets no exemption. If I use it for a reduced reproduction, I still read each declaration and explain why it wins. A plausible preview still isn't enough for me.

Thank you to MelbCSS and Atlassian for hosting, and to Rajan, Zach, Yash and Phil for the program. I will be revisiting the four linked recordings with one question in mind: how to make the next change easier to understand.`,
  sources: [
    { label: 'MelbCSS August event video 1', href: 'https://youtu.be/QkKJJKw8xkU?si=IAiOrHjvKuYXCdyp' },
    { label: 'MelbCSS August event video 2', href: 'https://youtu.be/eZfMCEgK7_A?si=Te7jE29gXevSc4ft' },
    { label: 'MelbCSS August event video 3', href: 'https://youtu.be/aBcll3n4LH8?si=sBWxExCxUtYLmOCr' },
    { label: 'MelbCSS August event video 4', href: 'https://youtu.be/xmKMpViQpkc?si=7QXYjXgr8pLO6nUV' },
  ],
});
