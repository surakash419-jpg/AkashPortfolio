import { useEffect, useRef, useState } from 'react';

/**
 * useFadeIn — returns [ref, isVisible].
 * Attach ref to any element; isVisible flips true once it enters the viewport.
 */
export function useFadeIn(options = {}) {
  const ref     = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  
  }, []);

  return [ref, visible];
}
