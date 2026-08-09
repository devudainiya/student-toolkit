import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogRegistry } from '../registry/BlogRegistry';
import { seoRegistry } from '../registry/SEORegistry';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SEOHead } from '../components/common/SEOHead';
import { Clock, ArrowRight, Twitter, Github, Linkedin, BookOpen } from 'lucide-react';

export const BlogAuthorPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const author = blogRegistry.getAuthor(slug || '');
  const articles = blogRegistry.getArticlesByAuthor(slug || '');

  if (!author) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100">Author Not Found</h1>
        <Link to="/blog" className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold">
          Back to Blog
        </Link>
      </div>
    );
  }

  const seoPackage = seoRegistry.generatePageSEOPackage(
    `${author.name} - Author Profile`,
    author.bio,
    `/blog/author/${author.slug}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead metadata={seoPackage} />

      <Breadcrumbs
        items={[
          { label: 'Blog', url: '/blog' },
          { label: `Author: ${author.name}` },
        ]}
      />

      {/* Author Header */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <img
          src={author.avatar}
          alt={author.name}
          className="w-24 h-24 rounded-3xl object-cover ring-4 ring-blue-500/20 shadow-lg"
        />

        <div className="space-y-3 flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
                {author.name}
              </h1>
              <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
                {author.role}
              </p>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-2">
              {author.twitterUrl && (
                <a href={author.twitterUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-sky-500 transition">
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {author.githubUrl && (
                <a href={author.githubUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-white transition">
                  <Github className="w-4 h-4" />
                </a>
              )}
              {author.linkedinUrl && (
                <a href={author.linkedinUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 transition">
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {author.bio}
          </p>
        </div>
      </div>

      {/* Author's Articles Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" /> Articles Published by {author.name} ({articles.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xs hover:shadow-xl transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-md">
                  {article.category}
                </span>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                  {article.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {article.readTime}
                </span>
                <Link
                  to={`/blog/${article.slug}`}
                  className="text-blue-600 font-bold flex items-center gap-1"
                >
                  Read <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
