import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleBody from '@/components/blog/ArticleBody';
import OrganizationLogos from '@/components/blog/OrganizationLogos';
import { getOrganizationLabel, shouldShowOrganizationLabel } from '@/content/blog/organizationLogos';
import { getAdjacentPosts, getAllPosts, getPostBySlug } from '@/lib/blog';
import styles from './article.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Timothy Schnabel`,
    description: post.description,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: post.image, width: 1536, height: 1024, alt: `Cover image for ${post.event}` }],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { newer, older } = getAdjacentPosts(slug);
  const cover = post.gallery?.[0];

  return (
    <article className={styles.article}>
      <Link className={styles.backLink} href="/blog">← All articles</Link>

      <header className={styles.header}>
        <div className={styles.categoryRow}>
          <p className={styles.category}>{post.category}</p>
          <time className={styles.published} dateTime={post.date}>{post.displayDate}</time>
        </div>
        <h1>{post.title}</h1>
        <p className={styles.subtitle}>{post.subtitle}</p>
        <div className={styles.byline}>
          <OrganizationLogos organization={post.organization} />
          {shouldShowOrganizationLabel(post.organization) && (
            <p className={styles.author}>{getOrganizationLabel(post.organization)}</p>
          )}
        </div>
      </header>

      <figure className={styles.hero}>
        <Image
          src={post.image}
          alt={`Cover image for ${post.event}`}
          width={cover?.width ?? 1536}
          height={cover?.height ?? 1024}
          priority
          unoptimized
        />
        <figcaption>{post.event}</figcaption>
      </figure>

      <div className={styles.readingColumn}>
        <ArticleBody body={post.body} />

        {post.gallery && post.gallery.length > 1 && (
          <section className={styles.eventPhotos} aria-labelledby="event-photos-heading">
            <h2 id="event-photos-heading">Event photos</h2>
            <div className={styles.photoGrid}>
              {post.gallery.slice(1).map((photo, index) => (
                <figure key={photo.src} className={styles.photoFigure}>
                  <Image
                    src={photo.src}
                    alt={`Supplied image ${index + 2} for ${post.organization}`}
                    width={photo.width}
                    height={photo.height}
                    unoptimized
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        {post.relatedProject && (
          <aside className={styles.projectLink}>
            <p className={styles.projectLabel}>Related project</p>
            <a href={post.relatedProject.href} target="_blank" rel="external noreferrer">
              {post.relatedProject.label} <span aria-hidden="true">↗</span>
            </a>
          </aside>
        )}

        {post.sources && post.sources.length > 0 && (
          <section className={styles.sources} aria-labelledby="sources-heading">
            <h2 id="sources-heading">Sources and further reading</h2>
            <ul>
              {post.sources.map(source => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="external noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <nav className={styles.articleNav} aria-label="More articles">
        {newer ? (
          <Link href={`/blog/${newer.slug}`} className={styles.nextArticle}>
            <span>Newer article</span>
            <strong>{newer.title}</strong>
          </Link>
        ) : <span />}
        {older && (
          <Link href={`/blog/${older.slug}`} className={`${styles.nextArticle} ${styles.older}`}>
            <span>Older article</span>
            <strong>{older.title}</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
