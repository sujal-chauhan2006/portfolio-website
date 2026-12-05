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
    <section id="skills" className="section-padding bg-slate-50 dark:bg-navy border-t border-slate-200/80 dark:border-slate-800">
      <div className="container-custom">
        <div className="text-center mb-4 reveal" ref={ref}>
          <h2 className="section-title">Skills</h2>
          <div className="w-14 h-1 bg-brand-blue dark:bg-blue-500 rounded-full mx-auto mb-4" />
        </div>
        <p className="section-subtitle">
          Technologies and tools I use to analyze data, build models, and deploy solutions.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map(({ icon: Icon, title, skills }) => (
            <div
              key={title}
              className="reveal bg-white dark:bg-navy-mid rounded-xl border border-slate-200 dark:border-slate-800
                         p-6 shadow-sm hover:border-blue-300 dark:hover:border-blue-800 hover:shadow transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/50">
                  <Icon size={18} className="text-brand-blue dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-base">{title}</h3>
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
