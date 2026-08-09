import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { glossaryRegistry } from '../registry/GlossaryRegistry';
import { toolRegistry } from '../registry/ToolRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQSection } from '../components/common/FAQSection';
import { BookOpen, ArrowRight, Lightbulb, Calculator } from 'lucide-react';

export const GlossaryPage: React.FC = () => {
  const { termSlug } = useParams<{ termSlug?: string }>();
  const terms = glossaryRegistry.getAll();

  if (termSlug) {
    const term = glossaryRegistry.getBySlug(termSlug);
    if (!term) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-bold">Glossary Term Not Found</h1>
          <Link to="/glossary" className="text-blue-600 hover:underline">
            Back to Glossary Index
          </Link>
        </div>
      );
    }

    const linkedTools = term.relatedToolIds
      .map((id) => toolRegistry.getTool(id))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));

    const seoPackage = seoRegistry.generatePageSEOPackage(
      `${term.term} - Academic Glossary Definition & Formula`,
      term.shortDefinition,
      `/glossary/${term.slug}`
    );

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <SEOHead metadata={seoPackage} />

        <Breadcrumbs
          items={[
            { label: 'Glossary', url: '/glossary' },
            { label: term.term },
          ]}
        />

        <div className="space-y-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <BookOpen className="w-4 h-4" /> Academic & EdTech Glossary
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            {term.term}
          </h1>

          <div className="p-6 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 rounded-3xl space-y-2">
            <h3 className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider">
              Quick Definition
            </h3>
            <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
              {term.shortDefinition}
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Detailed Academic Explanation</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {term.fullDefinition}
            </p>

            {term.formula && (
              <div className="p-5 bg-slate-900 text-amber-400 font-mono text-sm rounded-2xl border border-slate-800 space-y-1">
                <div className="text-[10px] uppercase font-sans tracking-widest text-slate-400 font-bold">Mathematical Formula</div>
                <div>{term.formula}</div>
              </div>
            )}

            {term.exampleUsage && (
              <div className="p-5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1 text-xs">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-500" /> Real-World Student Example
                </div>
                <p className="text-slate-600 dark:text-slate-300">{term.exampleUsage}</p>
              </div>
            )}
          </div>

          {/* Related Calculator & Study Tools */}
          {linkedTools.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calculator className="w-5 h-5 text-blue-600" /> Interactive Tools for {term.term}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {linkedTools.map((t) => (
                  <Link
                    key={t.config.id}
                    to={`/tool/${t.config.slug}`}
                    className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-blue-500 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                        {t.config.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                        {t.config.shortDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {term.faqs && <FAQSection title={`Frequently Asked Questions: ${term.term}`} items={term.faqs} />}
        </div>
      </div>
    );
  }

  // Glossary Index
  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Academic & EdTech Glossary - Defined Student Terms & Formulas',
    'Comprehensive student dictionary defining Cumulative GPA, Weighted Credit Hours, Pomodoro Focus Cycles, Active Recall, OCR, and Latex BibTeX terms.',
    '/glossary'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Glossary' }]} />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <BookOpen className="w-4 h-4" /> Academic Dictionary
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Student & EdTech Term Glossary
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Clear definitions, mathematical formulas, and real-world examples for essential academic grading metrics, study techniques, and document processing terms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {terms.map((term) => (
          <Link
            key={term.id}
            to={`/glossary/${term.slug}`}
            className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl hover:border-blue-500 transition-all space-y-3 group shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                {term.term}
              </h3>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {term.shortDefinition}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
