export type BlogSource = {
  label: string;
  href: string;
};

export type BlogImage = {
  src: string;
  width: number;
  height: number;
};

export type BlogPost = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  displayDate: string;
  event: string;
  organization: string;
  category: 'Career' | 'AI & Data' | 'Cybersecurity' | 'Engineering' | 'Community';
  image: string;
  imageAlt: string;
  imageCaption?: string;
  gallery?: BlogImage[];
  body: string;
  sources?: BlogSource[];
  relatedProject?: BlogSource;
};

export function definePost(post: BlogPost): BlogPost {
  return post;
}
