import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const markdownConverterSpec: WritingToolSpec = {
  id: 'markdown-converter',
  slug: 'markdown-converter',
  name: 'Markdown to HTML & Text Converter',
  category: 'writing-tools',
  shortDescription: 'Format and preview Markdown syntax into clean HTML or plain text notes.',
  iconName: 'FileCode',
  badges: ['MD to HTML', 'Live Preview'],
  mode: 'markdown-converter',
  defaultText: "# Research Report\n\n## Abstract\n- **Objective:** Evaluate AI in higher education.\n- **Method:** Qualitative surveys.\n\n```python\nprint('Hello Student Toolkit')\n```",
  seoKeywords: ['markdown converter', 'markdown to html', 'md editor', 'markdown previewer'],
  faqs: [
    {
      question: 'Can I export the converted file?',
      answer: 'Yes! Download as a .md or .html file with one click.',
    },
  ],
};

const MarkdownConverterPage: React.FC = () => {
  const tool = toolRegistry.getTool('markdown-converter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={markdownConverterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: markdownConverterSpec.id,
    slug: markdownConverterSpec.slug,
    name: markdownConverterSpec.name,
    shortDescription: markdownConverterSpec.shortDescription,
    category: markdownConverterSpec.category,
    iconName: markdownConverterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: markdownConverterSpec.badges,
    estimatedTime: 'Instant',
    features: ['Markdown syntax formatting', 'HTML code generation', 'Export to .md and .html'],
    tags: markdownConverterSpec.seoKeywords,
    seo: {
      title: 'Free Markdown Converter & HTML Generator Online',
      metaDescription: 'Convert Markdown to clean HTML code or plain text instantly in your browser.',
      keywords: markdownConverterSpec.seoKeywords,
      faqItems: markdownConverterSpec.faqs,
    },
  },
  {},
  MarkdownConverterPage
);
