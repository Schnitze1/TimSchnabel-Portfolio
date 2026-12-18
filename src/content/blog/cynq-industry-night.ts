import { definePost } from './types';

export const post = definePost({
  slug: 'cynq-industry-night',
  title: 'MonSec Homebrew Wednesdays CYNQ Industry Night',
  subtitle: "What I took from MonSec's CYNQ Industry Night",
  description: 'How I am trying to make threat intelligence practice more relevant, with one public report and a question at the top.',
  date: '2026-08-12',
  displayDate: '12 August 2026',
  event: 'MonSec Homebrew Wednesdays CYNQ Industry Night',
  organization: 'MonSec × CYNQ',
  category: 'Cybersecurity',
  image: '/assets/blog/cynq-industry-night.webp',
  imageAlt: 'Editorial illustration of an analyst connecting threat intelligence notes to a decision.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `
Chathura's CYNQ session at MonSec covered cyber threat intelligence collection and analysis. The discussion of real-world security work made that distinction feel practical to me. Collecting material feels productive. Analysis is slower.

Collection gives me something to read, but analysis asks whether it supports the point I am making. That is where I pause. A folder of indicators cannot answer that for me, however tidy it is. I think recency gets too much attention in my own study.

The changing-threat discussion reinforced that for me. The newest report is not automatically relevant to the question I am trying to answer. I need to know which system or decision it affects before I let it take my attention. The folder can wait.

My practice routine is deliberately small. I will choose a public security report and put one question at the top of my note. The first half will separate observations from inference, and the second will test an alternative explanation. I will also record the publication date. I am not sure that comes naturally to me yet.

Thank you to Chathura for covering the collection and analysis behind threat intelligence, and to CYNQ and MonSec for hosting the industry night. The career challenges discussed during the evening also made unfinished analysis feel less like something I need to hide.
  `,
  sources: [],
});
