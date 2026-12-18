import Link from 'next/link';
import { getRecentPosts } from '@/lib/blog';
import BlogCard from './BlogCard';
import styles from './BlogSection.module.css';

export default function BlogSection() {
  const posts = getRecentPosts(3);

  return (
    <section id="blog" className={styles.section} aria-labelledby="blog-heading">
      <div className={styles.headRow}>
        <h2 id="blog-heading" className={styles.heading}>Blog</h2>
        <Link className={styles.viewAll} href="/blog">
          View all <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div>
        {posts.map(post => <BlogCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
