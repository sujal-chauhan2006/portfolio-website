'use client';

import { useEffect, useRef } from 'react';

/**
 * Attaches IntersectionObserver scroll-reveal to any container.
 * Returns a ref to attach to the nearest ancestor of .reveal elements,
 * or falls back to observing all .reveal elements in the document.
 */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 }
    );

    // Observe all .reveal elements in the document
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return ref;
}

