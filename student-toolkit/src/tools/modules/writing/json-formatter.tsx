import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const jsonFormatterSpec: WritingToolSpec = {
  id: 'json-formatter',
  slug: 'json-formatter',
  name: 'JSON Formatter, Validator & Beautifier',
  category: 'writing-tools',
  shortDescription: 'Format, validate syntax, beautify, or minify JSON data strings with line error detection.',
  iconName: 'Braces',
  badges: ['Syntax Validation', '2/4 Spaces Indent'],
  mode: 'json-formatter',
  defaultText: '{"student":{"name":"Alex","major":"Computer Science","courses":["CS101","MATH201"],"gpa":3.8}}',
  options: [
    {
      id: 'indent',
      label: 'Indentation Spaces',
      type: 'select',
      defaultValue: '2',
      options: [
        { label: '2 Spaces (Standard)', value: '2' },
        { label: '4 Spaces (Expanded)', value: '4' },
        { label: 'Minified (Compact)', value: '0' },
      ],
    },
  ],
  seoKeywords: ['json formatter', 'json validator', 'beautify json', 'json pretty print'],
  faqs: [
    {
      question: 'How does syntax error validation work?',
      answer: 'If the JSON string contains unclosed quotes or invalid commas, the validator reports the precise parsing error message.',
    },
  ],
};

const JsonFormatterPage: React.FC = () => {
  const tool = toolRegistry.getTool('json-formatter')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={jsonFormatterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: jsonFormatterSpec.id,
    slug: jsonFormatterSpec.slug,
    name: jsonFormatterSpec.name,
    shortDescription: jsonFormatterSpec.shortDescription,
    category: jsonFormatterSpec.category,
    iconName: jsonFormatterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: jsonFormatterSpec.badges,
    isPopular: true,
    estimatedTime: 'Instant',
    features: ['JSON syntax validation', 'Custom indentation settings', 'Minify and beautify controls'],
    tags: jsonFormatterSpec.seoKeywords,
    seo: {
      title: 'Free JSON Formatter & Validator Online - Beautify JSON',
      metaDescription: 'Format, validate, beautify, and minify JSON data online with instant line error reporting.',
      keywords: jsonFormatterSpec.seoKeywords,
      faqItems: jsonFormatterSpec.faqs,
    },
  },
  {},
  JsonFormatterPage
);
