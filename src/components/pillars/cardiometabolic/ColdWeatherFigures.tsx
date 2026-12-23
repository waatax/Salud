import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { BP_SEASON, COLD_CHAIN, EXCESS_DEATHS, type SceneId } from '../../../data/coldWeatherData';

/**
 * Illustrations for the cold-weather chapter. All wording sits in HTML captions so it
 * reflows on phones; the SVGs carry no text and take every colour from theme tokens.
 */

const C = {
  cold: 'var(--viz-series-1)',
  warm: 'var(--viz-series-2)',
  leaf: 'var(--viz-series-3)',
  red: 'var(--viz-bad)',
  line: 'var(--viz-ink-2)',
  soft: 'var(--viz-grid)',
  base: 'var(--viz-baseline)',
  paper: 'var(--viz-surface)',
};
const tint = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, var(--viz-surface))`;

/** Cross-section of the same small artery: outer size is unchanged, the muscle wall thickens inward. */
const Vessel: React.FC<{ cold?: boolean }> = ({ cold = false }) => {
  const lumen = cold ? 25 : 48;
  const cells = cold
    ? [[-9, -6], [8, -8], [1, 9]]
    : [[-26, -14], [-4, -27], [22, -17], [-17, 14], [6, -2], [27, 11], [4, 28]];
  const ticks = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
  return (
    <svg viewBox="0 0 160 160" className="mx-auto h-36 w-36 sm:h-44 sm:w-44" aria-hidden="true">
      <circle cx="80" cy="80" r="70" fill={tint(cold ? C.cold : C.warm, 22)} stroke={cold ? C.cold : C.warm} strokeWidth="2.5" />
      {ticks.map((a) => (
        <line key={a} x1={80 + Math.cos(a) * (lumen + 5)} y1={80 + Math.sin(a) * (lumen + 5)} x2={80 + Math.cos(a + 0.16) * 64} y2={80 + Math.sin(a + 0.16) * 64} stroke={cold ? C.cold : C.warm} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      ))}
      <circle cx="80" cy="80" r={lumen} fill={tint(C.red, 14)} stroke={C.red} strokeWidth="2.5" />
      {cells.map(([x, y]) => (
        <g key={`${x},${y}`}>
          <ellipse cx={80 + x} cy={80 + y} rx="8" ry="6" fill={C.red} />
          <ellipse cx={80 + x} cy={80 + y} rx="3.4" ry="2.2" fill={C.paper} opacity="0.45" />
        </g>
      ))}
    </svg>
  );
};

export const ColdResponseFigure: React.FC = () => (
  <figure className="space-y-4">
    <div className="grid grid-cols-2 gap-3">
      {[false, true].map((cold) => (
        <div key={String(cold)} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-900/50">
          <Vessel cold={cold} />
          <div className="mt-2 text-base font-bold text-slate-900 dark:text-white">{cold ? '寒冷時' : '溫暖時'}</div>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{cold ? '血管壁肌肉收縮，通道變窄' : '血管放鬆，血液容易通過'}</p>
        </div>
      ))}
    </div>
    <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {COLD_CHAIN.map((s, i) => (
        <li key={s.title} className="relative rounded-xl border border-slate-200 p-3 dark:border-slate-700">
          <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
            <span className="tabular-nums text-sky-700 dark:text-sky-300">{i + 1}</span>
            {s.title}
            {i < COLD_CHAIN.length - 1 && (
              <>
                <ArrowDown className="ml-auto h-4 w-4 text-slate-400 lg:hidden" aria-hidden="true" />
                <ArrowRight className="ml-auto hidden h-4 w-4 text-slate-400 lg:block" aria-hidden="true" />
              </>
            )}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.body}</p>
        </li>
      ))}
    </ol>
    <figcaption className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">小動脈橫切面示意圖，非實際比例。</figcaption>
  </figure>
);

const Bar: React.FC<{ name: string; value: number; max: number; color: string; unit?: string }> = ({ name, value, max, color, unit = '' }) => (
  <div className="grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-2 text-sm">
    <span className="text-slate-700 dark:text-slate-300">{name}</span>
    <span className="block h-4" aria-hidden="true">
      <span className="block h-full rounded-r" style={{ width: `${(value / max) * 100}%`, background: color }} />
    </span>
    <span className="text-right font-semibold tabular-nums text-slate-900 dark:text-white">{value.toFixed(1)}{unit}</span>
  </div>
);

export const ExcessDeathsChart: React.FC = () => (
  <figure className="space-y-3">
    {EXCESS_DEATHS.map((d) => (
      <div key={d.label}>
        <div className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">{d.label}</div>
        <div className="space-y-1">
          <Bar name="寒冷日" value={d.cold} max={14} color={C.cold} />
          <Bar name="炎熱日" value={d.hot} max={14} color={C.warm} />
        </div>
      </div>
    ))}
    <figcaption className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
      每 1,000 例該類死亡中，與極端氣溫日相關的超額死亡數。寒冷日為當地最冷的 2.5%，炎熱日為最熱的 2.5%。
    </figcaption>
  </figure>
);

/** Zero line sits at 20% so the reversed night-time value reads as the opposite direction. */
export const BpSeasonChart: React.FC = () => {
  const zero = 20;
  const scale = 80 / 7;
  return (
    <figure className="space-y-2">
      {BP_SEASON.map((d) => {
        const w = Math.abs(d.diff) * scale;
        return (
          <div key={d.label} className="grid grid-cols-[6.5rem_1fr_3rem] items-center gap-2 text-sm sm:grid-cols-[10rem_1fr_3rem]">
            <span className="leading-snug text-slate-700 dark:text-slate-300">{d.label}</span>
            <span className="relative block h-5" aria-hidden="true">
              <span className="absolute inset-y-0 w-px" style={{ left: `${zero}%`, background: C.base }} />
              <span
                className={`absolute inset-y-0.5 ${d.diff > 0 ? 'rounded-r' : 'rounded-l'}`}
                style={{ left: `${d.diff > 0 ? zero : zero - w}%`, width: `${w}%`, background: d.diff > 0 ? C.cold : C.warm }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums text-slate-900 dark:text-white">{d.diff > 0 ? '+' : '−'}{Math.abs(d.diff).toFixed(1)}</span>
          </div>
        );
      })}
      <figcaption className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">收縮壓的冬季平均減夏季平均（mmHg）。藍色代表冬天較高，橘色代表夏天較高。</figcaption>
    </figure>
  );
};

const SCENES: Record<SceneId, React.ReactNode> = {
  bed: (
    <>
      <rect x="112" y="14" width="34" height="34" rx="4" fill={tint(C.cold, 30)} stroke={C.cold} strokeWidth="2" />
      <path d="M129 14v34M112 31h34" stroke={C.cold} strokeWidth="2" />
      <path d="M14 48v50M14 88h118v10" fill="none" stroke={C.line} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="16" y="74" width="116" height="14" rx="4" fill={C.soft} />
      <rect x="20" y="62" width="26" height="13" rx="6" fill={C.paper} stroke={C.line} strokeWidth="2" />
      <path d="M92 74c0-14 6-19 16-19s18 5 22 19v10H92z" fill={tint(C.warm, 45)} />
      {/* Person sitting on the bed edge with a coat on */}
      <circle cx="78" cy="30" r="9" fill={tint(C.warm, 40)} stroke={C.line} strokeWidth="2" />
      <path d="M66 74c-1-22 3-32 12-32s14 10 13 32z" fill={C.leaf} />
      <path d="M72 74v22h-8M85 74v22h-8" fill="none" stroke={C.line} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M74 50l-7 14 10 5" fill="none" stroke={C.paper} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  door: (
    <>
      <rect x="12" y="14" width="46" height="84" rx="3" fill={tint(C.warm, 30)} stroke={C.line} strokeWidth="2.5" />
      <circle cx="50" cy="58" r="2.5" fill={C.line} />
      <path d="M8 98h144" stroke={C.line} strokeWidth="2.5" strokeLinecap="round" />
      {/* Hat, scarf, coat, gloves */}
      <circle cx="96" cy="34" r="10" fill={tint(C.warm, 40)} stroke={C.line} strokeWidth="2" />
      <path d="M85 31c0-10 5-14 11-14s11 4 11 14z" fill={C.cold} />
      <circle cx="96" cy="15" r="3.5" fill={C.cold} />
      <path d="M82 80c-1-24 4-34 14-34s15 10 14 34z" fill={C.leaf} />
      <path d="M86 45h20v7H86zM101 51h7v15h-7z" fill={C.warm} />
      <path d="M84 54l-8 18M108 54l8 18" stroke={C.leaf} strokeWidth="6" strokeLinecap="round" />
      <circle cx="75" cy="75" r="4" fill={C.warm} /><circle cx="117" cy="75" r="4" fill={C.warm} />
      <path d="M91 80v16M101 80v16" stroke={C.line} strokeWidth="6" strokeLinecap="round" />
      <path d="M126 30h16c6 0 6-8 0-8M124 42h24M130 54h12c6 0 6 8 0 8" fill="none" stroke={C.cold} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  walk: (
    <>
      <circle cx="130" cy="28" r="11" fill={C.warm} />
      <path d="M130 10v-4M146 28h5M142 16l4-4M142 40l4 4M118 16l-4-4" stroke={C.warm} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M8 98h144" stroke={C.line} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M26 98V70" stroke={C.line} strokeWidth="4" strokeLinecap="round" />
      <circle cx="26" cy="54" r="19" fill={tint(C.leaf, 55)} />
      <circle cx="82" cy="27" r="9" fill={tint(C.warm, 40)} stroke={C.line} strokeWidth="2" />
      <path d="M73 25c0-8 4-11 9-11s9 3 9 11z" fill={C.cold} />
      <path d="M82 42v24" stroke={C.leaf} strokeWidth="14" strokeLinecap="round" />
      <path d="M80 44l-13 10 5 10M84 44l12 11 9-4" fill="none" stroke={C.leaf} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M81 70l-9 13-9 12M84 70l10 11 3 15" fill="none" stroke={C.line} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bath: (
    <>
      <path d="M56 12c-6 7 6 11 0 18M74 8c-6 8 6 13 0 21M92 12c-6 7 6 11 0 18" fill="none" stroke={C.base} strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="44" r="9" fill={tint(C.warm, 40)} stroke={C.line} strokeWidth="2" />
      <path d="M30 60c2-6 22-6 26 2" fill={tint(C.warm, 40)} stroke={C.line} strokeWidth="2" />
      <path d="M16 60h112v8c0 16-10 24-24 24H40c-14 0-24-8-24-24z" fill={C.paper} stroke={C.line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M20 66c8-5 14 4 22 0s14 4 22 0 14 4 22 0 14 4 22 0 10 2 16 0c0 15-8 22-20 22H40c-12 0-20-7-20-22z" fill={tint(C.cold, 40)} />
      <path d="M38 92v6M106 92v6" stroke={C.line} strokeWidth="4" strokeLinecap="round" />
      <rect x="139" y="16" width="9" height="42" rx="4.5" fill={C.paper} stroke={C.line} strokeWidth="2" />
      <path d="M143.5 40v20" stroke={C.red} strokeWidth="4" strokeLinecap="round" />
      <circle cx="143.5" cy="63" r="7.5" fill={C.red} stroke={C.line} strokeWidth="2" />
    </>
  ),
  heater: (
    <>
      <rect x="12" y="14" width="54" height="42" rx="4" fill={tint(C.cold, 25)} stroke={C.line} strokeWidth="2.5" />
      <path d="M36 14v42" stroke={C.line} strokeWidth="2.5" />
      {/* Slightly open window, air moving in */}
      <path d="M42 28h20c6 0 6-7 1-7M42 40h30c6 0 6 7 1 7" fill="none" stroke={C.cold} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M8 98h144" stroke={C.line} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="82" y="50" width="52" height="42" rx="6" fill={C.paper} stroke={C.line} strokeWidth="2.5" />
      <path d="M93 58v26M103 58v26M113 58v26M123 58v26" stroke={C.warm} strokeWidth="5" strokeLinecap="round" />
      <path d="M90 92v6M126 92v6" stroke={C.line} strokeWidth="4" strokeLinecap="round" />
      <path d="M94 42c-5-6 5-9 0-16M108 42c-5-6 5-9 0-16M122 42c-5-6 5-9 0-16" fill="none" stroke={C.warm} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="26" y="68" width="30" height="24" rx="4" fill={C.paper} stroke={C.line} strokeWidth="2.5" />
      <path d="M33 84l5-6 5 3 7-8" fill="none" stroke={C.leaf} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

/** Decorative: the card beside it always says the same thing in words. */
export const DayScene: React.FC<{ scene: SceneId }> = ({ scene }) => (
  <svg viewBox="0 0 160 104" className="h-auto w-full max-w-[13rem]" aria-hidden="true">
    {SCENES[scene]}
  </svg>
);
