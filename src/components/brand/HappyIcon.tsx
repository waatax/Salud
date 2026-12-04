import React from 'react';
import type { LucideIcon } from 'lucide-react';

/**
 * HappyIcon — v10.0「晴葉 Hareba」icon badge.
 *
 * A glossy squircle with a soft seasonal gradient, an inner light rim and a tiny sparkle:
 * the duotone "happy" icon used for hub emblems, nav bubbles and feature tiles. Colours come
 * from the theme tokens in styles/harmony.css, so every colour theme and dark mode re-skin it.
 */

export type HappyTone = 'matcha' | 'sora' | 'sakura' | 'yuzu' | 'fuji' | 'mizu';

const SIZE = {
  sm: { box: 'hx-icon--sm', icon: 'w-4 h-4' },
  md: { box: 'hx-icon--md', icon: 'w-5 h-5' },
  lg: { box: 'hx-icon--lg', icon: 'w-7 h-7' },
  xl: { box: 'hx-icon--xl', icon: 'w-10 h-10' },
} as const;

export const HappyIcon: React.FC<{
  icon: LucideIcon;
  tone?: HappyTone;
  size?: keyof typeof SIZE;
  /** Brighter filled variant for primary moments. */
  solid?: boolean;
  /** Draw a slow orbit ring around the badge (decorative, respects reduced motion). */
  orbit?: boolean;
  className?: string;
}> = ({ icon: Icon, tone = 'matcha', size = 'md', solid = false, orbit = false, className = '' }) => {
  const s = SIZE[size];
  return (
    <span
      className={`hx-icon hx-tone-${tone} ${s.box} ${solid ? 'is-solid' : ''} ${orbit ? 'has-orbit' : ''} ${className}`}
      aria-hidden="true"
    >
      <Icon className={`hx-icon-glyph ${s.icon}`} />
    </span>
  );
};

/** Map the HubHero tones onto the seasonal happy-icon tones. */
export const heroToneToHappy = (tone: string): HappyTone =>
  (({ emerald: 'matcha', teal: 'mizu', sky: 'sora', violet: 'fuji', rose: 'sakura', amber: 'yuzu', indigo: 'fuji' }) as Record<string, HappyTone>)[tone] ?? 'matcha';
