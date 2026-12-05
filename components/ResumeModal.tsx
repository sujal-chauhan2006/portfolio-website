'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, FileText, Mail, MapPin, Github, Linkedin, Printer } from 'lucide-react';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock scroll and handle Escape key
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
      document.addEventListener('keydown', handler);
      return () => {
        document.removeEventListener('keydown', handler);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col bg-white dark:bg-navy rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-navy-light bg-white dark:bg-navy flex-shrink-0">
          <div className="flex items-center gap-3">
            <FileText size={20} className="text-brand-blue dark:text-blue-400" />
            <h2 id="resume-modal-title" className="font-bold text-navy dark:text-white text-lg">
              Resume Preview
            </h2>
            <span className="text-xs font-semibold text-brand-blue dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 rounded-full">
              Sujal Chauhan
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/resume/Sujal_Chauhan_Resume.docx"
              download
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-blue dark:text-blue-300
                         bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg
                         hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors duration-200"
            >
              <Download size={14} />
              Download (.docx)
            </a>
            <button
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300
                         bg-slate-100 dark:bg-navy-mid px-3 py-1.5 rounded-lg
                         hover:bg-slate-200 dark:hover:bg-navy-light transition-colors duration-200"
            >
              <Printer size={14} />
              Print / PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20
                         transition-all duration-200"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body: Resume Paper */}
        <div className="overflow-y-auto flex-1 p-4 bg-slate-100 dark:bg-navy-mid">
          <div className="max-w-2xl mx-auto bg-white dark:bg-navy rounded-xl shadow-md p-8 print:shadow-none">
            {/* Resume Header */}
            <header className="border-b-2 border-brand-blue pb-5 mb-6">
              <h1 className="text-2xl font-extrabold text-navy dark:text-white tracking-wide uppercase mb-1">
                Sujal Chauhan
              </h1>
              <p className="text-brand-blue dark:text-blue-400 font-semibold text-sm mb-4">
                Aspiring Machine Learning Engineer | Data Science Enthusiast
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a href="mailto:sjchauhan2006@gmail.com" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-brand-blue transition-colors">
                  <Mail size={12} className="text-brand-blue dark:text-blue-400 flex-shrink-0" /> sjchauhan2006@gmail.com
                </a>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <MapPin size={12} className="text-brand-blue dark:text-blue-400 flex-shrink-0" /> India
                </div>
                <a href="https://www.linkedin.com/in/sujal-chauhan-0857a2288/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-brand-blue transition-colors">
                  <Linkedin size={12} className="text-brand-blue dark:text-blue-400 flex-shrink-0" /> linkedin.com/in/sujal-chauhan
                </a>
                <a href="https://github.com/sujal-chauhan2006" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-brand-blue transition-colors">
                  <Github size={12} className="text-brand-blue dark:text-blue-400 flex-shrink-0" /> github.com/sujal-chauhan2006
                </a>
              </div>
            </header>

            {/* Professional Summary */}
            <ResumeSection title="Professional Summary">
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Motivated <strong>BCA Graduate</strong> with a strong foundation in computer science and mathematics,
                deeply passionate about Machine Learning and Data Science. Proficient in exploratory data analysis (EDA),
                predictive modeling, feature engineering, and deploying interactive ML web applications using Python,
                Scikit-Learn, XGBoost, and Streamlit. Dedicated to solving complex business challenges with
                data-driven solutions.
              </p>
            </ResumeSection>

            {/* Education */}
            <ResumeSection title="Education">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-navy dark:text-white text-sm">Bachelor of Computer Applications (BCA)</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Computer Science &amp; Data Fundamentals</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="inline-block text-xs font-semibold text-brand-blue dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">
                    CGPA: 8.1 / 10
                  </span>
                  <p className="text-slate-400 text-xs mt-1">Graduate</p>
                </div>
              </div>
            </ResumeSection>

            {/* Technical Skills */}
            <ResumeSection title="Technical Skills">
              <div className="space-y-2">
                {[
                  { cat: 'Languages', skills: 'Python, SQL' },
                  { cat: 'Data Analysis', skills: 'Pandas, NumPy, Matplotlib, Seaborn, EDA, Feature Engineering' },
                  { cat: 'Machine Learning', skills: 'Scikit-Learn, XGBoost, CatBoost, LightGBM, Random Forest, Decision Trees, Logistic & Linear Regression, Ensemble Learning' },
                  { cat: 'Deployment & Tools', skills: 'Streamlit, FastAPI, Git, GitHub' },
                ].map(({ cat, skills }) => (
                  <div key={cat} className="flex gap-3 text-xs">
                    <span className="font-semibold text-navy dark:text-slate-200 w-28 flex-shrink-0">{cat}:</span>
                    <span className="text-slate-600 dark:text-slate-300">{skills}</span>
                  </div>
                ))}
              </div>
            </ResumeSection>

            {/* Projects */}
            <ResumeSection title="Machine Learning Projects">
              <div className="space-y-4">
                {[
                  {
                    title: 'Car Price Prediction',
                    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/car_price_prediction',
                    demo: 'https://car-price-prediction-sj.streamlit.app/',
                    desc: 'Built an ensemble regression model to estimate market values of used cars with advanced feature engineering. Deployed an interactive Streamlit app for real-time predictions.',
                    stack: 'Python, Scikit-Learn, XGBoost, Streamlit',
                  },
                  {
                    title: 'House Price Prediction',
                    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/House_Price_Prediction',
                    demo: 'https://house-price-prediction-sc.streamlit.app/',
                    desc: 'Developed a predictive property valuation system using exploratory data analysis and regression algorithms. Deployed live on Streamlit Cloud.',
                    stack: 'Python, Pandas, Scikit-Learn, XGBoost, Streamlit',
                  },
                  {
                    title: 'Email Spam Classifier',
                    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/email_spam_classifier',
                    demo: 'https://email-spam-classifier-sc.streamlit.app/',
                    desc: 'Implemented an NLP text classification application using TF-IDF vectorization and Naive Bayes classifier to filter email spam with high precision.',
                    stack: 'Python, NLP, TF-IDF, Naive Bayes, Streamlit',
                  },
                  {
                    title: 'Customer Churn Prediction',
                    github: 'https://github.com/sujal-chauhan2006/ML-Projects/tree/main/Customer_Churn_Prediction',
                    demo: 'https://customer-churn-prediction-sc.streamlit.app/',
                    desc: 'Created a machine learning classification model predicting customer attrition patterns to support customer retention initiatives.',
                    stack: 'Python, Pandas, Scikit-Learn, XGBoost, Streamlit',
                  },
                ].map(({ title, github, demo, desc, stack }) => (
                  <div key={title} className="border-l-2 border-blue-100 dark:border-blue-900/50 pl-3">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-navy dark:text-white text-sm">{title}</h4>
                      <div className="flex gap-2">
                        <a href={github} target="_blank" rel="noopener noreferrer" className="text-xs text-brand-blue dark:text-blue-400 hover:underline flex items-center gap-0.5">
                          <Github size={10} /> Code
                        </a>
                        <a href={demo} target="_blank" rel="noopener noreferrer" className="text-xs text-brand-blue dark:text-blue-400 hover:underline">
                          Live Demo
                        </a>
                      </div>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-1">{desc}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500"><strong>Stack:</strong> {stack}</p>
                  </div>
                ))}
              </div>
            </ResumeSection>

            {/* Experience */}
            <ResumeSection title="Professional Experience">
              <div className="border-l-2 border-slate-100 dark:border-navy-light pl-3">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-navy dark:text-white text-sm">Data Science / ML Intern</h4>
                  <span className="text-xs text-brand-blue dark:text-blue-300 font-semibold bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
                    Open to Opportunities
                  </span>
                </div>
                <p className="text-slate-400 text-xs mb-1">Internship — Coming Soon</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                  Actively seeking internship and professional opportunities to apply machine learning and
                  data science skills in a real-world environment.
                </p>
              </div>
            </ResumeSection>
          </div>
        </div>

        {/* Mobile footer actions */}
        <div className="sm:hidden flex gap-3 px-6 py-4 border-t border-slate-100 dark:border-navy-light bg-white dark:bg-navy flex-shrink-0">
          <a
            href="/resume/Sujal_Chauhan_Resume.docx"
            download
            className="flex-1 flex items-center justify-center gap-2 btn-primary text-sm py-2.5"
          >
            <Download size={14} /> Download
          </a>
          <button
            onClick={() => window.print()}
            className="flex-1 flex items-center justify-center gap-2 btn-secondary text-sm py-2.5"
          >
            <Printer size={14} /> Print
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h3 className="text-xs font-extrabold uppercase tracking-widest text-brand-blue dark:text-blue-400 mb-3 flex items-center gap-2">
        <span className="flex-1 h-px bg-blue-100 dark:bg-blue-900/40" />
        {title}
        <span className="flex-1 h-px bg-blue-100 dark:bg-blue-900/40" />
      </h3>
      {children}
    </section>
  );
}
