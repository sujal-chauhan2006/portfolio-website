'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, FileText, Printer, Loader2, AlertCircle } from 'lucide-react';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PATH = '/resume/Sujal_Chauhan_Resume.docx';

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock scroll and handle Escape key
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', handler);
      return () => {
        document.removeEventListener('keydown', handler);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [open, onClose]);

  // Fetch and render the original .docx resume when modal opens
  useEffect(() => {
    if (!open || !mounted) return;

    let cancelled = false;

    const loadDocx = async () => {
      setLoading(true);
      setError(false);

      try {
        const [{ renderAsync }, response] = await Promise.all([
          import('docx-preview'),
          fetch(RESUME_PATH),
        ]);

        if (!response.ok) {
          throw new Error(`Failed to fetch resume: ${response.status}`);
        }

        const buffer = await response.arrayBuffer();
        if (cancelled || !containerRef.current) return;

        containerRef.current.innerHTML = '';
        await renderAsync(buffer, containerRef.current, undefined, {
          inWrapper: true,
          ignoreWidth: false,
          ignoreHeight: false,
          ignoreFonts: false,
          breakPages: true,
        });
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDocx();

    return () => {
      cancelled = true;
    };
  }, [open, mounted]);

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
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col bg-white dark:bg-navy rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-navy flex-shrink-0">
          <div className="flex items-center gap-3">
            <FileText size={20} className="text-brand-blue dark:text-blue-400" />
            <h2 id="resume-modal-title" className="font-bold text-slate-900 dark:text-white text-lg">
              Resume Preview
            </h2>
            <span className="text-xs font-semibold text-brand-blue dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-full">
              Sujal_Chauhan_Resume.docx
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={RESUME_PATH}
              download
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-brand-blue dark:text-blue-300
                         bg-blue-50 dark:bg-blue-950/60 px-3 py-1.5 rounded-lg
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

        {/* Body: Original Uploaded .docx Document */}
        <div className="overflow-y-auto flex-1 p-4 bg-slate-100 dark:bg-navy-mid">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-600 dark:text-slate-300 gap-3">
              <Loader2 size={28} className="animate-spin text-brand-blue dark:text-blue-400" />
              <p className="text-sm font-medium">Loading resume preview...</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center py-20 text-center px-4 gap-4">
              <AlertCircle size={32} className="text-red-500" />
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Unable to render the resume preview in the browser. You can still download the original file directly.
              </p>
              <a href={RESUME_PATH} download className="btn-primary text-sm">
                <Download size={15} />
                Download Resume (.docx)
              </a>
            </div>
          )}

          <div
            ref={containerRef}
            className={`w-full overflow-x-auto [&_.docx-wrapper]:bg-transparent [&_.docx-wrapper]:p-0 [&_.docx]:mx-auto [&_.docx]:shadow-md ${
              loading || error ? 'hidden' : 'block'
            }`}
          />
        </div>

        {/* Mobile footer actions */}
        <div className="sm:hidden flex gap-3 px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-navy flex-shrink-0">
          <a
            href={RESUME_PATH}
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
