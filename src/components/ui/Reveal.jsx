import { useEffect, useRef } from 'react';

/**
 * Fades content up once when it scrolls into view.
 * Progressive enhancement: content is fully visible if JS or
 * IntersectionObserver is unavailable, and motion is skipped when the
 * visitor prefers reduced motion.
 */
const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    // Already on screen at mount (e.g. above the fold): leave it alone.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) return undefined;

    node.classList.add('is-pending');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.style.transitionDelay = `${delay}ms`;
          node.classList.remove('is-pending');
          observer.disconnect();
        }
      },
      // The huge top margin treats anything already scrolled past as "seen",
      // so content skipped by an anchor jump or a fast fling never stays hidden.
      { rootMargin: '100000px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
