import React, { useEffect } from 'react';
import { PageSEOConfig, BreadcrumbStep } from '../../types/seo';
import { buildPageSEO } from '../../lib/seo/metadata';

export interface SEOHeadProps {
  config: PageSEOConfig;
  breadcrumbSteps?: BreadcrumbStep[];
}

/**
 * Production-grade React SEO Head Manager
 * Dynamically injects title, meta tags, link tags, OG/Twitter tags, and JSON-LD scripts
 */
export const SEOHead: React.FC<SEOHeadProps> = ({ config, breadcrumbSteps }) => {
  const seo = buildPageSEO(config, breadcrumbSteps);

  useEffect(() => {
    // 1. Title
    document.title = seo.title;

    // Helper to set/update meta tag
    const setMetaTag = (selector: string, key: 'name' | 'property', attrValue: string, content: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(key, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set/update link tag
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // Standard Meta Tags
    setMetaTag('meta[name="description"]', 'name', 'description', seo.metaDescription);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    setMetaTag('meta[name="robots"]', 'name', 'robots', seo.robots);

    // Canonical & Pagination Links
    setLinkTag('canonical', seo.canonicalUrl);
    if (seo.relPrev) setLinkTag('prev', seo.relPrev);
    if (seo.relNext) setLinkTag('next', seo.relNext);

    // OpenGraph Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', seo.ogUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', seo.ogType);

    // Twitter Card Tags
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', seo.twitterCard);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.twitterTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.twitterDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', seo.twitterImage);

    // JSON-LD Scripts Injection
    // Clean old injected json-ld scripts
    const oldScripts = document.querySelectorAll('script[data-seo-jsonld="true"]');
    oldScripts.forEach((s) => s.remove());

    seo.schemas.forEach((schemaObj, index) => {
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo-jsonld', 'true');
      script.id = `jsonld-schema-${index}`;
      script.textContent = JSON.stringify(schemaObj, null, 2);
      document.head.appendChild(script);
    });

    return () => {
      // Cleanup injected JSON-LD scripts on unmount if needed
      const currentScripts = document.querySelectorAll('script[data-seo-jsonld="true"]');
      currentScripts.forEach((s) => s.remove());
    };
  }, [seo]);

  return null; // Head elements are manipulated via DOM effect
};
