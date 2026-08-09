import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const xmlFormatterSpec: WritingToolSpec = {
  id: 'xml-formatter',
  slug: 'xml-formatter',
  name: 'XML Formatter & Beautifier',
  category: 'writing-tools',
  shortDescription: 'Format XML documents with pretty indentation and tag alignment.',
  iconName: 'Code2',
  badges: ['Pretty Print XML', 'Tag Alignment'],
  mode: 'xml-formatter',
  defaultText: '<?xml version="1.0"?><student><name>Maria</name><degree>Engineering</degree><credits>120</credits></student>',
  options: [
    {
      id: 'indent',
      label: 'Indent Spaces',
      type: 'select',
      defaultValue: '2',
      options: [
        { label: '2 Spaces', value: '2' },
        { label: '4 Spaces', value: '4' },
      ],
    },
  ],
  seoKeywords: ['xml formatter', 'xml beautifier', 'format xml online', 'pretty print xml'],
  faqs: [
    {
      question: 'Is my XML processed locally?',
      answer: 'Yes! All XML formatting occurs 100% client-side in your browser for absolute data privacy.',
    },
  ],
};

const XmlFormatterPage: React.FC = () => {
  const tool = toolRegistry.getTool('xml-formatter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={xmlFormatterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: xmlFormatterSpec.id,
    slug: xmlFormatterSpec.slug,
    name: xmlFormatterSpec.name,
    shortDescription: xmlFormatterSpec.shortDescription,
    category: xmlFormatterSpec.category,
    iconName: xmlFormatterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: xmlFormatterSpec.badges,
    estimatedTime: 'Instant',
    features: ['Pretty print XML', 'Client-side processing', 'Clean tag indentation'],
    tags: xmlFormatterSpec.seoKeywords,
    seo: {
      title: 'Free XML Formatter & Beautifier Online',
      metaDescription: 'Format and beautify XML feeds and documents with clean indentation and tag alignment.',
      keywords: xmlFormatterSpec.seoKeywords,
      faqItems: xmlFormatterSpec.faqs,
    },
  },
  {},
  XmlFormatterPage
);
