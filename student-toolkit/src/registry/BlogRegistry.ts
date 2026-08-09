import { Article, ArticleType, ToolCollection, ToolComparison, Author } from '../types';
import { sampleArticles, sampleAuthors, sampleToolCollections, sampleToolComparisons } from '../data/blogData';

export class BlogRegistryEngine {
  private articlesMap: Map<string, Article> = new Map();
  private slugMap: Map<string, string> = new Map();
  private categoryMap: Map<string, Set<string>> = new Map();
  private tagMap: Map<string, Set<string>> = new Map();
  private authorMap: Map<string, Set<string>> = new Map();
  private typeMap: Map<ArticleType, Set<string>> = new Map();

  private collectionsMap: Map<string, ToolCollection> = new Map();
  private comparisonsMap: Map<string, ToolComparison> = new Map();

  constructor() {
    // Hydrate default dataset
    sampleArticles.forEach((article) => this.registerArticle(article));
    sampleToolCollections.forEach((coll) => this.collectionsMap.set(coll.slug, coll));
    sampleToolComparisons.forEach((comp) => this.comparisonsMap.set(comp.slug, comp));
  }

  public registerArticle(article: Article): void {
    const id = article.id;
    this.articlesMap.set(id, article);
    this.slugMap.set(article.slug, id);

    // Index by category
    const catKey = article.category.toLowerCase();
    if (!this.categoryMap.has(catKey)) this.categoryMap.set(catKey, new Set());
    this.categoryMap.get(catKey)!.add(id);

    // Index by tags
    article.tags.forEach((tag) => {
      const tagKey = tag.toLowerCase();
      if (!this.tagMap.has(tagKey)) this.tagMap.set(tagKey, new Set());
      this.tagMap.get(tagKey)!.add(id);
    });

    // Index by author
    const authorKey = article.author.slug.toLowerCase();
    if (!this.authorMap.has(authorKey)) this.authorMap.set(authorKey, new Set());
    this.authorMap.get(authorKey)!.add(id);

    // Index by type
    if (!this.typeMap.has(article.articleType)) this.typeMap.set(article.articleType, new Set());
    this.typeMap.get(article.articleType)!.add(id);
  }

  public getArticle(idOrSlug: string): Article | undefined {
    if (this.articlesMap.has(idOrSlug)) {
      return this.articlesMap.get(idOrSlug);
    }
    const mappedId = this.slugMap.get(idOrSlug);
    if (mappedId) {
      return this.articlesMap.get(mappedId);
    }
    return undefined;
  }

  public getAllArticles(): Article[] {
    return Array.from(this.articlesMap.values());
  }

  public getArticlesByCategory(category: string): Article[] {
    const catKey = category.toLowerCase();
    const ids = this.categoryMap.get(catKey);
    if (!ids) return [];
    return Array.from(ids).map((id) => this.articlesMap.get(id)!).filter(Boolean);
  }

  public getArticlesByTag(tag: string): Article[] {
    const tagKey = tag.toLowerCase();
    const ids = this.tagMap.get(tagKey);
    if (!ids) return [];
    return Array.from(ids).map((id) => this.articlesMap.get(id)!).filter(Boolean);
  }

  public getArticlesByAuthor(authorSlug: string): Article[] {
    const authorKey = authorSlug.toLowerCase();
    const ids = this.authorMap.get(authorKey);
    if (!ids) return [];
    return Array.from(ids).map((id) => this.articlesMap.get(id)!).filter(Boolean);
  }

  public getArticlesByType(articleType: ArticleType): Article[] {
    const ids = this.typeMap.get(articleType);
    if (!ids) return [];
    return Array.from(ids).map((id) => this.articlesMap.get(id)!).filter(Boolean);
  }

  public getPopularArticles(limit: number = 6): Article[] {
    return this.getAllArticles()
      .filter((a) => a.isPopular || (a.views && a.views > 10000))
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, limit);
  }

  public getTrendingArticles(limit: number = 6): Article[] {
    return this.getAllArticles()
      .filter((a) => a.isTrending || a.isPopular)
      .sort((a, b) => (b.likes || 0) - (a.likes || 0))
      .slice(0, limit);
  }

  public getNewestArticles(limit: number = 6): Article[] {
    return [...this.getAllArticles()]
      .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
      .slice(0, limit);
  }

  public getRelatedArticles(currentArticle: Article, limit: number = 3): Article[] {
    const candidateScores = new Map<string, number>();

    this.getAllArticles().forEach((a) => {
      if (a.id === currentArticle.id) return;

      let score = 0;
      if (a.category === currentArticle.category) score += 10;
      if (a.articleType === currentArticle.articleType) score += 5;

      const sharedTags = a.tags.filter((t) => currentArticle.tags.includes(t));
      score += sharedTags.length * 4;

      if (score > 0) {
        candidateScores.set(a.id, score);
      }
    });

    return Array.from(candidateScores.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => this.articlesMap.get(id)!)
      .slice(0, limit);
  }

  public searchArticles(query: string): Article[] {
    if (!query.trim()) return this.getAllArticles();
    const q = query.toLowerCase();

    return this.getAllArticles().filter((a) => {
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.category.toLowerCase().includes(q) ||
        a.author.name.toLowerCase().includes(q)
      );
    });
  }

  public getAllAuthors(): Author[] {
    return Object.values(sampleAuthors);
  }

  public getAuthor(slug: string): Author | undefined {
    return Object.values(sampleAuthors).find((a) => a.slug === slug);
  }

  public getAllCollections(): ToolCollection[] {
    return Array.from(this.collectionsMap.values());
  }

  public getCollection(slug: string): ToolCollection | undefined {
    return this.collectionsMap.get(slug);
  }

  public getAllComparisons(): ToolComparison[] {
    return Array.from(this.comparisonsMap.values());
  }

  public getComparison(slug: string): ToolComparison | undefined {
    return this.comparisonsMap.get(slug);
  }
}

export const blogRegistry = new BlogRegistryEngine();
