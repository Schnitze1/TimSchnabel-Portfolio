import { definePost } from './types';

export const post = definePost({
  slug: 'bmms-promise-theory-seminar',
  title: 'BMMS Theory Seminar: Promise Theory with Professor Mark Burgess',
  subtitle: 'Learning to explain Promise Theory without adding more club admin',
  description: 'My reflection on Professor Mark Burgess’s recorded BMMS seminar and the plain-language explanation I want to test.',
  date: '2026-03-24',
  displayDate: '24 March 2026',
  event: 'BMMS Theory Seminar: Promise Theory with Professor Mark Burgess',
  organization: 'Brains Minds & Machines Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/bmms-promise-theory-seminar.webp',
  imageAlt: 'Editorial illustration of autonomous agents exchanging declared promises within a cooperative network.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `A promise is not a guarantee, and that small sentence gave me plenty to work on during our technical-member seminar. Professor Mark Burgess recorded the talk for BMMS. My job was to turn Promise Theory into something a non-technical member could actually use.

The theory starts with autonomy. It models intent and cooperation among agents that cannot simply be treated as pieces under a central controller. A promise declares intended behaviour, while an imposition attempts to require behaviour. I think the voluntary part is where the theory becomes useful for a club.

My example would be fictional and deliberately small: a member offers to circulate reading notes before a session. Other members decide whether to rely on that offer. Any change needs to be communicated. That may reveal a dependency, or it may be more administration than we need. I do not want to pretend the answer is obvious.

I still want to test a one-page explanation with a technical reader and a non-technical reader. If either of them comes away thinking a promise is a guarantee, I will rewrite it. I also want to keep my questions for Professor Burgess separate from anything the recording addressed rather than answering them on his behalf.

Thank you to [Professor Mark Burgess](https://markburgess.org/) for recording the seminar for BMMS, and to the technical members who took on the explaining work with me.
  `,
  sources: [
    {
      label: 'Melbourne Promise Theory Seminar, recorded for BMMS',
      href: 'https://youtu.be/cUWMLegbGzI',
    },
    {
      label: 'Burgess and Bergstra, Promise Theory: Principles and Applications',
      href: 'https://markburgess.org/promises.html',
    },
    {
      label: 'Mark Burgess, Promise Theory Frequently Asked Questions',
      href: 'https://markburgess.org/promiseFAQ.html',
    },
  ],
});
