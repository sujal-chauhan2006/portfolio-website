'use client';

import { useEffect } from 'react';
import { X, Download, FileText, Mail, MapPin, Github, Linkedin, Printer } from 'lucide-react';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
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

  if (!open) return null;

  return (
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
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col bg-white dark:bg-[#0B1120] rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex-shrink-0">
          <div className="flex items-center gap-3">
            <FileText size={18} className="text-brand-blue dark:text-slate-200" />
            <h2 id="resume-modal-title" className="font-bold text-slate-900 dark:text-white text-base">
              Resume Preview
            </h2>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
              Sujal Chauhan
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/resume/Sujal_Chauhan_Resume.docx"
              download
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-white bg-brand-blue
                         dark:bg-slate-100 dark:text-slate-900 px-3 py-1.5 rounded-md
                         hover:bg-brand-blue-dark dark:hover:bg-white transition-colors duration-200"
            >
              <Download size={14} />
              Download (.docx)
            </a>
            <button
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-200
                         bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-md
                         hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200"
            >
              <Printer size={14} />
              Print / PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800
                         transition-colors duration-200"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Body: Resume Paper */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 bg-slate-100 dark:bg-navy">
          <div className="max-w-2xl mx-auto bg-white dark:bg-navy-mid rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-8 print:shadow-none print:border-none">
            {/* Resume Header */}
            <header className="border-b-2 border-slate-800 dark:border-slate-400 pb-5 mb-6">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-wide uppercase mb-1">
                Sujal Chauhan
              </h1>
              <p className="text-brand-blue dark:text-slate-300 font-semibold text-sm mb-4">
                MSc AIML Student | Aspiring Machine Learning Engineer
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a href="mailto:sjchauhan2006@gmail.com" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:underline">
                  <Mail size={12} className="text-slate-500 dark:text-slate-400 flex-shrink-0" /> sjchauhan2006@gmail.com
                </a>
                <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <MapPin size={12} className="text-slate-500 dark:text-slate-400 flex-shrink-0" /> Ahmedabad, India
                </div>
                <a href="https://www.linkedin.com/in/sujal-chauhan-0857a2288/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:underline">
                  <Linkedin size={12} className="text-slate-500 dark:text-slate-400 flex-shrink-0" /> linkedin.com/in/sujal-chauhan
                </a>
                <a href="https://github.com/sujal-chauhan2006" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:underline">
                  <Github size={12} className="text-slate-500 dark:text-slate-400 flex-shrink-0" /> github.com/sujal-chauhan2006
                </a>
              </div>
            </header>

            {/* Professional Summary */}
            <ResumeSection title="Professional Summary">
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Motivated <strong>MSc AIML student</strong> at <strong>Gujarat University, Ahmedabad</strong> and{' '}
                <strong>BCA Graduate</strong> with a strong foundation in computer science and mathematics,
                deeply passionate about Machine Learning and Data Science. Proficient in exploratory data analysis (EDA),
                predictive modeling, feature engineering, and deploying interactive ML web applications using Python,
                Scikit-Learn, XGBoost, and Streamlit. Dedicated to solving complex business challenges with
                data-driven solutions.
              </p>
            </ResumeSection>

            {/* Education */}
            <ResumeSection title="Education">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                      MSc in Artificial Intelligence &amp; Machine Learning (MSc AIML)
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      Gujarat University, Ahmedabad
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="inline-block text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      Currently Pursuing
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
                      Bachelor of Computer Applications (BCA)
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                      Computer Science &amp; Data Fundamentals
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="inline-block text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      CGPA: 8.1 / 10
                    </span>
                    <p className="text-slate-400 text-xs mt-1">Graduate</p>
                  </div>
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
                    <span className="font-semibold text-slate-900 dark:text-slate-200 w-28 flex-shrink-0">{cat}:</span>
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
                  <div key={title} className="border-l-2 border-slate-200 dark:border-slate-700 pl-3">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{title}</h4>
                      <div className="flex gap-3">
                        <a href={github} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-700 dark:text-slate-300 hover:underline flex items-center gap-0.5">
                          <Github size={10} /> Code
                        </a>
                        <a href={demo} target="_blank" rel="noopener noreferrer" className="text-xs text-slate-700 dark:text-slate-300 hover:underline">
                          Live Demo
                        </a>
                      </div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-1">{desc}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400"><strong>Stack:</strong> {stack}</p>
                  </div>
                ))}
              </div>
            </ResumeSection>
          </div>
        </div>

        {/* Mobile footer actions */}
        <div className="sm:hidden flex gap-3 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] flex-shrink-0">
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
    </div>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-5">
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 mb-3 pb-1 border-b border-slate-200 dark:border-slate-700">
        {title}
      </h3>
      {children}
    </section>
  );
}
