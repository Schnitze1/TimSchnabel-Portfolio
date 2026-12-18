import Image from 'next/image';
import { organizationLogos } from '@/content/blog/organizationLogos';
import { logoDimensions } from '@/content/blog/logoDimensions';
import styles from './OrganizationLogos.module.css';

export default function OrganizationLogos({ organization }: { organization: string }) {
  const logos = organizationLogos[organization] ?? [];
  if (logos.length === 0) return null;

  return (
    <span className={styles.logos}>
      {logos.map(({ src, name, href, linkLabel }) => {
        const label = linkLabel ?? `${name} on LinkedIn`;

        return (
          <a
            key={src}
            className={styles.logoLink}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in new tab)`}
            title={label}
          >
            <Image
              className={styles.logo}
              src={src}
              alt=""
              width={logoDimensions[src]?.width ?? 120}
              height={logoDimensions[src]?.height ?? 60}
              unoptimized
            />
          </a>
        );
      })}
    </span>
  );
}
