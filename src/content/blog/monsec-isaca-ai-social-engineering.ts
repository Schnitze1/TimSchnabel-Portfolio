import { definePost } from './types';

export const post = definePost({
  slug: 'monsec-isaca-ai-social-engineering',
  title: 'MonSec × ISACA Industry Panel',
  subtitle: 'My main thought after the MonSec × ISACA panel on AI social engineering.',
  description: 'I would rather verify an unusual request than rely on my ability to spot a deepfake. A short pause can make the process feel normal.',
  date: '2026-10-12',
  displayDate: '12 October 2026',
  event: 'MonSec × ISACA Industry Panel',
  organization: 'MonSec × ISACA',
  category: 'Cybersecurity',
  image: '/assets/blog/monsec-isaca-ai-social-engineering.webp',
  imageAlt: 'Editorial illustration of a verified contact path beside an uncertain AI-generated message.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `I do not want to rely on spotting a deepfake to keep my accounts safe. At the MonSec × ISACA Industry Panel on 12 October, the discussion covered generative-AI social engineering, deepfakes and impersonation. That felt much more relevant to me than memorising visual clues.

My own preference is to verify the request behind the message. If an unusual request asks for money or account access, I want to check through a contact method I already trust. It is a small delay, and it does not require me to decide whether a face or voice is fake.

The panel also addressed recognising, preventing and responding to these attacks. I liked the idea of making verification feel normal rather than accusatory. A second approval for sensitive project changes protects the real person as well. If something feels wrong, my plan is to pause the transaction and keep the original message. I would then warn the impersonated person through a trusted channel.

For my own accounts, I am going to review the recovery details and write down the verification path for project channels. It is easier to do that on a quiet afternoon than in the middle of an urgent request.

Thank you to [MonSec](https://monsec.io/) and [ISACA](https://www.isaca.org/) for organising the panel, and to the industry panelists for covering both deepfakes and the practical response to them. I came away wanting a calmer process for requests that need trust.`,
  sources: [
    { label: 'MonSec event: Social Engineering with AI and Deepfakes', href: 'https://monsec.io/events/4004573' },
    { label: 'ISACA', href: 'https://www.isaca.org/' },
  ],
});
