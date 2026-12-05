'use client';

import { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    display: 'sjchauhan2006@gmail.com',
    href: 'mailto:sjchauhan2006@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    display: 'LinkedIn/sujal-chauhan',
    href: 'https://www.linkedin.com/in/sujal-chauhan-0857a2288/',
  },
  {
    icon: Github,
    label: 'GitHub',
    display: 'github.com/sujal-chauhan2006',
    href: 'https://github.com/sujal-chauhan2006',
  },
  {
    icon: MapPin,
    label: 'Location',
    display: 'Ahmedabad, India',
    href: null,
  },
];

export default function Contact() {
  const ref = useScrollReveal();
  const [status, setStatus] = useState<FormStatus>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('https://formsubmit.co/ajax/sjchauhan2006@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="section-padding bg-white dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-slate-800">
      <div className="container-custom">
        <div className="text-center mb-4 reveal" ref={ref}>
          <h2 className="section-title">Get In Touch</h2>
          <div className="w-14 h-1 bg-brand-blue dark:bg-blue-500 rounded-full mx-auto mb-4" />
        </div>
        <p className="section-subtitle">
          I&apos;m open to internships, collaborations, and new opportunities. Feel free to reach out —
          I&apos;ll get back to you as soon as I can.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-4 reveal">
            {CONTACT_INFO.map(({ icon: Icon, label, display, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800
                           bg-slate-50/70 dark:bg-navy-mid hover:border-blue-300 dark:hover:border-blue-800 transition-colors duration-200"
              >
                <div className="flex-shrink-0 p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/50">
                  <Icon size={18} className="text-brand-blue dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className="text-slate-900 dark:text-slate-200 font-medium text-sm hover:text-brand-blue dark:hover:text-blue-400 transition-colors break-all"
                    >
                      {display}
                    </a>
                  ) : (
                    <p className="text-slate-900 dark:text-slate-200 font-medium text-sm">{display}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-4 reveal" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700
                             bg-white dark:bg-navy-mid text-slate-900 dark:text-white placeholder-slate-400
                             focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                             transition-colors duration-200 text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700
                             bg-white dark:bg-navy-mid text-slate-900 dark:text-white placeholder-slate-400
                             focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                             transition-colors duration-200 text-sm"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700
                           bg-white dark:bg-navy-mid text-slate-900 dark:text-white placeholder-slate-400
                           focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                           transition-colors duration-200 text-sm"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Your message..."
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700
                           bg-white dark:bg-navy-mid text-slate-900 dark:text-white placeholder-slate-400
                           focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                           transition-colors duration-200 text-sm resize-none"
              />
            </div>

            {/* Status messages */}
            {status === 'success' && (
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 px-4 py-3 rounded-lg text-sm font-medium border border-emerald-200 dark:border-emerald-800">
                <CheckCircle size={16} /> Message sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-lg text-sm font-medium border border-red-200 dark:border-red-800">
                <AlertCircle size={16} /> Failed to send. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full btn-primary justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <><Loader2 size={17} className="animate-spin" /> Sending...</>
              ) : (
                <><Send size={15} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
