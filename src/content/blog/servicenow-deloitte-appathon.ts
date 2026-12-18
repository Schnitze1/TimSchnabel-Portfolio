import { definePost } from './types';

export const post = definePost({
  slug: 'servicenow-deloitte-appathon',
  title: 'ServiceNow × Deloitte Appathon through Swinburne',
  subtitle: 'Building Poco with my Appathon team, with reversible PII tokens and human review.',
  description: 'Poco pairs Rust rules with transformer NER to detect up to 17 PII categories. Reversible tokens let the returned answer restore the originals.',
  date: '2026-06-01',
  displayDate: 'June 2026',
  event: 'ServiceNow × Deloitte Appathon through Swinburne',
  organization: 'ServiceNow × Deloitte × Swinburne',
  category: 'AI & Data',
  image: '/assets/blog/servicenow-deloitte-appathon.webp',
  imageAlt: 'Editorial illustration of reversible privacy tokens protecting documents before an AI exchange.',
  imageCaption: 'Editorial illustration created for this reflection.',
  body: `People paste contracts and medical notes into ChatGPT. CVs go in too. Those documents can carry names and home addresses. Financial details slip in just as easily. At the private ServiceNow and Deloitte Appathon through Swinburne, my team built Poco around that everyday risk.

Poco pairs a Rust rules engine with transformer-based named entity recognition to find up to 17 PII categories. Detected values become reversible, readable tokens. The original values are restored in the returned answer. Users move text to and from their chosen AI service themselves.

Reversibility cuts both ways for me. It keeps the answer readable, but the session mapping still points back to real information, which means the privacy work continues after tokenisation. A missed entity can expose it, while too much redaction can ruin the request by removing the detail someone needed. I would never treat redacted output as ready without a person reviewing it.

The frontend uses TypeScript, with Python for the ML work. A Rust core API runs on AWS Lambda behind API Gateway. DynamoDB holds session mappings and S3 stores documents, while GitHub Actions covers four environments. That is a lot of places for a small assumption to wander.

For me, the team lesson is to settle the contracts before splitting the work, because token identifiers and detection output cross those boundaries every time. My next test set will use synthetic documents to check exact restoration. I will track missed entities and unnecessary redactions by category. Retention and deletion need the same product-level care.

Thank you to my Poco teammates for building this with me. I am also grateful to ServiceNow and Deloitte for the Appathon, and to Swinburne for the connection and networking opportunity. The next improvement I care about is unglamorous: better tests for the awkward cases.`,
  sources: [
    { label: 'Poco GitHub repository', href: 'https://github.com/Schnitze1/Poco' },
  ],
  relatedProject: {
    label: 'Explore Poco on GitHub',
    href: 'https://github.com/Schnitze1/Poco',
  },
});
