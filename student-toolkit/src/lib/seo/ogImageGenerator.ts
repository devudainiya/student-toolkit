import { SITE_CONFIG } from '../../config/siteConfig';

export interface OGImageParams {
  title: string;
  category?: string;
  badge?: string;
  description?: string;
  stats?: string;
}

/**
 * Renders an SVG String for OG Image (1200x630 resolution)
 * Perfectly compliant with OpenGraph & Twitter Cards specs
 */
export function generateOGImageSVG(params: OGImageParams): string {
  const { title, category = 'STUDENT TOOLKIT', badge = '2026 EDITION', description, stats } = params;

  // Escape XML characters
  const safeTitle = (title || 'Student Toolkit').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeCategory = (category || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeBadge = (badge || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const safeDesc = (description || 'Free academic calculators, PDF processors, and AI study assistants.')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="50%" stop-color="#1e1b4b"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
      <linearGradient id="badge-bg" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#6366f1"/>
        <stop offset="100%" stop-color="#a855f7"/>
      </linearGradient>
      <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="8" stdDeviation="16" flood-color="#000000" flood-opacity="0.4"/>
      </filter>
    </defs>

    <!-- Background Canvas -->
    <rect width="1200" height="630" fill="url(#bg)"/>

    <!-- Decorative Grid Overlay -->
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" stroke-opacity="0.04" stroke-width="1"/>
    </pattern>
    <rect width="1200" height="630" fill="url(#grid)"/>

    <!-- Content Container Card -->
    <rect x="80" y="80" width="1040" height="470" rx="24" fill="#0f172a" fill-opacity="0.65" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5" filter="url(#shadow)"/>

    <!-- Category Pill & Badge -->
    <rect x="130" y="130" width="180" height="38" rx="19" fill="url(#badge-bg)"/>
    <text x="220" y="154" fill="#ffffff" font-family="system-ui, sans-serif" font-weight="700" font-size="13" text-anchor="middle" letter-spacing="1">${safeBadge.toUpperCase()}</text>

    <text x="330" y="154" fill="#38bdf8" font-family="system-ui, sans-serif" font-weight="600" font-size="14" letter-spacing="2">${safeCategory.toUpperCase()}</text>

    <!-- Main Title (Auto wrapping simulation) -->
    <text x="130" y="240" fill="#ffffff" font-family="system-ui, sans-serif" font-weight="800" font-size="46" letter-spacing="-1">
      ${safeTitle}
    </text>

    <!-- Subtitle / Meta Description -->
    <text x="130" y="310" fill="#94a3b8" font-family="system-ui, sans-serif" font-weight="400" font-size="20" width="840">
      ${safeDesc.length > 90 ? safeDesc.substring(0, 87) + '...' : safeDesc}
    </text>

    <!-- Footer Branding Watermark -->
    <line x1="130" y1="440" x2="1010" y2="440" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>

    <text x="130" y="485" fill="#e2e8f0" font-family="system-ui, sans-serif" font-weight="700" font-size="22">
      ⚡ ${SITE_CONFIG.siteName}
    </text>

    <text x="1010" y="485" fill="#38bdf8" font-family="system-ui, sans-serif" font-weight="600" font-size="18" text-anchor="end">
      ${stats || '100% Free • Privacy First • 250+ Tools'}
    </text>
  </svg>`;
}

/**
 * Converts SVG String to Data URL format for immediate <img> or <meta og:image> preview
 */
export function generateOGImageDataUrl(params: OGImageParams): string {
  const svg = generateOGImageSVG(params);
  const encoded = encodeURIComponent(svg);
  return `data:image/svg+xml;charset=utf-8,${encoded}`;
}
