'use client';

import { useState, useEffect, useCallback } from 'react';
import { Moon, Sun, Menu, X, FileText } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import ResumeModal from './ResumeModal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);

    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach((section) => {
      const el = section as HTMLElement;
      if (window.scrollY >= el.offsetTop - 100) {
        current = el.id;
      }
    });
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      const navHeight = 80;
      const y = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200
          ${scrolled
            ? 'bg-white/95 dark:bg-navy/95 backdrop-blur-sm shadow-sm border-b border-slate-200/80 dark:border-slate-800'
            : 'bg-white/80 dark:bg-navy/80 backdrop-blur-sm border-b border-transparent'
          }`}
      >
        <div className="container-custom flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight"
            aria-label="Sujal Chauhan - Home"
          >
            SC<span className="text-brand-blue dark:text-blue-400">.</span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <button
                  onClick={() => scrollTo(href)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                    ${activeSection === href.slice(1)
                      ? 'text-brand-blue dark:text-blue-400 font-semibold bg-blue-50/70 dark:bg-blue-950/40'
                      : 'text-slate-600 dark:text-slate-300 hover:text-brand-blue dark:hover:text-blue-400'
                    }`}
                >
                  {label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => setResumeOpen(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium
                           text-slate-600 dark:text-slate-300 hover:text-brand-blue dark:hover:text-blue-400 transition-colors duration-200"
              >
                <FileText size={15} />
                Resume
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollTo('#contact')}
                className="ml-2 px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-semibold
                           hover:bg-brand-blue-dark dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors duration-200 shadow-sm"
              >
                Contact
              </button>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-brand-blue dark:hover:text-blue-400
                         hover:bg-slate-100 dark:hover:bg-navy-mid transition-colors duration-200"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300
                         hover:bg-slate-100 dark:hover:bg-navy-mid transition-colors duration-200"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300
            ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="bg-white dark:bg-navy border-t border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300
                           hover:text-brand-blue hover:bg-blue-50 dark:hover:bg-navy-mid transition-colors duration-200"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => { setMenuOpen(false); setResumeOpen(true); }}
              className="w-full text-left flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300
                         hover:text-brand-blue hover:bg-blue-50 dark:hover:bg-navy-mid transition-colors duration-200"
            >
              <FileText size={15} />
              Resume
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold text-brand-blue dark:text-blue-400
                         hover:bg-blue-50 dark:hover:bg-navy-mid transition-colors duration-200"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
