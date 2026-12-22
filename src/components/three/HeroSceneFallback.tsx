import type {ThemeMode} from '@/src/hooks/useTheme';

interface HeroSceneFallbackProps {
  theme: ThemeMode;
  label?: string;
}

export function HeroSceneFallback({
  theme,
  label = 'Interactive geometric sculpture preview',
}: HeroSceneFallbackProps) {
  const isDark = theme === 'dark';

  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.16), rgba(59,130,246,0.06) 42%, transparent 72%)'
            : 'radial-gradient(circle at 50% 50%, rgba(109,40,217,0.1), rgba(37,99,235,0.05) 42%, transparent 72%)',
        }}
      />
      <svg
        viewBox="0 0 420 420"
        className="relative h-[82%] w-[82%] max-w-[390px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ringViolet" x1="60" y1="60" x2="360" y2="360" gradientUnits="userSpaceOnUse">
            <stop stopColor={isDark ? '#8B5CF6' : '#6D28D9'} stopOpacity="0.9" />
            <stop offset="1" stopColor={isDark ? '#3B82F6' : '#2563EB'} stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="prismFill" x1="150" y1="120" x2="280" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor={isDark ? '#8B5CF6' : '#7C3AED'} stopOpacity={isDark ? '0.42' : '0.26'} />
            <stop offset="1" stopColor={isDark ? '#3B82F6' : '#2563EB'} stopOpacity={isDark ? '0.18' : '0.12'} />
          </linearGradient>
        </defs>

        {/* Orbital rings */}
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="72"
          transform="rotate(-24 210 210)"
          stroke="url(#ringViolet)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="148"
          ry="64"
          transform="rotate(34 210 210)"
          stroke={isDark ? '#3B82F6' : '#2563EB'}
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <circle
          cx="210"
          cy="210"
          r="128"
          stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.09)'}
          strokeDasharray="4 6"
          strokeWidth="1"
        />

        {/* Central faceted geometric core */}
        <polygon
          points="210,104 294,158 294,262 210,316 126,262 126,158"
          fill="url(#prismFill)"
          stroke={isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.22)'}
          strokeWidth="1.5"
        />
        <polygon
          points="210,104 294,158 210,210 126,158"
          fill={isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.45)'}
          stroke={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.16)'}
          strokeWidth="1"
        />
        <line
          x1="210"
          y1="210"
          x2="210"
          y2="316"
          stroke={isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.18)'}
          strokeWidth="1"
        />
        <line
          x1="210"
          y1="210"
          x2="294"
          y2="262"
          stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)'}
          strokeWidth="1"
        />
        <line
          x1="210"
          y1="210"
          x2="126"
          y2="262"
          stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)'}
          strokeWidth="1"
        />

        {/* Orbital satellite nodes */}
        <circle cx="72" cy="148" r="5" fill={isDark ? '#A78BFA' : '#6D28D9'} />
        <circle cx="342" cy="274" r="4.5" fill={isDark ? '#60A5FA' : '#2563EB'} />
        <circle cx="322" cy="126" r="3.5" fill={isDark ? '#E0E7FF' : '#4F46E5'} opacity="0.8" />
        <circle cx="118" cy="300" r="3.5" fill={isDark ? '#93C5FD' : '#2563EB'} opacity="0.7" />
        <circle cx="210" cy="210" r="8" fill={isDark ? '#8B5CF6' : '#6D28D9'} />
      </svg>
    </div>
  );
}
