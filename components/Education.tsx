'use client';

import { GraduationCap } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const EDUCATION = [
  {
    degree: 'Master of Science in Artificial Intelligence & Machine Learning (MSc AIML)',
    institution: 'Gujarat University, Ahmedabad',
    status: 'Currently Pursuing',
    highlight: 'MSc AIML Student',
    description:
      'Pursuing postgraduate studies in Artificial Intelligence and Machine Learning, deepening expertise in statistical modeling, deep learning, natural language processing, and production ML systems.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Undergraduate Degree',
    status: 'Graduate',
    highlight: 'CGPA: 8.1 / 10',
    description:
      'Focused on computer science fundamentals, programming, mathematics, and data structures. Built end-to-end machine learning and data science projects alongside coursework.',
  },
];

export default function Education() {
  const ref = useScrollReveal();

  return (
    <section id="education" className="section-padding bg-slate-50 dark:bg-navy border-t border-slate-200/80 dark:border-slate-800">
      <div className="container-custom">
        <div className="text-center mb-12 reveal" ref={ref}>
          <h2 className="section-title">Education</h2>
          <div className="w-14 h-1 bg-brand-blue dark:bg-blue-500 rounded-full mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto">
            Academic background in Computer Applications, Artificial Intelligence, and Machine Learning.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative pl-6 border-l-2 border-blue-200 dark:border-slate-700 space-y-8">
            {EDUCATION.map((item) => (
              <div key={item.degree} className="relative reveal">
                <div className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-brand-blue dark:bg-blue-400 border-2 border-white dark:border-navy" />
                <div className="bg-white dark:bg-navy-mid rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:border-blue-300 dark:hover:border-blue-800 transition-colors duration-200">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap size={20} className="text-brand-blue dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-snug">
                          {item.degree}
                        </h3>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-brand-blue dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/60 px-2.5 py-1 rounded-full">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-brand-blue dark:text-blue-400 font-semibold text-sm mb-2">
                    {item.highlight}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
