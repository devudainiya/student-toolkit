import React from 'react';
import { Card } from './Card';
import { Heading2, LeadText } from './Typography';
import { Star, Quote } from 'lucide-react';

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  school: string;
  avatarUrl?: string;
  rating?: number;
}

export const Testimonial: React.FC<{ items?: TestimonialItem[] }> = ({
  items = [
    {
      id: 't1',
      quote: 'Student Toolkit saved me during midterms. The College GPA Calculator and AI Essay Outliner kept my grades top-notch.',
      name: 'Sophia Chen',
      role: 'Computer Science Major',
      school: 'Stanford University',
      rating: 5,
    },
    {
      id: 't2',
      quote: 'The PDF merger and compression tools are instant and fast. Having 250+ tools in one clean interface is incredible.',
      name: 'Marcus Vance',
      role: 'Pre-Med Student',
      school: 'Harvard University',
      rating: 5,
    },
    {
      id: 't3',
      quote: 'Clean design, fast AI generation, no intrusive ad popups. It feels like an Apple product built specifically for college students.',
      name: 'Elena Rostova',
      role: 'Economics Senior',
      school: 'Columbia University',
      rating: 5,
    },
  ],
}) => {
  return (
    <section className="py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Heading2>Loved by Students Nationwide</Heading2>
        <LeadText>See what students from top universities are saying about Student Toolkit.</LeadText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} variant="hoverable" className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: item.rating || 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "{item.quote}"
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-linear-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold font-mono">
                {item.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{item.name}</h4>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {item.role} • <span className="font-semibold text-indigo-500">{item.school}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
