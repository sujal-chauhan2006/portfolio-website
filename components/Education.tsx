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
    <section id="education" className="section-padding bg-slate-50 dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800">
      <div className="container-custom">
        <div className="text-center mb-12 reveal" ref={ref}>
          <h2 className="section-title">Education</h2>
          <div className="w-12 h-0.5 bg-brand-blue dark:bg-slate-500 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto">
            Academic background in Computer Applications, Artificial Intelligence, and Machine Learning.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative pl-6 border-l-2 border-slate-300 dark:border-slate-700 space-y-8">
            {EDUCATION.map((item) => (
              <div key={item.degree} className="relative reveal">
                <div className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-brand-blue dark:bg-slate-300 border-2 border-white dark:border-[#0F172A]" />
                <div className="bg-white dark:bg-navy-mid rounded-lg border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap size={20} className="text-brand-blue dark:text-slate-300 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-snug">
                          {item.degree}
                        </h3>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                          {item.institution}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-brand-blue dark:text-slate-200 font-semibold text-sm mb-2">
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

