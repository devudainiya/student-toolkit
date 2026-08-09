import React from 'react';
import { Link } from 'react-router-dom';
import { Author } from '../../types';
import { Twitter, Github, Linkedin, ArrowRight } from 'lucide-react';

interface AuthorBoxProps {
  author: Author;
}

export const AuthorBox: React.FC<AuthorBoxProps> = ({ author }) => {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-5">
      <img
        src={author.avatar}
        alt={author.name}
        className="w-16 h-16 rounded-2xl object-cover shrink-0 ring-2 ring-blue-500/20 shadow-md"
      />

      <div className="space-y-2 flex-1">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              {author.name}
            </h4>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-bold">
              {author.role}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {author.twitterUrl && (
              <a href={author.twitterUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-sky-500 text-slate-500 transition">
                <Twitter className="w-3.5 h-3.5" />
              </a>
            )}
            {author.githubUrl && (
              <a href={author.githubUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-slate-900 dark:hover:text-white text-slate-500 transition">
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {author.linkedinUrl && (
              <a href={author.linkedinUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-blue-600 text-slate-500 transition">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {author.bio}
        </p>

        <div className="pt-1">
          <Link
            to={`/blog/author/${author.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            View all articles by {author.name} <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};
