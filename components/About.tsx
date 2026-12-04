'use client';

import { GraduationCap, Brain, FlaskConical, Rocket } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: 'BCA Graduate',
    desc: 'Building strong CS & math fundamentals',
  },
  {
    icon: Brain,
    title: 'ML & Data Science',
    desc: 'Passionate about predictive modeling',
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
    <section id="about" className="section-padding bg-white dark:bg-navy">
      <div className="container-custom">
        <div className="text-center mb-14 reveal" ref={ref}>
          <h2 className="section-title">About Me</h2>
          <div className="w-16 h-1 bg-brand-blue rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-5 reveal">
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              I am a{' '}
              <strong className="text-navy dark:text-white font-semibold">BCA Graduate student</strong>{' '}
              with a deep passion for Machine Learning and Data Science. My academic foundation in
              computer science and mathematics fuels my curiosity to explore complex datasets and build
              intelligent systems.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              I believe the best way to learn is through{' '}
              <strong className="text-navy dark:text-white font-semibold">real-world projects</strong>{' '}
              — applying theory to practical problems, iterating on models, and continuously improving
              my craft. Every project teaches me something new about data, algorithms, and the art of
              turning insights into impact.
            </p>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              My core interests include{' '}
              <em className="text-brand-blue not-italic font-medium">
                Regression, Classification, EDA, Feature Engineering, Model Deployment, and Python development
              </em>
              . I&apos;m actively seeking opportunities to grow as an ML Engineer and contribute to
              data-driven teams.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 gap-4 reveal">
            {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-5 rounded-xl border border-slate-100 dark:border-navy-light bg-white dark:bg-navy-mid
                           hover:border-brand-blue/40 hover:shadow-md transition-all duration-300 group"
              >
                <div className="mb-3 inline-flex p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                  <Icon size={22} className="text-brand-blue" />
                </div>
                <h3 className="font-semibold text-navy dark:text-white text-sm mb-1 group-hover:text-brand-blue transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

