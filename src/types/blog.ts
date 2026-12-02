export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  excerpt: string;
  featuredImage: string;
  content: string[];
  relatedSlugs: string[];
}
