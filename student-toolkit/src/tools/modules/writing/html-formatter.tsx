import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const htmlFormatterSpec: WritingToolSpec = {
  id: 'html-formatter',
  slug: 'html-formatter',
  name: 'HTML Beautifier & Formatter',
  category: 'writing-tools',
  shortDescription: 'Beautify messy HTML code with clean line indents and tag syntax highlighting.',
  iconName: 'Code',
  badges: ['Beautifier', 'Indent Controls'],
  mode: 'html-formatter',
  defaultText: '<article class="essay"><h1>Title</h1><p>First paragraph text.</p><ul><li>Item 1</li><li>Item 2</li></ul></article>',
  seoKeywords: ['html formatter', 'html beautifier', 'format html online', 'pretty print html'],
  faqs: [
    {
      question: 'Is HTML validation included?',
      answer: 'Yes! Unclosed or mismatched tags are flagged automatically.',
    },
  ],
};

const HtmlFormatterPage: React.FC = () => {
  const tool = toolRegistry.getTool('html-formatter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={htmlFormatterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: htmlFormatterSpec.id,
    slug: htmlFormatterSpec.slug,
    name: htmlFormatterSpec.name,
    shortDescription: htmlFormatterSpec.shortDescription,
    category: htmlFormatterSpec.category,
    iconName: htmlFormatterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: htmlFormatterSpec.badges,
    estimatedTime: 'Instant',
    features: ['HTML beautifying', 'Tag indentation', 'Code preview and download'],
    tags: htmlFormatterSpec.seoKeywords,
    seo: {
      title: 'Free HTML Formatter & Code Beautifier Online',
      metaDescription: 'Format and beautify HTML code with clean indents and syntax validation.',
      keywords: htmlFormatterSpec.seoKeywords,
      faqItems: htmlFormatterSpec.faqs,
    },
  },
  {},
  HtmlFormatterPage
);
