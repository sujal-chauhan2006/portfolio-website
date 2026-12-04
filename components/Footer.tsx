'use client';

import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy dark:bg-[#060D1A] border-t border-navy-mid text-white">
      <div className="container-custom py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo / Name */}
          <div>
            <a
              href="#home"
              className="text-xl font-extrabold text-white hover:text-brand-blue transition-colors duration-200"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Sujal Chauhan
            </a>
            <p className="text-slate-400 text-xs mt-1">ML Engineer &amp; Data Science Enthusiast</p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/sujal-chauhan2006"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-white/5 transition-all duration-200"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/sujal-chauhan-0857a2288/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-white/5 transition-all duration-200"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:sjchauhan2006@gmail.com"
              aria-label="Email"
              className="p-2 rounded-lg text-slate-400 hover:text-brand-blue hover:bg-white/5 transition-all duration-200"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400
                       hover:text-brand-blue transition-colors duration-200"
          >
            <ArrowUp size={14} />
            Back to top
          </button>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} Sujal Chauhan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

