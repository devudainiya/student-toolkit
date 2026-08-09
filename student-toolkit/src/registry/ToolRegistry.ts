import { ComponentType } from 'react';
import {
  ToolConfig,
  ToolMetadata,
  UniversalToolDefinition,
  CategoryId,
  SearchFilter,
} from '../types';
import { searchRegistry } from './SearchRegistry';
import { popularToolEngine } from '../engine/PopularToolEngine';
import { recentlyAddedEngine } from '../engine/RecentlyAddedEngine';

export class ToolRegistryEngine {
  private toolsMap: Map<string, UniversalToolDefinition> = new Map();
  private slugMap: Map<string, string> = new Map();

  /**
   * Universal registration accepting a complete definition or config + metadata + page
   */
  public register(
    definitionOrConfig: UniversalToolDefinition | ToolConfig,
    metadataOrComponent?: ToolMetadata | ComponentType<any>,
    page?: ComponentType<any> | (() => Promise<{ default: ComponentType<any> }>)
  ): void {
    let definition: UniversalToolDefinition;

    if ('metadata' in definitionOrConfig && 'config' in definitionOrConfig) {
      definition = definitionOrConfig as UniversalToolDefinition;
    } else {
      const config = definitionOrConfig as ToolConfig;
      const metadata = metadataOrComponent as ToolMetadata;
      const pageComp = page as ComponentType<any>;

      definition = {
        config,
        metadata: metadata || {
          title: config.seo.title,
          slug: config.slug,
          description: config.shortDescription,
          keywords: config.seo.keywords,
          category: config.category,
          difficulty: config.difficulty,
          author: config.author,
          publishDate: config.publishDate,
          updatedDate: config.updatedDate,
          faqs: config.seo.faqItems || [],
          tags: config.tags,
        },
        page: pageComp,
      };
    }

    const toolId = definition.config.id;
    if (this.toolsMap.has(toolId)) {
      console.warn(`[ToolRegistry] Overwriting tool ID: ${toolId}`);
    }

    this.toolsMap.set(toolId, definition);
    this.slugMap.set(definition.config.slug, toolId);

    // Sync with Search Registry
    searchRegistry.registerToolForSearch(definition.config);
  }

  public getTool(idOrSlug: string): UniversalToolDefinition | undefined {
    if (this.toolsMap.has(idOrSlug)) {
      return this.toolsMap.get(idOrSlug);
    }
    const mappedId = this.slugMap.get(idOrSlug);
    if (mappedId) {
      return this.toolsMap.get(mappedId);
    }
    return undefined;
  }

  public getAllTools(): UniversalToolDefinition[] {
    return Array.from(this.toolsMap.values());
  }

  public getAllConfigs(): ToolConfig[] {
    return this.getAllTools().map((t) => t.config);
  }

  public getToolsByCategory(category: CategoryId): UniversalToolDefinition[] {
    return this.getAllTools().filter((t) => t.config.category === category);
  }

  public getPopularTools(): UniversalToolDefinition[] {
    const popularConfigs = popularToolEngine.getPopularTools(this.getAllConfigs());
    return popularConfigs.map((c) => this.getTool(c.id)!).filter(Boolean);
  }

  public getTrendingTools(): UniversalToolDefinition[] {
    const trendingConfigs = popularToolEngine.getTrendingTools(this.getAllConfigs());
    return trendingConfigs.map((c) => this.getTool(c.id)!).filter(Boolean);
  }

  public getNewTools(): UniversalToolDefinition[] {
    const newConfigs = recentlyAddedEngine.getRecentlyAddedTools(this.getAllConfigs());
    return newConfigs.map((c) => this.getTool(c.id)!).filter(Boolean);
  }

  public searchTools(filter: SearchFilter): UniversalToolDefinition[] {
    const searchResults = searchRegistry.search(filter);
    return searchResults
      .map((res) => this.getTool(res.tool.id)!)
      .filter(Boolean);
  }
}

export const toolRegistry = new ToolRegistryEngine();
