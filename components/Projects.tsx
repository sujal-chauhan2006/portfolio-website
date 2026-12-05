'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Github, ExternalLink, ChevronDown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  problem: string;
  techStack: string;
  keyResults: string;
  tags: string[];
  github: string;
  demo: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Car Price Prediction',
    description:
      'A regression-based ML model that predicts the market value of used cars using ensemble learning and advanced feature engineering techniques.',
    image: '/images/car_price_prediction.webp',
    imageAlt: 'Car Price Prediction project screenshot',
    problem: 'Accurately estimate used car prices to help buyers and sellers make informed, data-driven decisions.',
    techStack: 'Python, Pandas, Scikit-Learn, XGBoost, Streamlit',
    keyResults:
      'Built an ensemble model with optimized features; deployed as an interactive Streamlit web app for real-time price predictions.',
    tags: ['Regression Project', 'Ensemble Learning', 'Feature Engineering', 'Streamlit Deployment'],
    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/car_price_prediction',
    demo: 'https://car-price-prediction-sj.streamlit.app/',
  },
  {
    id: 2,
    title: 'House Price Prediction',
    description:
      'A machine learning regression project that predicts residential property prices using advanced feature engineering, exploratory data analysis, and ensemble learning techniques.',
    image: '/images/Housr_price_prediction.webp',
    imageAlt: 'House Price Prediction project screenshot',
    problem:
      'Predict the market value of residential properties based on factors such as location, area, BHK, property type, and other housing features.',
    techStack: 'Python, Pandas, NumPy, Scikit-Learn, XGBoost, Streamlit',
    keyResults:
      'Performed comprehensive EDA, engineered meaningful features, compared multiple regression models, and deployed an interactive Streamlit application for real-time house price prediction.',
    tags: ['Regression', 'EDA', 'Feature Engineering', 'Streamlit Deployment'],
    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/House_Price_Prediction',
    demo: 'https://house-price-prediction-sc.streamlit.app/',
  },
  {
    id: 3,
    title: 'Email Spam Classifier',
    description:
      'An NLP-powered application that classifies incoming emails as spam or ham using TF-IDF vectorization and Naive Bayes classification.',
    image: '/images/Email_spam_classifier.webp',
    imageAlt: 'Email Spam Classifier project screenshot',
    problem:
      'Automatically filter unwanted spam messages from user inboxes with high precision and minimal false positives.',
    techStack: 'Python, Scikit-Learn, TF-IDF, Naive Bayes, Streamlit',
    keyResults:
      'Achieved high-precision spam detection; deployed as a user-friendly Streamlit app for real-time email classification.',
    tags: ['NLP', 'TF-IDF', 'Naive Bayes', 'Streamlit'],
    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/email_spam_classifier',
    demo: 'https://email-spam-classifier-sc.streamlit.app/',
  },
  {
    id: 4,
    title: 'Customer Churn Prediction',
    description:
      'A classification-based machine learning model that predicts customer churn to help businesses identify at-risk customers and design effective retention strategies.',
    image: '/images/customer_churn_prediction.webp',
    imageAlt: 'Customer Churn Prediction project screenshot',
    problem:
      'Predict the likelihood of customer attrition by analyzing historical demographics, usage patterns, and support interactions.',
    techStack: 'Python, Pandas, Scikit-Learn, XGBoost, Streamlit',
    keyResults:
      'Built and optimized a predictive classifier; evaluated feature importance to highlight the primary drivers of churn.',
    tags: ['Classification', 'EDA', 'Feature Engineering', 'Customer Retention'],
    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/Customer_Churn_Prediction',
    demo: 'https://customer-churn-prediction-sc.streamlit.app/',
  },
];

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="bg-white dark:bg-navy-mid rounded-xl border border-slate-200 dark:border-slate-800
                        overflow-hidden shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-800 transition-all duration-200 group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-blue dark:group-hover:text-blue-400 transition-colors duration-200">
          {project.title}
        </h3>

        {/* Toggle button */}
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="flex items-center gap-1.5 text-sm text-brand-blue dark:text-blue-400 font-medium mb-3
                     hover:underline transition-colors duration-200"
        >
          {expanded ? 'Hide Details' : 'View Details'}
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Expandable details */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out
            ${expanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="pb-4 space-y-3">
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{project.description}</p>
            <div className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
              <p>
                <strong className="text-slate-900 dark:text-white">Problem:</strong>{' '}
                {project.problem}
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Tech Stack:</strong>{' '}
                {project.techStack}
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Key Results:</strong>{' '}
                {project.keyResults}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <span key={tag} className="tech-badge">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 mt-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300
                       hover:text-brand-blue dark:hover:text-blue-400 transition-colors duration-200"
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-semibold text-white bg-brand-blue
                       dark:bg-blue-600 px-3.5 py-1.5 rounded-lg
                       hover:bg-brand-blue-dark dark:hover:bg-blue-500 transition-colors duration-200"
          >
            <ExternalLink size={13} />
            Live Demo
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="section-padding bg-white dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-slate-800">
      <div className="container-custom">
        <div className="text-center mb-4 reveal" ref={ref}>
          <h2 className="section-title">Featured Projects</h2>
          <div className="w-14 h-1 bg-brand-blue dark:bg-blue-500 rounded-full mx-auto mb-4" />
        </div>
        <p className="section-subtitle">
          End-to-end machine learning projects showcasing regression, classification, and NLP skills.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <div key={project.id} className="reveal">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
