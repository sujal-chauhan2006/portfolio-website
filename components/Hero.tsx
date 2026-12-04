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
        className="min-h-screen flex items-center relative overflow-hidden
                   bg-gradient-to-br from-white via-blue-50/40 to-white
                   dark:from-navy dark:via-navy-mid/60 dark:to-navy pt-20"
      >
        {/* Background decorative shapes */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-24 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-brand-blue/5 rounded-full blur-2xl" />
        </div>

        <div className="container-custom relative py-16 md:py-24">
          <div className="max-w-3xl animate-fade-in">
            <p className="text-brand-blue font-semibold text-sm uppercase tracking-widest mb-4">
              Welcome to my portfolio
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-navy dark:text-white leading-tight mb-4">
              Hi, I&apos;m{' '}
              <span className="gradient-text">Sujal Chauhan</span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold text-slate-600 dark:text-slate-300 mb-6">
              Aspiring Machine Learning Engineer&nbsp;|&nbsp;Data Science Enthusiast
            </h2>

            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl">
              I&apos;m passionate about building machine learning models that turn raw data into actionable insights.
              I love solving real-world business problems through predictive analytics — from exploratory analysis
              to deployed, production-ready solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-14">
              <button
                onClick={() => scrollTo('#projects')}
                className="btn-primary"
              >
                <FolderOpen size={18} />
                View Projects
              </button>
              <button
                onClick={() => setResumeOpen(true)}
                className="btn-secondary"
              >
                <Eye size={18} />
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
            <div className="flex items-center gap-4 mb-14">
              <a
                href="https://github.com/sujal-chauhan2006"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex items-center gap-2 text-slate-500 dark:text-slate-400
                           hover:text-brand-blue dark:hover:text-brand-blue transition-colors duration-200 font-medium text-sm"
              >
                <Github size={20} />
                GitHub
              </a>
              <span className="text-slate-300 dark:text-slate-600">|</span>
              <a
                href="https://www.linkedin.com/in/sujal-chauhan-0857a2288/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex items-center gap-2 text-slate-500 dark:text-slate-400
                           hover:text-brand-blue dark:hover:text-brand-blue transition-colors duration-200 font-medium text-sm"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {STATS.map(({ number, label }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-extrabold text-brand-blue">{number}</div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mt-1">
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
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1
                     text-slate-400 hover:text-brand-blue transition-colors duration-200 animate-bounce"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ArrowDown size={16} />
        </button>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

