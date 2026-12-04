'use client';

import { Code2, BarChart2, BrainCircuit, Database, Server } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const SKILL_CATEGORIES = [
  {
    icon: Code2,
    title: 'Programming',
    skills: ['Python', 'SQL'],
  },
  {
    icon: BarChart2,
    title: 'Data Analysis',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    icon: BrainCircuit,
    title: 'Machine Learning',
    skills: [
      'Scikit-Learn',
      'XGBoost',
      'CatBoost',
      'LightGBM',
      'Random Forest',
      'Decision Trees',
      'Logistic Regression',
      'Linear Regression',
      'Ensemble Learning',
    ],
  },
  {
    icon: Database,
    title: 'Data Science',
    skills: [
      'EDA',
      'Feature Engineering',
      'Data Cleaning',
      'Model Evaluation',
      'Cross Validation',
      'Hyperparameter Tuning',
    ],
  },
  {
    icon: Server,
    title: 'Deployment & Tools',
    skills: ['Streamlit', 'FastAPI', 'Git', 'GitHub'],
  },
];

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section-padding bg-slate-50 dark:bg-navy-mid">
      <div className="container-custom">
        <div className="text-center mb-4 reveal" ref={ref}>
          <h2 className="section-title">Skills</h2>
          <div className="w-16 h-1 bg-brand-blue rounded-full mx-auto mb-4" />
        </div>
        <p className="section-subtitle">
          Technologies and tools I use to analyze data, build models, and deploy solutions.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map(({ icon: Icon, title, skills }) => (
            <div
              key={title}
              className="reveal bg-white dark:bg-navy rounded-xl border border-slate-100 dark:border-navy-light
                         p-6 hover:border-brand-blue/40 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                  <Icon size={20} className="text-brand-blue" />
                </div>
                <h3 className="font-bold text-navy dark:text-white text-base">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

