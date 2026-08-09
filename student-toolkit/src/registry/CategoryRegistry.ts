import { ToolCategory, CategoryId } from '../types';
import { CATEGORIES } from '../config/categories';

export class CategoryRegistryEngine {
  private categories: Map<CategoryId, ToolCategory> = new Map();

  constructor() {
    Object.values(CATEGORIES).forEach((cat) => {
      this.categories.set(cat.id, cat);
    });
  }

  public getCategory(idOrSlug: string): ToolCategory | undefined {
    if (this.categories.has(idOrSlug as CategoryId)) {
      return this.categories.get(idOrSlug as CategoryId);
    }
    return Array.from(this.categories.values()).find((cat) => cat.slug === idOrSlug);
  }

  public getAllCategories(): ToolCategory[] {
    return Array.from(this.categories.values());
  }

  public getCategoryKeywords(id: CategoryId): string[] {
    const cat = this.getCategory(id);
    return cat ? cat.popularKeywords : [];
  }
}

export const categoryRegistry = new CategoryRegistryEngine();
