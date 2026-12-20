export type OrganizationLogo = {
  src: string;
  name: string;
  href: string;
  linkLabel?: string;
};

export function hasOrganizationLogo(organization: string): boolean {
  return (organizationLogos[organization]?.length ?? 0) > 0;
}

export function shouldShowOrganizationLabel(organization: string): boolean {
  return !hasOrganizationLogo(organization);
}

export function getOrganizationLabel(organization: string): string {
  return organization;
}

const linkedIn = (path: string) => `https://www.linkedin.com/${path}/`;
const monashLinkedIn = linkedIn('school/monash-university');
const swinburneLinkedIn = linkedIn('school/swinburne-university-of-technology');

export const organizationLogos: Record<string, OrganizationLogo[]> = {
  'Beta Alpha Psi × Ashfords': [
    {
      src: '/assets/blog/logos/beta-alpha-psi.webp',
      name: 'Beta Alpha Psi',
      href: linkedIn('company/betaalphapsi'),
    },
    {
      src: '/assets/blog/logos/beta-alpha-psi-xi-sigma.webp',
      name: 'Beta Alpha Psi Xi Sigma',
      href: linkedIn('company/betaalphapsi'),
      linkLabel: 'Beta Alpha Psi International on LinkedIn',
    },
    {
      src: '/assets/blog/logos/ashfords.webp',
      name: 'Ashfords',
      href: linkedIn('company/ashfords'),
    },
  ],
  'Boston Consulting Group': [
    {
      src: '/assets/blog/logos/boston-consulting-group.webp',
      name: 'Boston Consulting Group',
      href: linkedIn('company/boston-consulting-group'),
    },
  ],
  'Brains Minds & Machines Swinburne': [
    {
      src: '/assets/blog/logos/bmms.webp',
      name: 'Brains Minds & Machines Swinburne',
      href: linkedIn('company/swinbmm'),
    },
  ],
  'Citi Australia': [
    {
      src: '/assets/blog/logos/citi-australia.webp',
      name: 'Citi Australia',
      href: linkedIn('company/citi'),
      linkLabel: 'Citi on LinkedIn',
    },
  ],
  'Commonwealth Bank': [
    {
      src: '/assets/blog/logos/commonwealth-bank.webp',
      name: 'Commonwealth Bank',
      href: linkedIn('company/commonwealthbank'),
    },
  ],
  IBM: [
    {
      src: '/assets/blog/logos/ibm.webp',
      name: 'IBM',
      href: linkedIn('company/ibm'),
    },
  ],
  KPMG: [
    {
      src: '/assets/blog/logos/kpmg.webp',
      name: 'KPMG Australia',
      href: linkedIn('company/kpmg-australia'),
    },
  ],
  'MelbCSS × Atlassian': [
    {
      src: '/assets/blog/logos/melbcss.svg',
      name: 'MelbCSS',
      href: 'https://melbcss.com/',
      linkLabel: 'MelbCSS official website',
    },
    {
      src: '/assets/logos/atlassian.svg',
      name: 'Atlassian',
      href: linkedIn('company/atlassian'),
    },
  ],
  'Monash Association of Coding': [
    {
      src: '/assets/blog/logos/monash-association-coding.webp',
      name: 'Monash Association of Coding',
      href: linkedIn('company/monash-association-of-coding'),
    },
  ],
  'Monash Association of Coding × Monash Algorithms & Problem Solving': [
    {
      src: '/assets/blog/logos/monash-association-coding.webp',
      name: 'Monash Association of Coding',
      href: linkedIn('company/monash-association-of-coding'),
    },
    {
      src: '/assets/blog/logos/monash-algorithms-problem-solving.webp',
      name: 'Monash Algorithms & Problem Solving',
      href: monashLinkedIn,
      linkLabel: 'Monash University on LinkedIn',
    },
  ],
  'Monash WIRED': [
    {
      src: '/assets/blog/logos/monash-wired.webp',
      name: 'Monash WIRED',
      href: linkedIn('company/wired-monash'),
      linkLabel: 'WIRED Monash on LinkedIn',
    },
  ],
  MonSec: [
    {
      src: '/assets/blog/logos/monsec.webp',
      name: 'MonSec',
      href: linkedIn('company/monash-cyber-security-club'),
      linkLabel: 'MonSec on LinkedIn',
    },
  ],
  'MonSec × CYNQ': [
    {
      src: '/assets/blog/logos/monsec.webp',
      name: 'MonSec',
      href: linkedIn('company/monash-cyber-security-club'),
      linkLabel: 'MonSec on LinkedIn',
    },
    {
      src: '/assets/blog/logos/cynq.png',
      name: 'CYNQ',
      href: linkedIn('company/cynqx'),
    },
  ],
  'MonSec × ISACA': [
    {
      src: '/assets/blog/logos/monsec.webp',
      name: 'MonSec',
      href: linkedIn('company/monash-cyber-security-club'),
      linkLabel: 'MonSec on LinkedIn',
    },
    {
      src: '/assets/blog/logos/isaca.webp',
      name: 'ISACA',
      href: linkedIn('company/isaca'),
    },
  ],
  'ServiceNow × Deloitte × Swinburne': [
    {
      src: '/assets/logos/servicenow.png',
      name: 'ServiceNow',
      href: linkedIn('company/servicenow'),
    },
    {
      src: '/assets/logos/deloitte.png',
      name: 'Deloitte',
      href: linkedIn('company/deloitte'),
    },
    {
      src: '/assets/logos/Swinburne.png',
      name: 'Swinburne University of Technology',
      href: swinburneLinkedIn,
    },
  ],
  'Swinburne Cyber Security Club': [
    {
      src: '/assets/blog/logos/swinburne-cyber-security-club.webp',
      name: 'Swinburne Cyber Security Club',
      href: linkedIn('company/swinburne-cyber-security-club'),
    },
  ],
  'Swinburne Data Science & AI Club': [
    {
      src: '/assets/blog/logos/dsai.webp',
      name: 'Swinburne Data Science & AI Club',
      href: linkedIn('in/swinburne-data-science-and-ai-club-122711408'),
    },
  ],
  'Swinburne Education Innovation Exchange': [
    {
      src: '/assets/logos/Swinburne.png',
      name: 'Swinburne Education Innovation Exchange',
      href: swinburneLinkedIn,
      linkLabel: 'Swinburne University of Technology on LinkedIn',
    },
  ],
  'Swinburne Programming Club': [
    {
      src: '/assets/blog/logos/swinburne-programming-club.webp',
      name: 'Swinburne Programming Club',
      href: linkedIn('company/swinburne-programming-club'),
    },
    {
      src: '/assets/blog/logos/swinux-club.webp',
      name: 'Swinux',
      href: linkedIn('company/swinux'),
    },
    {
      src: '/assets/blog/logos/swinburne-embedded-systems.webp',
      name: 'Swinburne Embedded Systems Club',
      href: 'https://www.instagram.com/swinembedded/?hl=en',
      linkLabel: 'Swinburne Embedded Systems Club on Instagram',
    },
  ],
  'Swinburne University of Technology': [
    {
      src: '/assets/logos/Swinburne.png',
      name: 'Swinburne University of Technology',
      href: swinburneLinkedIn,
    },
  ],
  'Monash BAP Chapter': [
    {
      src: '/assets/blog/logos/monash-bap-chapter.jpg',
      name: 'Monash BAP Chapter',
      href: linkedIn('company/betaalphapsi'),
    },
  ],
  MYOB: [
    {
      src: '/assets/blog/logos/myob.svg',
      name: 'MYOB',
      href: 'https://www.myob.com/',
    },
  ],
  'Monash BAP Chapter × MYOB': [
    {
      src: '/assets/blog/logos/monash-bap-chapter.jpg',
      name: 'Monash BAP Chapter',
      href: linkedIn('company/betaalphapsi'),
    },
    {
      src: '/assets/blog/logos/myob.svg',
      name: 'MYOB',
      href: 'https://www.myob.com/',
    },
  ],
};
