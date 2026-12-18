import { definePost } from './types';

export const post = definePost({
  slug: 'ibm-z-skills-fest',
  title: 'IBM Z Skills Fest 2026',
  subtitle: 'Seeing the hardware behind the hybrid cloud discussion',
  description: 'A reflection on seeing mainframe hardware and a code terminal in IBM Z Skills Fest 2026, and receiving a certificate of attendance.',
  date: '2026-08-03',
  displayDate: '3–7 August 2026',
  event: 'IBM Z Skills Fest 2026',
  organization: 'IBM',
  category: 'Engineering',
  image: '/assets/blog/ibm-z-skills-fest.webp',
  imageAlt: 'Editorial illustration of enterprise systems connected across a hybrid cloud environment.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `
I received my IBM Z Skills Fest 2026 certificate of attendance, and the virtual sessions gave me practical exposure to mainframe hardware and a code terminal. The instructor's hardware presentation is the detail that stays with me. It gave the hybrid cloud discussion a physical reference point, rather than leaving everything behind an interface.

I went into Skills Fest wanting to understand enterprise-scale systems and where mainframes fit in hybrid cloud. I think seeing the hardware helped because it interrupted my habit of picturing enterprise computing as a collection of remote services. There is equipment to consider, and the terminal offers a different way to picture working with it. I can now visualise a little more of the system.

For applying the learning, I want to keep the next step modest. I will use a fictional hybrid workload and note where a request enters and where data is handled. Then I will write a short explanation of one trade-off. The hardware and terminal examples give me a reference point for that note. I want the explanation to show what I currently understand, while leaving room for the parts I still need to investigate. That distinction matters to me.

Thank you to the IBM team for the virtual sessions and to the instructor for presenting mainframe hardware in a way that gave me a clearer starting point. Receiving the certificate of attendance closes the event on paper. Finishing the systems note is the part I still need to do.
  `,
  sources: [
    {
      label: 'IBM Z Skills Fest 2026 registration',
      href: 'https://ibm.biz/zsf2026',
    },
  ],
});
