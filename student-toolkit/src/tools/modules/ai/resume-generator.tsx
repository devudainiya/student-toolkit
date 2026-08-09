import React from 'react';
import { toolRegistry } from '../../core/ToolRegistry';
import { ToolLayout } from '../../../layouts/ToolLayout';
import { UniversalAiTool } from '../../../components/ai/UniversalAiTool';
import { AiToolSpec } from '../../../engine/ai/types';

export const resumeGeneratorSpec: AiToolSpec = {
  id: 'resume-generator',
  slug: 'resume-generator',
  name: 'AI Student Resume Builder',
  category: 'ai-tools',
  shortDescription: 'Format ATS-friendly student resumes with action verbs, quantifiable achievements, and core skills.',
  iconName: 'FileText',
  badges: ['ATS Optimized', 'Action Verbs'],
  systemInstruction:
    'You are a career development recruiter. Format an ATS-compliant, professional resume for a student or fresh graduate. Use strong action verbs (e.g. Orchestrated, Engineered, Spearheaded), quantify metrics where possible, and group skills into clean technical and interpersonal sections.',
  userPromptTemplate:
    'Generate an ATS resume for: {fullName}.\nTarget Job Role: {targetRole}\nEducation & Major: {education}\nWork Experience / Internships:\n"{experience}"\nKey Skills: {skills}',
  inputs: [
    {
      id: 'fullName',
      label: 'Full Name',
      type: 'text',
      placeholder: 'e.g. Alex Rivera',
      required: true,
    },
    {
      id: 'targetRole',
      label: 'Target Job / Internship Title',
      type: 'text',
      placeholder: 'e.g. Software Engineer Intern / Marketing Associate',
      required: true,
    },
    {
      id: 'education',
      label: 'University & Major',
      type: 'text',
      placeholder: 'e.g. B.S. in Computer Science, Stanford University (2025)',
      required: true,
    },
    {
      id: 'experience',
      label: 'Experience & Project Descriptions',
      type: 'textarea',
      placeholder: 'List past internships, volunteer work, or university projects...',
      required: true,
    },
    {
      id: 'skills',
      label: 'Technical & Professional Skills',
      type: 'text',
      placeholder: 'e.g. Python, React, Data Analysis, Git, Public Speaking',
    },
  ],
  seoKeywords: ['resume generator', 'ai student resume builder', 'ats friendly resume maker'],
  faqs: [
    {
      question: 'Is the resume ATS compatible?',
      answer: 'Yes! The layout avoids complex tables and uses standard keywords recognized by Applicant Tracking Systems.',
    },
  ],
};

const ResumeGeneratorPage: React.FC = () => {
  const tool = toolRegistry.getTool('resume-generator')!;
  return (
    <ToolLayout tool={tool}>
      <UniversalAiTool spec={resumeGeneratorSpec} />
    </ToolLayout>
  );
};

toolRegistry.register(
  {
    id: resumeGeneratorSpec.id,
    slug: resumeGeneratorSpec.slug,
    name: resumeGeneratorSpec.name,
    shortDescription: resumeGeneratorSpec.shortDescription,
    category: resumeGeneratorSpec.category,
    iconName: resumeGeneratorSpec.iconName,
    version: '2.0.0',
    author: 'Student Toolkit Team',
    status: 'active',
    badges: resumeGeneratorSpec.badges,
    isPopular: true,
    estimatedTime: '3 sec',
    features: ['ATS optimization', 'Action verb bullet points', 'Export to PDF and TXT'],
    tags: resumeGeneratorSpec.seoKeywords,
    seo: {
      title: 'Free AI Student Resume Builder - ATS Compatible',
      metaDescription: 'Create professional ATS-friendly student resumes using AI. Highlight achievements and skills.',
      keywords: resumeGeneratorSpec.seoKeywords,
      faqItems: resumeGeneratorSpec.faqs,
    },
  },
  {},
  ResumeGeneratorPage
);
