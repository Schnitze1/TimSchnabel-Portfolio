import type { Metadata } from 'next';
import Link from 'next/link';
import BlogCard from '@/components/blog/BlogCard';
import { getAllPosts } from '@/lib/blog';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Blog | Timothy Schnabel',
  description: 'Reflections on engineering, AI, cybersecurity, career events, and student communities.',
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className={styles.archive}>
      <Link className={styles.homeLink} href="/">← Back to main page</Link>
      <header className={styles.archiveHeader}>
        <h1>Blog</h1>
      </header>
      <div className={styles.articleList}>
        {posts.map(post => <BlogCard key={post.slug} post={post} />)}
      </div>
    </div>
  );
}
