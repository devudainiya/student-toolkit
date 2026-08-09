import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const coverLetterSpec: AiToolSpec = {
  id: 'cover-letter-generator',
  slug: 'cover-letter-generator',
  name: 'AI Cover Letter Generator',
  category: 'ai-tools',
  shortDescription: 'Tailor compelling cover letters matched directly to job descriptions and company culture.',
  iconName: 'FileText',
  badges: ['Job Matched', 'Professional Format'],
  systemInstruction:
    'You are a senior career advisor. Write a persuasive, tailored cover letter aligning the candidates qualifications with the target job requirements. Maintain a confident, professional tone with clean business letter formatting.',
  userPromptTemplate:
    'Write a cover letter for candidate: {fullName}.\nApplying for Role: {jobTitle} at {companyName}.\n\nJob Description / Key Requirements:\n"{jobDesc}"\n\nCandidate Qualifications & Background:\n"{background}"',
  inputs: [
    {
      id: 'fullName',
      label: 'Your Full Name',
      type: 'text',
      placeholder: 'e.g. Jordan Smith',
      required: true,
    },
    {
      id: 'jobTitle',
      label: 'Target Job Title',
      type: 'text',
      placeholder: 'e.g. UX Designer Intern',
      required: true,
    },
    {
      id: 'companyName',
      label: 'Company / Organization Name',
      type: 'text',
      placeholder: 'e.g. Google / Spotify',
      required: true,
    },
    {
      id: 'jobDesc',
      label: 'Job Description Excerpt',
      type: 'textarea',
      placeholder: 'Paste key requirements or job posting bullet points...',
      required: true,
    },
    {
      id: 'background',
      label: 'Your Relevant Skills & Projects',
      type: 'textarea',
      placeholder: 'Highlight relevant coursework, projects, or achievements...',
      required: true,
    },
  ],
  seoKeywords: ['cover letter generator', 'ai cover letter writer', 'job application cover letter'],
  faqs: [
    {
      question: 'How does it tailor the letter to the job?',
      answer: 'It matches key verbs and technical skills from the job description with your background experience.',
    },
  ],
};

const CoverLetterGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('cover-letter-generator')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={coverLetterSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: coverLetterSpec.id,
    slug: coverLetterSpec.slug,
    name: coverLetterSpec.name,
    shortDescription: coverLetterSpec.shortDescription,
    category: coverLetterSpec.category,
    iconName: coverLetterSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: coverLetterSpec.badges,
    isPopular: true,
    estimatedTime: '3 sec',
    features: ['Job-description matching', 'Business letter formatting', 'Export to PDF and TXT'],
    tags: coverLetterSpec.seoKeywords,
    seo: {
      title: 'Free AI Cover Letter Generator - Tailor Job Applications',
      metaDescription: 'Generate tailored cover letters online using AI. Match job descriptions instantly.',
      keywords: coverLetterSpec.seoKeywords,
      faqItems: coverLetterSpec.faqs,
    },
  },
  {},
  CoverLetterGeneratorPage
);
