import React, { useState } from 'react';
import { templateRegistry } from '../registry/TemplateRegistry';
import { DigitalTemplate } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { seoRegistry } from '../registry/SEORegistry';
import { Download, Star, Tag, FileText, CheckCircle2, Sparkles } from 'lucide-react';

export const TemplateMarketplacePage: React.FC = () => {
  const templates = templateRegistry.getAll();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { addDownload } = useAuth();
  const { toast } = useToast();

  const filtered = selectedCategory === 'all'
    ? templates
    : templates.filter((t) => t.category === selectedCategory);

  const handleDownload = (tmpl: DigitalTemplate) => {
    addDownload({
      fileName: `${tmpl.slug}.${tmpl.category === 'pdf' ? 'pdf' : tmpl.category === 'excel' ? 'xlsx' : 'zip'}`,
      fileType: tmpl.fileType,
      fileSize: '1.2 MB',
      toolId: tmpl.id,
      toolName: tmpl.title,
    });
    toast.success(`Downloaded ${tmpl.title}!`, 'Your download has started and is stored in your account history.');
  };

  const seoPackage = seoRegistry.generatePageSEOPackage(
    'Digital Study Templates & Marketplace - Free Notion, LaTeX & Excel Downloads',
    'Free student templates including Notion Academic OS, LaTeX IEEE research paper starters, automated GPA Excel spreadsheets, and Cornell PDF note kits.',
    '/templates'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs items={[{ label: 'Digital Template Marketplace' }]} />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <Sparkles className="w-4 h-4" /> Free Student Digital Downloads
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Academic Templates & Student Workspaces
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Pre-built Notion workspaces, LaTeX paper starters, automated Excel grade spreadsheets, and printable PDF study guides.
        </p>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 pt-2">
          {['all', 'notion', 'latex', 'excel', 'anki', 'pdf'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all uppercase tracking-wider ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((tmpl) => (
          <div
            key={tmpl.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={tmpl.previewImageUrl}
                  alt={tmpl.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-amber-500/30">
                  {tmpl.category}
                </span>
                <span className="absolute bottom-3 right-3 bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                  100% FREE
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> {tmpl.fileType}
                  </span>
                  <div className="flex items-center gap-1 font-medium text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{tmpl.rating}</span>
                    <span className="text-slate-400 text-[10px]">({tmpl.downloadsCount.toLocaleString()} downloads)</span>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  {tmpl.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tmpl.description}
                </p>

                <ul className="space-y-1.5 pt-2 text-xs text-slate-600 dark:text-slate-400">
                  {tmpl.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => handleDownload(tmpl)}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" /> Instant Free Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
