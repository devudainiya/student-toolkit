import { DigitalTemplate } from '../types';

export class TemplateRegistryEngine {
  private templates: DigitalTemplate[] = [
    {
      id: 'tmpl-notion-academic-hub',
      title: 'Ultimate Notion Academic OS (2026 Edition)',
      slug: 'notion-academic-os',
      category: 'notion',
      description: 'Comprehensive Notion template featuring automated semester GPA calculators, assignment kanban boards, exam revision schedules, and active recall databases.',
      price: 0,
      fileType: 'Notion Template Link',
      downloadsCount: 14250,
      rating: 4.9,
      previewImageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&auto=format&fit=crop&q=80',
      downloadUrl: 'https://notion.so/templates/academic-os',
      features: [
        'Automated Target CGPA Calculator',
        'Assignment Deadlines Calendar',
        'Spaced Repetition Flashcard Hub',
        'Syllabus & Lecture Note Archiver',
      ],
      tags: ['notion', 'productivity', 'gpa', 'study-planner'],
    },
    {
      id: 'tmpl-latex-thesis',
      title: 'University IEEE/APA Research Paper LaTeX Starter',
      slug: 'latex-research-paper-template',
      category: 'latex',
      description: 'Overleaf and TeX Live compatible template pre-configured with IEEE bibliography styles, figure captions, mathematical proof blocks, and automatic page numbering.',
      price: 0,
      fileType: 'ZIP Archive (.tex & .bib)',
      downloadsCount: 8900,
      rating: 4.8,
      previewImageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80',
      downloadUrl: '#download-latex-zip',
      features: [
        'Pre-formatted IEEE & APA 7th Edition Styles',
        'Automatic BibTeX Citation Engine',
        'Vector Diagram Code Snippets',
        'Custom Header & Subheader Macros',
      ],
      tags: ['latex', 'research', 'thesis', 'stem'],
    },
    {
      id: 'tmpl-excel-gpa',
      title: 'Automated 4-Year College GPA & Honors Tracker',
      slug: 'excel-gpa-calculator-spreadsheet',
      category: 'excel',
      description: 'Professional Excel & Google Sheets template with multi-semester credit weighting, projected honor roll targets, grade curve simulations, and visual progress charts.',
      price: 0,
      fileType: 'XLSX / Google Sheets',
      downloadsCount: 22100,
      rating: 4.95,
      previewImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
      downloadUrl: '#download-excel-gpa',
      features: [
        'Weighted & Unweighted Grade System',
        'Course Minimum Score Calculator',
        'Visual Bar Charts & Trend Lines',
        'Customizable Letter Grade Thresholds',
      ],
      tags: ['excel', 'gpa', 'calculator', 'sheets'],
    },
    {
      id: 'tmpl-anki-stem',
      title: 'Anki Pro STEM & Med-School Anki Flashcard Decks',
      slug: 'anki-stem-master-deck',
      category: 'anki',
      description: 'Pre-made Anki flashcard package containing 1,200+ essential concepts in Calculus, Physics, Organic Chemistry, and Biology with Cloze deletion prompts.',
      price: 0,
      fileType: '.apkg File',
      downloadsCount: 11400,
      rating: 4.85,
      previewImageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=80',
      downloadUrl: '#download-anki-deck',
      features: [
        'Smart Spaced Repetition Scheduling',
        'High-Resolution Diagrams & Equations',
        'Categorized Tagging Hierarchy',
        'Cloze Deletion & Image Occlusion Cards',
      ],
      tags: ['anki', 'flashcards', 'med-school', 'stem'],
    },
    {
      id: 'tmpl-cornell-notes',
      title: 'Cornell Method Lecture Note-Taking PDF Kit',
      slug: 'cornell-note-taking-pdf-printable',
      category: 'pdf',
      description: 'Printable and GoodNotes/Notability compatible PDF notebook pages designed with the proven Cornell 3-section layout (Cues, Notes, Summary).',
      price: 0,
      fileType: 'Printable Vector PDF',
      downloadsCount: 19800,
      rating: 4.9,
      previewImageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
      downloadUrl: '#download-cornell-pdf',
      features: [
        'Standard Letter & A4 Vector Dimensions',
        'Lined, Grid, and Dot-Matrix Options',
        'GoodNotes Hyperlinked Index Page',
        'Dark Mode & Eye-Safe Off-White Paper Options',
      ],
      tags: ['pdf', 'cornell-notes', 'goodnotes', 'study-sheets'],
    },
  ];

  public getAll(): DigitalTemplate[] {
    return this.templates;
  }

  public getBySlug(slug: string): DigitalTemplate | undefined {
    return this.templates.find((t) => t.slug === slug);
  }

  public getByCategory(cat: DigitalTemplate['category']): DigitalTemplate[] {
    return this.templates.filter((t) => t.category === cat);
  }
}

export const templateRegistry = new TemplateRegistryEngine();
