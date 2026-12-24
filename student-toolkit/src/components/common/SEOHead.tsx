import React, { useEffect } from 'react';
import { GeneratedMetadata } from '../../lib/seo';

interface SEOHeadProps {
  metadata: GeneratedMetadata;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ metadata }) => {
  useEffect(() => {
    // Use the real address of this site (works for the Render address now and your own domain later)
    const origin = window.location.origin;
    const fix = (v: string) => (v || '').split('https://studenttoolkit.app').join(origin).split('https://padhakukit.com').join(origin);
    metadata = {
      ...metadata,
      canonicalUrl: fix(metadata.canonicalUrl),
      ogUrl: fix(metadata.ogUrl),
      schemas: JSON.parse(fix(JSON.stringify(metadata.schemas || []))),
    };
    // 1. Update Title
    document.title = metadata.title;

    // Helper to update or inject meta tag
    const updateMetaTag = (nameOrProperty: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${nameOrProperty}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, nameOrProperty);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to update or inject canonical link tag
    const updateCanonical = (url: string) => {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', url);
    };

    // Standard Meta
    updateMetaTag('description', metadata.metaDescription);
    updateMetaTag('keywords', metadata.keywords);
    updateCanonical(metadata.canonicalUrl);

    // OpenGraph
    updateMetaTag('og:title', metadata.ogTitle, true);
    updateMetaTag('og:description', metadata.ogDescription, true);
    updateMetaTag('og:url', metadata.ogUrl, true);
    updateMetaTag('og:type', 'website', true);

    // Twitter
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', metadata.twitterTitle);
    updateMetaTag('twitter:description', metadata.twitterDescription);

    // Dynamic JSON-LD Schemas injection
    const existingSchemas = document.querySelectorAll('script[type="application/ld+json"]');
    existingSchemas.forEach((s) => s.remove());

    metadata.schemas.forEach((schemaData) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schemaData);
      document.head.appendChild(script);
    });
  }, [metadata]);

  return null;
};
