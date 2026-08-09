import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import { RelatedToolSuggestion } from '../types';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { internalLinkingEngine } from '../engine/InternalLinkingEngine';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQSection } from '../components/common/FAQSection';
import { RelatedToolsWidget } from '../components/seo/RelatedToolsWidget';
import { ReadingProgressBar } from '../components/blog/ReadingProgressBar';
import { ArticleHero } from '../components/blog/ArticleHero';
import { TableOfContents } from '../components/blog/TableOfContents';
import { AuthorBox } from '../components/blog/AuthorBox';
import { CommentsArchitecture } from '../components/blog/CommentsArchitecture';
import { NewsletterBox } from '../components/blog/NewsletterBox';
import { HighConvertingCTA } from '../components/blog/HighConvertingCTA';
import { ArrowRight, BookOpen, ExternalLink, Tag } from 'lucide-react';
import { toolRegistry } from '../registry/ToolRegistry';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = blogRegistry.getArticle(slug || '');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Article Not Found</h1>
        <p className="text-sm text-slate-500">
          The requested guide or article "{slug}" could not be located in our editorial database.
        </p>
        <Link to="/blog" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold">
          Back to Academic Guides
        </Link>
      </div>
    );
  }

  // Generate SEO Package
  const seoPackage = seoRegistry.generateArticleSEOPackage(article);

  // Contextual Internal Cross-links
  const internalLinks = internalLinkingEngine.generateInternalLinksForArticle(article, 4);

  // Related Tools Configs
  const relatedToolSuggestions: RelatedToolSuggestion[] = (article.relatedToolIds || [])
    .map((id) => toolRegistry.getTool(id)?.config)
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({
      toolId: c.id,
      slug: c.slug,
      name: c.name,
      category: c.category,
      shortDescription: c.shortDescription,
      relevanceScore: 0.95,
      matchingTags: c.tags || [],
      suggestedAnchorText: c.name,
    }));

  // Related Articles
  const relatedArticles = blogRegistry.getRelatedArticles(article, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative">
      <ReadingProgressBar />
      <SEOHead metadata={seoPackage} />

      {/* Breadcrumbs */}
      <Breadcrumbs items={seoPackage.breadcrumbs} />

      {/* Article Hero Banner */}
      <ArticleHero article={article} />

      {/* Main Grid Layout: Article Content + Sticky Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Editorial Content Column */}
        <main className="lg:col-span-8 space-y-8">
          {/* Article Markdown Body */}
          <article className="prose dark:prose-invert max-w-none prose-slate prose-headings:font-black prose-headings:tracking-tight prose-a:text-blue-600 prose-a:font-bold hover:prose-a:underline prose-img:rounded-2xl prose-pre:bg-slate-950 prose-pre:rounded-2xl">
            <Markdown
              components={{
                h2: ({ node, ...props }) => {
                  const text = String(props.children);
                  const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                  return <h2 id={id} className="scroll-mt-24 text-2xl font-black text-slate-900 dark:text-slate-100 mt-8 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">{props.children}</h2>;
                },
                h3: ({ node, ...props }) => {
                  const text = String(props.children);
                  const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                  return <h3 id={id} className="scroll-mt-24 text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-6 mb-3">{props.children}</h3>;
                },
              }}
            >
              {article.content}
            </Markdown>
          </article>

          {/* Article Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1 mr-2">
              <Tag className="w-3.5 h-3.5" /> Tags:
            </span>
            {article.tags.map((tag) => (
              <Link
                key={tag}
                to={`/blog/tag/${tag}`}
                className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-300 hover:text-blue-600 text-xs font-semibold transition"
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* Contextual Internal Link Hub */}
          {internalLinks.length > 0 && (
            <div className="p-6 rounded-3xl bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-900/40 space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                <ExternalLink className="w-3.5 h-3.5 text-blue-600" /> Recommended Contextual Resources
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {internalLinks.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.url}
                    className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-200/60 dark:border-blue-800/60 hover:border-blue-500 transition group block shadow-xs"
                  >
                    <div className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-blue-600 flex items-center justify-between">
                      <span>{link.label}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:translate-x-1 transition" />
                    </div>
                    {link.description && (
                      <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{link.description}</p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* High Converting Tool CTA */}
          <HighConvertingCTA toolId={article.relatedToolIds?.[0]} category={article.category} />

          {/* FAQ Section */}
          {article.faqs && article.faqs.length > 0 && (
            <FAQSection title="Article FAQs" items={article.faqs} />
          )}

          {/* Author Box */}
          <AuthorBox author={article.author} />

          {/* Academic Discussion / Comments Architecture */}
          <CommentsArchitecture articleId={article.id} initialComments={article.comments} />

          {/* Weekly High-Yield Newsletter Box */}
          <NewsletterBox />
        </main>

        {/* Sticky Sidebar Column */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Table of Contents Widget */}
          {article.toc && article.toc.length > 0 && (
            <TableOfContents items={article.toc} />
          )}

          {/* Related Tools Widget */}
          {relatedToolSuggestions.length > 0 && (
            <RelatedToolsWidget currentToolId={article.id} suggestions={relatedToolSuggestions} />
          )}

          {/* Related Articles Box */}
          {relatedArticles.length > 0 && (
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-slate-100 flex items-center gap-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
                <BookOpen className="w-4 h-4 text-blue-600" /> Further Reading
              </h4>
              <div className="space-y-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/blog/${rel.slug}`}
                    className="block p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition space-y-1 group border border-slate-100 dark:border-slate-800/60"
                  >
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                      {rel.category}
                    </span>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 leading-snug line-clamp-2">
                      {rel.title}
                    </h5>
                    <span className="text-[10px] text-slate-400 block">{rel.readTime}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
