/**
 * Anjaya Systems logo — built from the existing "A" mark in
 * src/assets/logo-favicon.svg (same three strokes, same #4F46E5).
 *
 * Usage guidelines
 * - Mark + wordmark on light surfaces: tone="dark" (default).
 * - On ink/dark surfaces: tone="light" (mark stays indigo-300, text white).
 * - Minimum size: mark 20px tall. Keep clear space ≥ the mark's width/2.
 * - Do not recolour the mark with gradients, add shadows, or stretch it.
 * - "Systems" may be shown in brand indigo, matching the original logotype.
 */
const Logo = ({ tone = 'dark', showWordmark = true, className = '' }) => {
  const markColor = tone === 'light' ? '#a5a8f6' : '#4F46E5';
  const textColor = tone === 'light' ? 'text-white' : 'text-ink-950';
  const accentColor = tone === 'light' ? 'text-primary-300' : 'text-primary-500';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className="h-7 w-7 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <g
          stroke={markColor}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <line x1="26" y1="84" x2="50" y2="16" />
          <line x1="74" y1="84" x2="50" y2="16" />
          <line x1="36" y1="57" x2="64" y2="57" />
        </g>
      </svg>
      {showWordmark && (
        <span className={`font-display text-[1.1875rem] font-semibold tracking-[-0.02em] ${textColor}`}>
          Anjaya <span className={accentColor}>Systems</span>
        </span>
      )}
    </span>
  );
};

export default Logo;
