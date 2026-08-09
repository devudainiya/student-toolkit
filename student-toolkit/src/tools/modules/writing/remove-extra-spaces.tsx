import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalWritingTool } from '../../../components/writing/UniversalWritingTool';
import { WritingToolSpec } from '../../../engine/writing/types';

export const removeExtraSpacesSpec: WritingToolSpec = {
  id: 'remove-extra-spaces',
  slug: 'remove-extra-spaces',
  name: 'Extra Space & Blank Line Cleaner',
  category: 'writing-tools',
  shortDescription: 'Clean double spaces, tab indentations, trailing whitespace, and excessive empty lines.',
  iconName: 'Space',
  badges: ['Clean Spaces', 'Trim Empty Lines'],
  mode: 'remove-extra-spaces',
  defaultText: "This   sentence  has    too   many   spaces   between   words.\n\n\nAnd   multiple   empty   blank   lines.",
  seoKeywords: ['remove extra spaces', 'clean spaces', 'remove double spaces', 'trim whitespace'],
  faqs: [
    {
      question: 'How does it handle consecutive blank lines?',
      answer: 'It collapses multiple consecutive blank lines into single clean line breaks.',
    },
  ],
};

const RemoveExtraSpacesPage: React.FC = () => {
  const tool = toolRegistry.getTool('remove-extra-spaces')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalWritingTool spec={removeExtraSpacesSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: removeExtraSpacesSpec.id,
    slug: removeExtraSpacesSpec.slug,
    name: removeExtraSpacesSpec.name,
    shortDescription: removeExtraSpacesSpec.shortDescription,
    category: removeExtraSpacesSpec.category,
    iconName: removeExtraSpacesSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: removeExtraSpacesSpec.badges,
    estimatedTime: 'Instant',
    features: ['Double space removal', 'Tab cleaning', 'Trailing space stripping'],
    tags: removeExtraSpacesSpec.seoKeywords,
    seo: {
      title: 'Free Extra Space Cleaner - Remove Multiple Spaces & Lines',
      metaDescription: 'Remove double spaces, tabs, and excess blank lines from your text automatically.',
      keywords: removeExtraSpacesSpec.seoKeywords,
      faqItems: removeExtraSpacesSpec.faqs,
    },
  },
  {},
  RemoveExtraSpacesPage
);
