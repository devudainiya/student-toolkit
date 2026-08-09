import { ToolSEOData, InternalLinkItem } from './index.ts';

export type ArticleType = 
  | 'tutorial'
  | 'how-to'
  | 'comparison'
  | 'educational'
  | 'ai-guide'
  | 'pdf-guide'
  | 'writing-guide'
  | 'study-tip';

export interface Author {
  id: string;
  name: string;
  slug: string;
  role: string;
  avatar: string;
  bio: string;
  twitterUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface TOCItem {
  id: string;
  text: string;
  level: number; // 2 for h2, 3 for h3
}

export interface CommentItem {
  id: string;
  author: string;
  avatar?: string;
  text: string;
  createdAt: string;
  likes: number;
  userLiked?: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string; // Markdown or rich structured text
  articleType: ArticleType;
  category: string; // e.g., 'Calculators & Grades', 'AI Productivity', 'Study Habits', 'PDF Workflows', 'Writing Skills'
  tags: string[];
  author: Author;
  publishDate: string;
  updatedDate: string;
  readTime: string; // e.g., '5 min read'
  featuredImage?: string;
  toc?: TOCItem[];
  relatedArticleIds?: string[];
  relatedToolIds?: string[];
  faqs?: Array<{ question: string; answer: string }>;
  comments?: CommentItem[];
  seo: ToolSEOData;
  views?: number;
  likes?: number;
  isPopular?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
}

export interface ToolCollection {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  iconName: string;
  toolIds: string[];
  articleIds?: string[];
  featuredImage?: string;
  seo: ToolSEOData;
}

export interface ToolComparison {
  id: string;
  slug: string;
  title: string;
  description: string;
  toolAId: string;
  toolBId: string;
  verdict: string;
  featureMatrix: Array<{ feature: string; toolASupport: string | boolean; toolBSupport: string | boolean }>;
  seo: ToolSEOData;
}
