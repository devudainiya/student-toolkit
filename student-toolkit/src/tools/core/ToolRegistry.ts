import React from 'react';
import { toolRegistry as unifiedRegistry } from '../../registry/ToolRegistry';
import { UniversalToolDefinition, ToolConfig, CategoryId } from '../../types';

export interface RegisteredTool {
  config: ToolConfig;
  Component: React.ComponentType;
}

export class LegacyToolRegistryAdapter {
  public register(
    configOrDefinition: ToolConfig | UniversalToolDefinition,
    metadataOrComponent?: any,
    Component?: React.ComponentType
  ) {
    if ('config' in configOrDefinition && 'metadata' in configOrDefinition) {
      unifiedRegistry.register(configOrDefinition as UniversalToolDefinition);
    } else {
      const config = configOrDefinition as ToolConfig;
      const comp = Component || (typeof metadataOrComponent === 'function' ? metadataOrComponent : () => null);
      const meta = typeof metadataOrComponent === 'object' && metadataOrComponent !== null ? metadataOrComponent : undefined;
      unifiedRegistry.register(config, meta, comp);
    }
  }

  public getTool(idOrSlug: string): RegisteredTool | undefined {
    const def = unifiedRegistry.getTool(idOrSlug);
    if (!def) return undefined;
    return {
      config: def.config,
      Component: typeof def.page === 'function' && !('prototype' in def.page && (def.page.prototype as any)?.isReactComponent) ? (def.page as any) : (def.page as React.ComponentType),
    };
  }

  public getAllTools(): RegisteredTool[] {
    return unifiedRegistry.getAllTools().map((def) => ({
      config: def.config,
      Component: typeof def.page === 'function' && !('prototype' in def.page && (def.page.prototype as any)?.isReactComponent) ? (def.page as any) : (def.page as React.ComponentType),
    }));
  }

  public getAllConfigs(): ToolConfig[] {
    return unifiedRegistry.getAllConfigs();
  }

  public getToolsByCategory(category: CategoryId): RegisteredTool[] {
    return unifiedRegistry.getToolsByCategory(category).map((def) => ({
      config: def.config,
      Component: typeof def.page === 'function' ? (def.page as any) : (def.page as React.ComponentType),
    }));
  }

  public getPopularTools(): RegisteredTool[] {
    return unifiedRegistry.getPopularTools().map((def) => ({
      config: def.config,
      Component: typeof def.page === 'function' ? (def.page as any) : (def.page as React.ComponentType),
    }));
  }

  public getTrendingTools(): RegisteredTool[] {
    return unifiedRegistry.getTrendingTools().map((def) => ({
      config: def.config,
      Component: typeof def.page === 'function' ? (def.page as any) : (def.page as React.ComponentType),
    }));
  }

  public getNewTools(): RegisteredTool[] {
    return unifiedRegistry.getNewTools().map((def) => ({
      config: def.config,
      Component: typeof def.page === 'function' ? (def.page as any) : (def.page as React.ComponentType),
    }));
  }

  public searchTools(query: string, category?: CategoryId | 'all'): RegisteredTool[] {
    return unifiedRegistry
      .searchTools({ query, category: category || 'all' })
      .map((def) => ({
        config: def.config,
        Component: typeof def.page === 'function' ? (def.page as any) : (def.page as React.ComponentType),
      }));
  }
}

export const toolRegistry = new LegacyToolRegistryAdapter();
