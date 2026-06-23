import { Link } from 'react-router-dom';

/**
 * Ancient Stays wordmark — recreated from the brand logo:
 * serif "Ancient Stays" lockup with a gradient leaf mark.
 * `variant`: "dark" (charcoal text, on light) | "light" (white text, on hero).
 */
export default function Logo({ variant = 'dark', withTagline = false, className = '' }) {
  const textColor = variant === 'light' ? 'text-white' : 'text-charcoal';
  const tagColor = variant === 'light' ? 'text-white/70' : 'text-charcoal-muted';

  return (
    <Link
      to="/"
      aria-label="Ancient Stays — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <div className="flex flex-col leading-none">
        <div className="flex items-end gap-1.5">
          <span
            className={`font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem] ${textColor}`}
          >
            Ancient&nbsp;Stays
          </span>
          {/* Leaf mark */}
          <svg
            viewBox="0 0 48 48"
            className="mb-1 h-6 w-6 shrink-0 transition-transform duration-500 group-hover:rotate-6"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="leafGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#567C24" />
                <stop offset="55%" stopColor="#89B73D" />
                <stop offset="100%" stopColor="#C4DBA8" />
              </linearGradient>
            </defs>
            <path
              d="M8 40C8 24 20 9 42 6C39 28 27 41 8 40Z"
              fill="url(#leafGrad)"
            />
            <path
              d="M8 40C18 31 30 19 42 6"
              stroke="#FAF8F3"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {withTagline && (
          <span
            className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.32em] ${tagColor}`}
          >
            Escape · Relax · Reconnect
          </span>
        )}
      </div>
    </Link>
  );
}
