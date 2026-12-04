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
    display: 'India',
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
    <section id="contact" className="section-padding bg-white dark:bg-navy">
      <div className="container-custom">
        <div className="text-center mb-4 reveal" ref={ref}>
          <h2 className="section-title">Get In Touch</h2>
          <div className="w-16 h-1 bg-brand-blue rounded-full mx-auto mb-4" />
        </div>
        <p className="section-subtitle">
          I&apos;m open to internships, collaborations, and new opportunities. Feel free to reach out —
          I&apos;ll get back to you as soon as I can.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-5 reveal">
            {CONTACT_INFO.map(({ icon: Icon, label, display, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 dark:border-navy-light
                           bg-white dark:bg-navy-mid hover:border-brand-blue/30 hover:shadow-sm transition-all duration-300"
              >
                <div className="flex-shrink-0 p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/30">
                  <Icon size={18} className="text-brand-blue" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className="text-navy dark:text-slate-200 font-medium text-sm hover:text-brand-blue transition-colors duration-200 break-all"
                    >
                      {display}
                    </a>
                  ) : (
                    <p className="text-navy dark:text-slate-200 font-medium text-sm">{display}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="space-y-4 reveal" noValidate>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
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
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-navy-light
                             bg-white dark:bg-navy-mid text-navy dark:text-white placeholder-slate-400
                             focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                             transition-colors duration-200 text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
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
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-navy-light
                             bg-white dark:bg-navy-mid text-navy dark:text-white placeholder-slate-400
                             focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                             transition-colors duration-200 text-sm"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-navy-light
                           bg-white dark:bg-navy-mid text-navy dark:text-white placeholder-slate-400
                           focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                           transition-colors duration-200 text-sm"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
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
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-navy-light
                           bg-white dark:bg-navy-mid text-navy dark:text-white placeholder-slate-400
                           focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none
                           transition-colors duration-200 text-sm resize-none"
              />
            </div>

            {/* Status messages */}
            {status === 'success' && (
              <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-4 py-3 rounded-lg text-sm font-medium">
                <CheckCircle size={16} /> Message sent successfully!
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-lg text-sm font-medium">
                <AlertCircle size={16} /> Failed to send. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full btn-primary justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <><Loader2 size={18} className="animate-spin" /> Sending...</>
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

