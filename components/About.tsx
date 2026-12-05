'use client';

import { GraduationCap, Brain, FlaskConical, Rocket } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: 'MSc AIML Student',
    desc: 'Pursuing MSc in AI & ML at Gujarat University, Ahmedabad',
  },
  {
    icon: Brain,
    title: 'ML & Data Science',
    desc: 'Passionate about predictive modeling & analytics',
  },
  {
    icon: FlaskConical,
    title: 'Project-Driven',
    desc: 'Learning from real-world applications',
  },
  {
    icon: Rocket,
    title: 'Deployment Ready',
    desc: 'Streamlit & FastAPI experience',
  },
];

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="section-padding bg-white dark:bg-[#0B1120]">
      <div className="container-custom">
        <div className="text-center mb-12 reveal" ref={ref}>
          <h2 className="section-title">About Me</h2>
          <div className="w-12 h-0.5 bg-brand-blue dark:bg-slate-500 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-5 reveal">
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              I am an{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">MSc AIML student</strong>{' '}
              at <strong className="text-slate-900 dark:text-white font-semibold">Gujarat University, Ahmedabad</strong>,
              with a <strong className="text-slate-900 dark:text-white font-semibold">BCA</strong> academic foundation in
              computer science and mathematics that fuels my curiosity to explore complex datasets and build intelligent systems.
            </p>
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              I believe the best way to learn is through{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">real-world projects</strong>{' '}
              — applying theory to practical problems, iterating on models, and continuously improving
              my craft. Every project teaches me something new about data, algorithms, and the art of
              turning insights into impact.
            </p>
            <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              My core interests include{' '}
              <span className="text-slate-900 dark:text-white font-medium">
                Regression, Classification, EDA, Feature Engineering, Model Deployment, and Python development
              </span>
              . I&apos;m actively seeking opportunities to grow as an ML Engineer and contribute to
              data-driven teams.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-4 reveal">
            {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-navy-mid
                           hover:border-slate-300 dark:hover:border-slate-700 transition-colors duration-200"
              >
                <div className="mb-3 inline-flex p-2 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <Icon size={20} className="text-brand-blue dark:text-slate-200" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">
                  {title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
