import { KEYWORD_MAPS } from './programmaticSeo';
import { SITE_CONFIG } from '../../config/siteConfig';

export interface AltTextOptions {
  toolName?: string;
  categoryName?: string;
  imageType?: 'hero' | 'icon' | 'screenshot' | 'diagram' | 'og_image';
  contextDescription?: string;
  targetKeyword?: string;
}

/**
 * Automatic Alt Text Engine: Produces WCAG-compliant & SEO-optimized alt text strings
 */
export function generateSEOAltText(options: AltTextOptions): string {
  const { toolName, categoryName, imageType = 'hero', contextDescription, targetKeyword } = options;

  let keyword = targetKeyword;
  if (!keyword && toolName) {
    const kwMap = Object.values(KEYWORD_MAPS).find((k) => k.primaryKeyword.toLowerCase().includes(toolName.toLowerCase()));
    if (kwMap) keyword = kwMap.primaryKeyword;
  }

  if (imageType === 'icon') {
    return `${toolName || 'Student'} icon illustration - ${SITE_CONFIG.siteName}`;
  }

  if (imageType === 'og_image') {
    return `OpenGraph preview banner for ${toolName || 'Student Tool'} on ${SITE_CONFIG.siteName}`;
  }

  if (imageType === 'screenshot') {
    return `Interactive screenshot of ${toolName || 'tool'} showing ${contextDescription || 'user interface and calculation results'}`;
  }

  if (imageType === 'diagram') {
    return `Step-by-step process diagram explaining ${contextDescription || toolName || 'academic study workflow'}`;
  }

  // Hero default
  const kwSuffix = keyword ? ` for ${keyword}` : '';
  const descPrefix = contextDescription ? `${contextDescription} - ` : '';

  return `${descPrefix}Free ${toolName || 'Student Tool'}${kwSuffix} on ${SITE_CONFIG.siteName}`;
}
