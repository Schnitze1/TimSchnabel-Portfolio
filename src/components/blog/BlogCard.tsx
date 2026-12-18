import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/content/blog/types';
import OrganizationLogos from './OrganizationLogos';
import { getOrganizationLabel, shouldShowOrganizationLabel } from '@/content/blog/organizationLogos';
import { defaultThumbnailOptions, thumbnailOptions } from '@/content/blog/thumbnails';
import styles from './BlogCard.module.css';

export default function BlogCard({ post }: { post: BlogPost }) {
  const thumbnail = thumbnailOptions[post.slug] ?? defaultThumbnailOptions;

  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span>{post.category}</span>
          <time dateTime={post.date}>{post.displayDate}</time>
        </div>
        <Link className={styles.titleLink} href={`/blog/${post.slug}`}>
          <h3 className={styles.title}>{post.title}</h3>
        </Link>
        <p className={styles.description}>{post.description}</p>
        <div className={styles.meta}>
          <OrganizationLogos organization={post.organization} />
          {shouldShowOrganizationLabel(post.organization) && (
            <span>{getOrganizationLabel(post.organization)}</span>
          )}
        </div>
      </div>
      <Link
        className={styles.imageLink}
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        tabIndex={-1}
      >
        <Image
          className={styles.image}
          src={post.image}
          alt={`Cover image for ${post.event}`}
          width={320}
          height={214}
          style={{ objectFit: thumbnail.fit, objectPosition: thumbnail.position }}
          unoptimized
        />
      </Link>
    </article>
  );
}
