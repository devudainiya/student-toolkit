/**
 * Slug Generator & URL Convention utilities for Student Toolkit SEO Architecture
 */

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
}

export function getToolUrl(categorySlug: string, toolSlug: string): string {
  return `/${categorySlug}/${toolSlug}`;
}

export function getCategoryUrl(categorySlug: string): string {
  return `/${categorySlug}`;
}

export function extractKeywords(title: string, description: string, tags: string[] = []): string[] {
  const combined = `${title} ${description} ${tags.join(' ')}`.toLowerCase();
  const words = combined.match(/\b[a-z]{3,}\b/g) || [];
  
  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'have', 'more',
    'will', 'can', 'are', 'tool', 'free', 'online', 'easy', 'best', 'student', 'toolkit'
  ]);
  
  const frequencyMap: Record<string, number> = {};
  words.forEach(word => {
    if (!stopWords.has(word)) {
      frequencyMap[word] = (frequencyMap[word] || 0) + 1;
    }
  });

  return Object.keys(frequencyMap)
    .sort((a, b) => frequencyMap[b] - frequencyMap[a])
    .slice(0, 10);
}
