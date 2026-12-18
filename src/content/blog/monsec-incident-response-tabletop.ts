import { definePost } from './types';

export const post = definePost({
  slug: 'monsec-incident-response-tabletop',
  title: "MonSec Homebrew Wednesdays 'Incident Response in Action'",
  subtitle: "What MonSec's tabletop changed about how I think about response work",
  description: 'MonSec’s Incident Response in Action session made incident notes feel as important as the decisions they support.',
  date: '2026-09-02',
  displayDate: '2 September 2026',
  event: "MonSec Homebrew Wednesdays 'Incident Response in Action'",
  organization: 'MonSec',
  category: 'Cybersecurity',
  image: '/assets/blog/monsec-incident-response-tabletop.webp',
  imageAlt: 'Editorial illustration of an incident timeline with evidence notes and coordinated response decisions.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `
The big decision gets the attention in incident response. MonSec's Incident Response in Action tabletop made me care more about the notes leading up to it. Jacob Bortnowski, Senior Security Engineer at Canva, hosted the Homebrew Wednesdays session, where new information arrived as the simulated incident developed.

A calm response has to allow for correction. An early theory can sound sensible and still be wrong. I think clear notes make that correction easier because observation and inference stay separate. There is less temptation to defend the first story just because it was the first one.

That matters across SOC, incident response, threat intelligence and forensics. Someone may spot a signal while another person adds context or checks the account. A good handover lets them continue without blindly trusting the summary or starting again. It is unglamorous work, and I suspect it gets skipped when people feel rushed.

Comet had already got me thinking about logs and structured knowledge as software features. The tabletop put the human side back in view. A tool can surface an alert, but people still have to decide what it means and who needs an update. Next time, I want each note to record the source and my confidence. The next check needs a named owner too.

Thank you to [Jacob Bortnowski](https://au.linkedin.com/in/jacob-bortnowski) for hosting the exercise, and to MonSec for giving students the chance to practise coordination as information changed. I am still thinking about how much discipline sits inside a short, trustworthy note.
  `,
  sources: [
    {
      label: 'Incident Response in Action on the MonSec events page',
      href: 'https://monsec.io/events/2899500',
    },
    {
      label: 'Incident Response in Action on Eventbrite',
      href: 'https://www.eventbrite.com.au/e/w6-monsec-homebrew-wednesdays-incident-response-in-action-tickets-1999194999059',
    },
    {
      label: 'Jacob Bortnowski on LinkedIn',
      href: 'https://au.linkedin.com/in/jacob-bortnowski',
    },
  ],
  relatedProject: {
    label: 'Review Comet on GitHub',
    href: 'https://github.com/Schnitze1/COS30018-vLLM-Cybersecurity-Support-Agent-',
  },
});
