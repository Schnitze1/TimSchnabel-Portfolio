import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './ArticleBody.module.css';

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g);

  return tokens.map((token, index) => {
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith('/')) {
        return <Link key={index} href={href}>{label}</Link>;
      }
      return (
        <a key={index} href={href} target="_blank" rel="external noreferrer">
          {label}
        </a>
      );
    }
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={index}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return <code key={index}>{token.slice(1, -1)}</code>;
    }
    return token;
  });
}

export default function ArticleBody({ body }: { body: string }) {
  const blocks = body.trim().split(/\n\s*\n/);

  return (
    <div className={styles.body}>
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        const lines = trimmed.split('\n');

        if (trimmed.startsWith('### ')) {
          return <h3 key={index}>{renderInline(trimmed.slice(4))}</h3>;
        }
        if (trimmed.startsWith('## ')) {
          return <h2 key={index}>{renderInline(trimmed.slice(3))}</h2>;
        }
        if (trimmed.startsWith('> ')) {
          const quote = lines.map(line => line.replace(/^>\s?/, '')).join(' ');
          return <blockquote key={index}>{renderInline(quote)}</blockquote>;
        }
        if (lines.every(line => line.startsWith('- '))) {
          return (
            <ul key={index}>
              {lines.map((line, itemIndex) => (
                <li key={itemIndex}>{renderInline(line.slice(2))}</li>
              ))}
            </ul>
          );
        }
        const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (image) {
          return (
            <figure key={index} className={styles.figure}>
              <Image
                src={image[2]}
                alt={image[1]}
                width={1536}
                height={1024}
                unoptimized
              />
              <figcaption>{image[1]}</figcaption>
            </figure>
          );
        }
        return <p key={index}>{renderInline(lines.join(' '))}</p>;
      })}
    </div>
  );
}
