import { definePost } from './types';

export const post = definePost({
  slug: 'swinburne-linux-workshop',
  title: 'Swinburne Programming Club: Introduction to Linux Workshop',
  subtitle: 'Preparing a Linux Mint VM before learning the desktop together',
  description: 'My reflection on why the preparation and structure of the Swinburne Programming Club Linux workshop matter for a CS student.',
  date: '2026-10-09',
  displayDate: '9 October 2026',
  event: 'Swinburne Programming Club: Introduction to Linux Workshop',
  organization: 'Swinburne Programming Club',
  category: 'Engineering',
  image: '/assets/blog/swinburne-linux-workshop.webp',
  imageAlt: 'Editorial illustration of a Linux Mint desktop and virtual machine preparation notes for a programming club workshop.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `Waruta's Introduction to Linux Workshop for the Swinburne Programming Club runs from 4:30 to 7:30 PM on 9 October 2026 in ATC101 at Hawthorn. I like the sequence: Linux Mint desktop basics and operating system history, then competing operating systems and distributions. File handling, software installation, updates and bundled Mint features give the three-hour session a practical side.

The preparation matters before entering ATC101. A virtual machine and a Linux Mint installation are required in advance, with an online help desk on the Swinux Discord on 8 October. I see that as useful teaching design. Setup questions have somewhere to go, and the in-person session can spend less time waiting for downloads.

I am putting the help desk beside the installation on my preparation list. In-person attendance is recommended, which makes sense for a desktop workshop where a small interface question can interrupt independent work. For a CS student, preparing an environment is part of the technical work, separate from the concepts being taught.

A VM gives me a separate environment for learning, while the history and competing operating systems should make Mint's choices easier to question. I want to compare its file handling with my current desktop habits, then examine software updates and bundled features the same way. Fluency is too much to expect from one workshop. Noticing the assumptions behind those habits is a more realistic aim.

Homework afterwards gives that comparison somewhere to go. I will use the materials at https://swinux.org/ for preparation and follow-up work. Thank you to Waruta for hosting and to the Swinburne Programming Club for including the Discord help session and homework around the in-person workshop. My first task is the VM and Mint installation before the 8 October help desk.`,
  sources: [
    {
      label: 'Swinux workshop materials and preparation information',
      href: 'https://swinux.org/',
    },
  ],
});
