'use client';

import { Github, Linkedin, Download, Eye, FolderOpen, ArrowDown } from 'lucide-react';
import { useState } from 'react';
import ResumeModal from './ResumeModal';

const STATS = [
  { number: '4+', label: 'ML Projects' },
  { number: '8.1', label: 'CGPA (BCA)' },
  { number: '10+', label: 'Technologies' },
];

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      const y = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <section
        id="home"
        className="min-h-[90vh] flex items-center relative bg-gradient-to-b from-slate-50 to-white dark:from-navy dark:to-[#0B1120] border-b border-slate-200/80 dark:border-slate-800 pt-20"
      >
        <div className="container-custom relative py-16 md:py-24">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-brand-blue dark:text-blue-300 text-xs font-semibold tracking-wide mb-5">
              Welcome to my portfolio
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
              Hi, I&apos;m{' '}
              <span className="text-brand-blue dark:text-blue-400">Sujal Chauhan</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-6">
              Aspiring Machine Learning Engineer &nbsp;|&nbsp; MSc AIML Student
            </h2>

            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl">
              I&apos;m passionate about building machine learning models that turn raw data into actionable insights.
              I love solving real-world business problems through predictive analytics — from exploratory analysis
              to deployed, production-ready solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => scrollTo('#projects')}
                className="btn-primary"
              >
                <FolderOpen size={17} />
                View Projects
              </button>
              <button
                onClick={() => setResumeOpen(true)}
                className="btn-secondary"
              >
                <Eye size={17} />
                Preview Resume
              </button>
              <a
                href="/resume/Sujal_Chauhan_Resume.docx"
                download
                className="btn-outline"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mb-12">
              <a
                href="https://github.com/sujal-chauhan2006"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex items-center gap-2 text-slate-600 dark:text-slate-300
                           hover:text-brand-blue dark:hover:text-blue-400 transition-colors duration-200 font-medium text-sm"
              >
                <Github size={18} />
                GitHub
              </a>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <a
                href="https://www.linkedin.com/in/sujal-chauhan-0857a2288/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex items-center gap-2 text-slate-600 dark:text-slate-300
                           hover:text-brand-blue dark:hover:text-blue-400 transition-colors duration-200 font-medium text-sm"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 pt-8 border-t border-slate-200 dark:border-slate-800">
              {STATS.map(({ number, label }) => (
                <div key={label}>
                  <div className="text-2xl md:text-3xl font-extrabold text-brand-blue dark:text-blue-400">{number}</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => scrollTo('#about')}
          aria-label="Scroll to About section"
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1
                     text-slate-400 hover:text-brand-blue dark:hover:text-blue-400 transition-colors duration-200"
        >
          <span className="text-[11px] font-medium tracking-widest uppercase">Scroll</span>
          <ArrowDown size={14} />
        </button>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
