'use client';

import { Briefcase, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="section-padding bg-slate-50 dark:bg-navy-mid">
      <div className="container-custom">
        <div className="text-center mb-14 reveal" ref={ref}>
          <h2 className="section-title">Experience & Education</h2>
          <div className="w-16 h-1 bg-brand-blue rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Experience column */}
          <div className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                <Briefcase size={20} className="text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold text-navy dark:text-white">Experience</h3>
            </div>

            {/* Timeline */}
            <div className="relative pl-6 border-l-2 border-slate-200 dark:border-navy-light space-y-6">
              <div className="relative">
                {/* dot */}
                <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-brand-blue border-2 border-white dark:border-navy-mid shadow" />
                <div className="bg-white dark:bg-navy rounded-xl border border-slate-100 dark:border-navy-light p-5 hover:border-brand-blue/30 hover:shadow-sm transition-all duration-300">
                  <h4 className="font-semibold text-navy dark:text-white mb-1">Data Science / ML Intern</h4>
                  <span className="inline-block text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-navy-light px-2.5 py-0.5 rounded-full mb-3">
                    Internship — Coming Soon
                  </span>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    Placeholder for upcoming internship experience. Currently seeking opportunities to apply
                    machine learning and data science skills in a professional, real-world environment.
                  </p>
                  <span className="mt-3 inline-block text-xs font-semibold text-brand-blue bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Education column */}
          <div className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                <GraduationCap size={20} className="text-brand-blue" />
              </div>
              <h3 className="text-xl font-bold text-navy dark:text-white">Education</h3>
            </div>

            {/* Timeline */}
            <div className="relative pl-6 border-l-2 border-slate-200 dark:border-navy-light space-y-6">
              <div className="relative">
                {/* dot */}
                <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-brand-blue border-2 border-white dark:border-navy-mid shadow" />
                <div className="bg-white dark:bg-navy rounded-xl border border-slate-100 dark:border-navy-light p-5 hover:border-brand-blue/30 hover:shadow-sm transition-all duration-300">
                  <h4 className="font-semibold text-navy dark:text-white mb-1">
                    Bachelor of Computer Applications (BCA)
                  </h4>
                  <span className="inline-block text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-navy-light px-2.5 py-0.5 rounded-full mb-3">
                    Graduate
                  </span>
                  <p className="text-brand-blue font-bold text-sm mb-2">CGPA: 8.1 / 10</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    Focused on computer science fundamentals, programming, mathematics, and data structures.
                    Actively pursuing ML and data science through self-driven projects and coursework.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

