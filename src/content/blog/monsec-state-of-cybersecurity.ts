import { definePost } from './types';

export const post = definePost({
  slug: 'monsec-state-of-cybersecurity',
  title: 'MonSec Monday Masterclass: The State of Cybersecurity',
  subtitle: 'A government security lens I brought back to my own project checklist.',
  description: 'Ian Q. Pham’s MonSec masterclass made government security feel concrete. My next project needs a written fallback plan.',
  date: '2026-10-05',
  displayDate: '5 October 2026',
  event: 'MonSec Monday Masterclass: The State of Cybersecurity',
  organization: 'MonSec',
  category: 'Cybersecurity',
  image: '/assets/blog/monsec-state-of-cybersecurity.webp',
  imageAlt: 'Editorial illustration of public service systems connected by risk notes and security evidence.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `Government security made my own project checklist feel a bit too comfortable. Ian Q. Pham from [VMIA](https://www.vmia.vic.gov.au/) spoke about AI and cyber, government security, industry trends and future skills at MonSec’s Monday Masterclass on 5 October. I kept thinking about what happens after something stops working.

VMIA is the Victorian Government’s insurer and risk adviser. That context made continuity feel very real to me. A bug in a student project can wait for the next work session. A public service needs a plan for the person who still needs help while the system is unavailable.

I want to test one failure path in my next substantial project and write down the fallback in plain language. Authentication being enabled is only one line on that checklist. If my fallback is just “refresh and hope”, I have more work to do.

AI needs the same sort of scrutiny from me. Generated code and analysis still need review before I use them. Sensitive material should stay out of unapproved tools. For future skills, I would rather improve how I read a system and write incident notes than collect names of fashionable tools.

Thank you to Ian Q. Pham for speaking with students, and to [MonSec](https://monsec.io/) for organising the masterclass. I have a specific task to take into my next project: explain how it fails before I call it secure.`,
  sources: [
    { label: 'MonSec event: AI, Government & Future State of Cyber', href: 'https://monsec.io/events/3800924' },
    { label: 'Victorian Managed Insurance Authority', href: 'https://www.vmia.vic.gov.au/' },
  ],
});
