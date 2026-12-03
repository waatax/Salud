import React, { useId } from 'react';

/**
 * Salud brand system — v9.1「若葉 Wakaba」.
 *
 * The mark: two young leaves rising from one stem, cradling a small sakura-pink sun.
 * Together the leaves read as a sprout and, at a glance, as a heart — growth, warmth and
 * everyday care. It sits on a matcha → mizu-iro squircle so it holds up as an app icon.
 * The same geometry is used in public/favicon.svg and public/logo.svg; keep them in step.
 */

export const SaludMark: React.FC<{ size?: number; className?: string; title?: string; animated?: boolean }> = ({
  size = 36,
  className = '',
  title,
  animated = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const bg = `salud-bg-${uid}`;
  const shine = `salud-shine-${uid}`;
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`salud-mark ${animated ? 'is-animated' : ''} ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7BC29B" />
          <stop offset=".52" stopColor="#3A8762" />
          <stop offset="1" stopColor="#2F7389" />
        </linearGradient>
        <radialGradient id={shine} cx=".3" cy=".18" r=".75">
          <stop offset="0" stopColor="#fff" stopOpacity=".38" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" rx="19" fill={`url(#${bg})`} />
      <rect width="64" height="64" rx="19" fill={`url(#${shine})`} />
      <g className="salud-mark-leaves">
        <path d="M32 51C21.5 47.5 13.5 38 13.5 23.5 26 23.5 33.5 33 32 51Z" fill="#fff" fillOpacity=".96" />
        <path d="M32 51C42.5 47.5 50.5 38 50.5 23.5 38 23.5 30.5 33 32 51Z" fill="#fff" fillOpacity=".88" />
        <path d="M30.8 47.5C27.8 39.5 23.4 32.6 17.6 27.2M33.2 47.5C36.2 39.5 40.6 32.6 46.4 27.2" stroke="#3A8762" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".75" />
      </g>
      <circle className="salud-mark-sun" cx="32" cy="19" r="6.2" fill="#FBD3DB" stroke="#fff" strokeWidth="2" />
    </svg>
  );
};

/** Mark + wordmark lockup. `tagline` shows the Chinese descriptor under the name. */
export const SaludLogo: React.FC<{
  size?: number;
  tagline?: string;
  className?: string;
  wordClassName?: string;
}> = ({ size = 36, tagline, className = '', wordClassName = '' }) => (
  <span className={`salud-logo inline-flex items-center gap-2.5 ${className}`}>
    <SaludMark size={size} />
    <span className="leading-tight">
      <span className={`salud-wordmark block ${wordClassName}`}>
        Salud<span className="salud-wordmark-dot" aria-hidden="true" />
      </span>
      {tagline && <span className="salud-tagline block">{tagline}</span>}
    </span>
  </span>
);
