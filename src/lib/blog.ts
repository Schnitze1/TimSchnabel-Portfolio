import type { BlogPost } from '@/content/blog/types';
import { photoGalleries } from '@/content/blog/photoGalleries';
import { post as alvarezMarsal } from '@/content/blog/alvarez-marsal-career-evening';
import { post as bcgWorkshop } from '@/content/blog/bcg-resume-cover-letter-workshop';
import { post as breakfastMyob } from '@/content/blog/breakfast-myob-beta-alpha-psi';
import { post as brainsMindsMachines } from '@/content/blog/brains-minds-machines-swinburne';
import { post as capexExpo } from '@/content/blog/swinburne-capstone-expo-capex';
import { post as citiProgram } from '@/content/blog/citi-corporate-advisory-talent-program';
import { post as commbankThinkers } from '@/content/blog/commbank-future-thinkers';
import { post as cynqNight } from '@/content/blog/cynq-industry-night';
import { post as projectShowcase } from '@/content/blog/data-science-ai-project-showcase';
import { post as educationExchange } from '@/content/blog/education-innovation-exchange-ai';
import { post as leetcode } from '@/content/blog/how-to-grind-leetcode';
import { post as ibmSkillsFest } from '@/content/blog/ibm-z-skills-fest';
import { post as kpmgTalks } from '@/content/blog/journal-talks-kpmg';
import { post as quantPlaybook } from '@/content/blog/mac-maps-quant-playbook';
import { post as melbCssAugust } from '@/content/blog/melbcss-atlassian-august';
import { post as melbCssDecember } from '@/content/blog/melbcss-atlassian-december';
import { post as itSecurity } from '@/content/blog/monsec-breaking-into-it-security';
import { post as cyberRecruitment } from '@/content/blog/monsec-cyber-recruitment-masterclass';
import { post as incidentResponse } from '@/content/blog/monsec-incident-response-tabletop';
import { post as isacaPanel } from '@/content/blog/monsec-isaca-ai-social-engineering';
import { post as cybersecurityState } from '@/content/blog/monsec-state-of-cybersecurity';
import { post as nexus } from '@/content/blog/nexus-wired-jane-street';
import { post as appathon } from '@/content/blog/servicenow-deloitte-appathon';
import { post as bmmsDalton } from '@/content/blog/bmms-dalton-sakthivadivel-seminar';
import { post as bmmsEthics } from '@/content/blog/bmms-ethics-in-ai';
import { post as bmmsFep } from '@/content/blog/bmms-free-energy-principle-seminar';
import { post as bmmsImc } from '@/content/blog/bmms-imc-programming-contest';
import { post as bmmsJepa } from '@/content/blog/bmms-jepa-paper-club';
import { post as bmmsPromise } from '@/content/blog/bmms-promise-theory-seminar';
import { post as bmmsProprioception } from '@/content/blog/bmms-proprioception-active-inference';
import { post as bmmsRlControl } from '@/content/blog/bmms-reinforcement-learning-control-theory';
import { post as insightsImpacts } from '@/content/blog/swinburne-insights-to-impacts';
import { post as cyberCareers } from '@/content/blog/swinburne-cyber-security-careers';
import { post as linuxWorkshop } from '@/content/blog/swinburne-linux-workshop';
import { post as oopWorkshop } from '@/content/blog/swinburne-oop-workshop';
import { post as taxSession } from '@/content/blog/tax-me-if-you-can';
import { post as marieWorkshop } from '@/content/blog/wired-marie-assembly-digital-circuits';

const posts: BlogPost[] = [
  melbCssDecember,
  projectShowcase,
  isacaPanel,
  cybersecurityState,
  kpmgTalks,
  cyberRecruitment,
  marieWorkshop,
  incidentResponse,
  itSecurity,
  cynqNight,
  commbankThinkers,
  melbCssAugust,
  ibmSkillsFest,
  leetcode,
  taxSession,
  appathon,
  quantPlaybook,
  nexus,
  citiProgram,
  educationExchange,
  alvarezMarsal,
  bcgWorkshop,
  breakfastMyob,
  capexExpo,
  insightsImpacts,
  bmmsDalton,
  bmmsEthics,
  bmmsProprioception,
  bmmsImc,
  bmmsPromise,
  bmmsRlControl,
  bmmsFep,
  bmmsJepa,
  cyberCareers,
  linuxWorkshop,
  oopWorkshop,
  brainsMindsMachines,
].map(post => {
  const gallery = photoGalleries[post.slug];
  return gallery?.length ? { ...post, image: gallery[0].src, gallery } : post;
}).sort((a, b) => b.date.localeCompare(a.date));

export function getAllPosts(): BlogPost[] {
  return posts;
}

export function getRecentPosts(count = 3): BlogPost[] {
  return posts.slice(0, count);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find(post => post.slug === slug);
}

export function getAdjacentPosts(slug: string): {
  newer?: BlogPost;
  older?: BlogPost;
} {
  const index = posts.findIndex(post => post.slug === slug);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}
