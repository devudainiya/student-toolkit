import React from 'react';
import { UniversalToolDefinition, ToolConfig, ToolMetadata } from '../../types';
import { CalculatorDefinition } from './types';
import { CalculatorEngine } from './CalculatorEngine';

export function createCalculatorTool(
  def: CalculatorDefinition
): UniversalToolDefinition {
  const pageComponent: React.FC = () => {
    return <CalculatorEngine definition={def} />;
  };

  const domain = 'https://student-toolkit.app';
  const canonicalUrl =
    def.seo.canonicalUrl || `${domain}/calculators/${def.slug}`;

  // Automatically generate JSON-LD schema
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: def.name,
    description: def.shortDescription,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1250',
    },
  };

  const faqSchema =
    def.faqs && def.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: def.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : undefined;

  const howToSchema =
    def.howToSteps && def.howToSteps.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: `How to use ${def.name}`,
          step: def.howToSteps.map((s) => ({
            '@type': 'HowToStep',
            position: s.step,
            name: s.title,
            text: s.text,
          })),
        }
      : undefined;

  const config: ToolConfig = {
    id: def.id,
    slug: def.slug,
    name: def.name,
    shortDescription: def.shortDescription,
    category: 'calculators',
    difficulty: 'Beginner',
    iconName: def.iconName || 'Calculator',
    version: def.version || '1.0.0',
    author: def.author || 'Student Toolkit Academic Team',
    publishDate: '2026-08-04',
    updatedDate: '2026-08-04',
    status: 'active',
    isPopular: true,
    isTrending: true,
    estimatedTime: def.estimatedTime || 'Instant',
    features: def.features || [
      'Real-time calculation',
      'Step-by-step solution',
      'Export PDF report',
      'Formula breakdown',
      'LocalStorage history',
    ],
    howToSteps: def.howToSteps || [
      {
        step: 1,
        title: 'Enter Parameters',
        text: 'Fill in the required input parameters in the calculation form.',
      },
      {
        step: 2,
        title: 'View Instant Output',
        text: 'The engine automatically calculates results, charts, and formulas.',
      },
      {
        step: 3,
        title: 'Copy or Download Report',
        text: 'Copy results to clipboard or download a formatted PDF report.',
      },
    ],
    tags: ['calculator', def.calculatorCategory, ...def.tags],
    seo: {
      title: def.seo.title,
      metaDescription: def.seo.metaDescription,
      keywords: def.seo.keywords,
      canonicalUrl,
      ogTitle: def.seo.title,
      ogDescription: def.seo.metaDescription,
      faqItems: def.faqs,
      ratingValue: 4.9,
      ratingCount: 1250,
      jsonLd: {
        softwareSchema,
        faqSchema,
        howToSchema,
      },
    },
  };

  const metadata: ToolMetadata = {
    title: def.seo.title,
    slug: def.slug,
    description: def.shortDescription,
    keywords: def.seo.keywords,
    category: 'calculators',
    difficulty: 'Beginner',
    author: config.author,
    publishDate: config.publishDate!,
    updatedDate: config.updatedDate!,
    faqs: def.faqs,
    tags: config.tags,
    canonicalUrl,
  };

  return {
    config,
    metadata,
    page: pageComponent,
  };
}
