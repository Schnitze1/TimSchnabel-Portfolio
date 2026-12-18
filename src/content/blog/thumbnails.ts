export type ThumbnailOptions = {
  fit: 'cover' | 'contain';
  position?: string;
};

export const thumbnailOptions: Record<string, ThumbnailOptions> = {
  'alvarez-marsal-career-evening': { fit: 'cover', position: 'center 30%' },
  'bcg-resume-cover-letter-workshop': { fit: 'cover', position: 'center 30%' },
  'commbank-future-thinkers': { fit: 'cover', position: 'center 25%' },
  'data-science-ai-project-showcase': { fit: 'cover', position: 'center 20%' },
  'education-innovation-exchange-ai': { fit: 'cover', position: 'center 30%' },
  'how-to-grind-leetcode': { fit: 'contain', position: 'center' },
  'nexus-wired-jane-street': { fit: 'contain', position: 'center' },
  'servicenow-deloitte-appathon': { fit: 'cover', position: 'center 30%' },
  'swinburne-oop-workshop': { fit: 'contain', position: 'center' },
  'tax-me-if-you-can': { fit: 'cover', position: 'center 25%' },
};

export const defaultThumbnailOptions: ThumbnailOptions = {
  fit: 'cover',
  position: 'center',
};
