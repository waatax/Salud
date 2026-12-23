import React, { useState } from 'react';
import { BODY_MAP, getSkill, type Skill, type SkillId } from '../../data/skills';

/**
 * Anatomy figures for the skills handbook. Drawings are simplified teaching diagrams, not to
 * scale. The SVGs carry only numbered markers; names and explanations live in the HTML legend,
 * so they reflow on phones and are read by screen readers. Colours come from theme tokens.
 */

const C = {
  blue: 'var(--viz-series-1)',
  warm: 'var(--viz-series-2)',
  leaf: 'var(--viz-series-3)',
  red: 'var(--viz-bad)',
  gold: 'var(--viz-warn)',
  ink: 'var(--viz-ink-2)',
  soft: 'var(--viz-grid)',
  base: 'var(--viz-baseline)',
  paper: 'var(--viz-surface)',
};
const tint = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, var(--viz-surface))`;
const SKIN = tint(C.warm, 20);
const SKIN_LINE = tint(C.warm, 62);
const BONE = tint(C.gold, 16);
const BONE_LINE = tint(C.gold, 55);
const FLESH = tint(C.red, 24);
const FLESH_LINE = tint(C.red, 65);

const line = (d: string, stroke: string, width: number, extra: React.SVGProps<SVGPathElement> = {}) => (
  <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" {...extra} />
);

/** Front-facing body in a 300 × 500 box, built from round strokes: outline first, then fill. */
const Human: React.FC = () => {
  const limbs = [
    ['M112 122 L84 200 L64 282', 26],
    ['M188 122 L216 200 L236 282', 26],
    ['M128 262 L124 360 L122 462', 38],
    ['M172 262 L176 360 L178 462', 38],
    ['M122 468 L112 480', 28],
    ['M178 468 L188 480', 28],
  ] as const;
  const torso = 'M118 108 Q150 98 182 108 Q198 114 194 150 Q188 190 190 214 Q196 250 190 276 Q150 292 110 276 Q104 250 110 214 Q112 190 106 150 Q102 114 118 108Z';
  return (
    <g>
      {limbs.map(([d, w]) => <React.Fragment key={d}>{line(d, SKIN_LINE, w + 4)}</React.Fragment>)}
      <path d={torso} fill={SKIN} stroke={SKIN_LINE} strokeWidth="4" />
      <rect x="138" y="80" width="24" height="30" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2" />
      <ellipse cx="150" cy="54" rx="27" ry="33" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
      <ellipse cx="122" cy="56" rx="5" ry="9" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2" />
      <ellipse cx="178" cy="56" rx="5" ry="9" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2" />
      {limbs.map(([d, w]) => <React.Fragment key={d}>{line(d, SKIN, w)}</React.Fragment>)}
      <path d={torso} fill={SKIN} />
      <rect x="140" y="84" width="20" height="28" fill={SKIN} />
      <path d="M123 50 Q122 20 150 20 Q178 20 177 50 Q168 34 150 34 Q132 34 123 50Z" fill={tint(C.ink, 60)} />
      <circle cx="140" cy="54" r="2.4" fill={C.ink} />
      <circle cx="160" cy="54" r="2.4" fill={C.ink} />
      {line('M142 71 Q150 76 158 71', C.ink, 2)}
    </g>
  );
};

const Heart: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 26 C-30 4 -26 -20 -10 -20 C-3 -20 0 -14 0 -11 C0 -14 3 -20 10 -20 C26 -20 30 4 0 26Z" fill={tint(C.red, 60)} stroke={C.red} strokeWidth="2" />
);

/** Skin block shared by the burn, wound and sun figures: epidermis / dermis / fat. */
const SkinBlock: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x="30" y="180" width="300" height="70" fill={tint(C.gold, 34)} />
    {Array.from({ length: 21 }, (_, i) => (
      <circle key={i} cx={42 + (i % 11) * 27 + (i > 10 ? 10 : 0)} cy={i > 10 ? 232 : 206} r="11" fill={tint(C.gold, 20)} stroke={tint(C.gold, 50)} strokeWidth="1.2" />
    ))}
    <rect x="30" y="104" width="300" height="78" fill={tint(C.red, 17)} />
    <path d="M30 80 H330 V108 Q315 118 300 108 T270 108 T240 108 T210 108 T180 108 T150 108 T120 108 T90 108 T60 108 T30 108Z" fill={tint(C.warm, 38)} />
    <rect x="30" y="74" width="300" height="9" rx="3" fill={tint(C.warm, 58)} />
    {children}
    <rect x="30" y="74" width="300" height="176" rx="4" fill="none" stroke={SKIN_LINE} strokeWidth="2" />
  </g>
);

const Hair: React.FC<{ x: number }> = ({ x }) => (
  <g>
    {line(`M${x + 16} 46 Q${x + 4} 90 ${x} 164`, tint(C.ink, 75), 3)}
    <ellipse cx={x} cy="166" rx="7" ry="9" fill={tint(C.ink, 45)} stroke={C.ink} strokeWidth="1.5" />
  </g>
);

const HeadProfile: React.FC = () => (
  <path d="M250 262 L250 196 Q286 168 284 112 Q280 34 200 30 Q126 30 116 92 L112 104 L94 132 Q92 140 106 141 L108 152 Q102 158 108 163 Q104 170 110 176 Q110 198 140 196 L164 194 L168 262Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
);

const Kidney: React.FC<{ x: number; flip?: boolean }> = ({ x, flip }) => (
  <path transform={`translate(${x} 178) scale(${flip ? -1 : 1} 1)`} d="M0 -22 C-22 -24 -24 22 0 22 C8 22 6 10 0 6 C-4 2 -4 -2 0 -6 C6 -10 8 -22 0 -22Z" fill={tint(C.red, 50)} stroke={C.red} strokeWidth="2" />
);

type XY = [number, number];
interface Fig { draw: React.ReactNode; at: [XY, XY, XY, XY, XY] }

const body = (children: React.ReactNode) => <g transform="translate(97 2) scale(.55)"><Human />{children}</g>;

const FIGS: Record<SkillId, Fig> = {
  cpr: {
    at: [[180, 158], [224, 128], [102, 206], [112, 66], [286, 190]],
    draw: (
      <g>
        <path d="M150 4 V36 Q92 44 62 66 Q46 80 48 124 L66 130 L74 276 H286 L294 130 L312 124 Q314 80 298 66 Q268 44 210 36 V4Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <React.Fragment key={i}>
            {line(`M174 ${84 + i * 21} Q${128 - i * 2} ${70 + i * 22} ${98 - i * 2} ${112 + i * 22}`, BONE_LINE, 6)}
            {line(`M186 ${84 + i * 21} Q${232 + i * 2} ${70 + i * 22} ${262 + i * 2} ${112 + i * 22}`, BONE_LINE, 6)}
          </React.Fragment>
        ))}
        {line('M166 58 Q120 50 84 66', BONE_LINE, 7)}
        {line('M194 58 Q240 50 276 66', BONE_LINE, 7)}
        <Heart x={200} y={138} s={1.35} />
        <path d="M168 58 H192 L188 92 L192 176 L180 196 L168 176 L172 92Z" fill={BONE} stroke={BONE_LINE} strokeWidth="2.5" />
        <circle cx="180" cy="158" r="26" fill="none" stroke={C.red} strokeWidth="3" strokeDasharray="6 5" />
        <rect x="92" y="48" width="44" height="58" rx="9" transform="rotate(-14 114 77)" fill={C.paper} stroke={C.blue} strokeWidth="3" />
        <rect x="256" y="166" width="42" height="58" rx="9" transform="rotate(14 277 195)" fill={C.paper} stroke={C.blue} strokeWidth="3" />
        {line('M138 98 L254 172', C.blue, 2.5, { strokeDasharray: '4 6' })}
      </g>
    ),
  },
  choking: {
    at: [[184, 78], [134, 104], [140, 142], [194, 142], [262, 226]],
    draw: (
      <g>
        <path d="M126 146 Q74 152 58 184 L66 278 H276 L284 184 Q262 152 206 146Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        <path d="M152 162 Q104 168 92 246 Q124 226 154 232Z" fill={tint(C.blue, 24)} stroke={C.blue} strokeWidth="2" />
        <path d="M184 162 Q236 168 248 246 Q214 226 184 232Z" fill={tint(C.blue, 24)} stroke={C.blue} strokeWidth="2" />
        <g transform="translate(60 -4) scale(.56)">
        <path d="M262 278 V186 Q290 160 286 104 Q280 24 200 22 Q128 22 118 84 L114 96 L96 122 Q94 130 108 131 L110 141 Q104 147 110 152 Q106 159 112 165 Q112 186 142 184 L148 184 Q146 214 118 232 V278Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        <path d="M108 142 Q150 130 184 138 Q200 142 202 164 L198 180 L176 180 Q176 160 150 156 Q126 156 108 146Z" fill={tint(C.red, 34)} stroke={FLESH_LINE} strokeWidth="1.5" />
        <path d="M120 156 Q150 148 172 166 Q160 178 132 172Z" fill={tint(C.red, 60)} />
        <path d="M116 112 Q150 96 190 112 Q206 122 206 164 H196 Q194 132 180 126 Q150 118 112 124Z" fill={tint(C.blue, 26)} stroke={C.blue} strokeWidth="1.5" />
        <path d="M170 178 L188 178 L186 276 H168Z" fill={tint(C.blue, 30)} stroke={C.blue} strokeWidth="2.5" />
        {[210, 224, 238, 252].map((y) => <React.Fragment key={y}>{line(`M168 ${y} H187`, C.blue, 2.5)}</React.Fragment>)}
        <path d="M192 176 L206 170 V276 H193Z" fill={FLESH} stroke={FLESH_LINE} strokeWidth="2" />
        {line('M170 176 Q174 158 188 154', C.gold, 6)}
        <circle cx="180" cy="192" r="9" fill={C.gold} stroke={C.ink} strokeWidth="2" />
        </g>
        <rect x="128" y="144" width="76" height="14" fill={SKIN} />
        {line('M172 140 V262', FLESH_LINE, 6)}
        {line('M159 140 V180 L136 200 M159 180 L200 200', C.blue, 8)}
        {line('M84 254 Q122 218 170 234 Q218 218 258 254', C.leaf, 7)}
        {line('M170 274 V248 M162 256 L170 247 L178 256', C.leaf, 4)}
      </g>
    ),
  },
  bleeding: {
    at: [[62, 94], [62, 146], [62, 220], [252, 206], [300, 150]],
    draw: (
      <SkinBlock>
        {line('M30 196 Q110 178 180 200 T330 192', C.blue, 8)}
        {line('M30 168 Q110 156 180 172 T330 160', C.red, 6)}
        {[92, 122, 240, 272].map((x) => <React.Fragment key={x}>{line(`M${x} 164 Q${x - 8} 134 ${x} 122 Q${x + 9} 134 ${x + 6} 164`, tint(C.red, 70), 2)}</React.Fragment>)}
        {line('M330 134 Q300 128 286 146 Q276 160 262 150', C.gold, 4)}
        <path d="M150 72 L178 192 L204 72Z" fill={C.paper} />
        {line('M150 74 L178 192 L204 74', C.red, 3)}
        <path d="M168 150 Q178 128 188 150 L178 192Z" fill={C.red} />
        <circle cx="178" cy="112" r="5" fill={C.red} /><circle cx="184" cy="94" r="3.5" fill={C.red} />
      </SkinBlock>
    ),
  },
  burn: {
    at: [[66, 60], [138, 60], [212, 60], [288, 60], [178, 166]],
    draw: (
      <SkinBlock>
        <Hair x={176} />
        <ellipse cx="102" cy="154" rx="12" ry="9" fill={tint(C.blue, 34)} stroke={C.blue} strokeWidth="2" />
        {line('M102 146 Q94 128 102 112 Q108 96 102 76', C.blue, 2)}
        <path d="M38 74 H92 V92 Q65 100 38 92Z" fill={tint(C.red, 55)} />
        <path d="M112 74 Q138 40 164 74Z" fill={tint(C.blue, 26)} stroke={C.red} strokeWidth="2" />
        <path d="M112 74 H164 V122 Q138 134 112 122Z" fill={tint(C.red, 58)} />
        <path d="M188 74 H238 V166 Q213 180 188 166Z" fill={tint(C.red, 74)} />
        <path d="M262 74 H316 V224 Q289 240 262 224Z" fill={tint(C.ink, 78)} />
        {line('M270 86 L282 110 L274 136 M300 84 L294 116 L306 150', C.warm, 2.5)}
      </SkinBlock>
    ),
  },
  heat: {
    at: [[180, 14], [204, 62], [150, 86], [116, 128], [180, 160]],
    draw: (
      <g>
        <circle cx="318" cy="40" r="20" fill={tint(C.gold, 70)} stroke={C.gold} strokeWidth="2.5" />
        {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <React.Fragment key={i}>{line(`M${(318 + Math.cos(a) * 27).toFixed(1)} ${(40 + Math.sin(a) * 27).toFixed(1)} L${(318 + Math.cos(a) * 34).toFixed(1)} ${(40 + Math.sin(a) * 34).toFixed(1)}`, C.gold, 3)}</React.Fragment>; })}
        {body(
          <g>
            {[[127, 100], [173, 100], [100, 150], [200, 150], [132, 280], [168, 280]].map(([x, y]) => (
              <rect key={`${x}${y}`} x={x - 13} y={y - 11} width="26" height="22" rx="6" fill={tint(C.blue, 45)} stroke={C.blue} strokeWidth="3" />
            ))}
            {[[76, 224], [224, 224], [126, 200], [176, 196], [124, 390], [176, 396], [130, 36]].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x} ${y} q-7 11 0 15 q7 -4 0 -15Z`} fill={C.blue} />
            ))}
          </g>
        )}
        {[96, 118, 140].map((y) => <React.Fragment key={y}>{line(`M34 ${y} q12 -9 24 0 t24 0`, C.blue, 3)}</React.Fragment>)}
      </g>
    ),
  },
  anaphylaxis: {
    at: [[180, 42], [160, 84], [196, 90], [138, 122], [178, 190]],
    draw: body(
      <g>
        <path d="M144 118 Q118 122 118 176 Q132 186 145 172Z" fill={tint(C.blue, 40)} stroke={C.blue} strokeWidth="2.5" />
        <path d="M156 118 Q182 122 182 176 Q168 186 155 172Z" fill={tint(C.blue, 40)} stroke={C.blue} strokeWidth="2.5" />
        <Heart x={160} y={160} s={0.8} />
        <ellipse cx="150" cy="72" rx="13" ry="7" fill={tint(C.red, 70)} stroke={C.red} strokeWidth="2" />
        {[[84, 198], [78, 226], [90, 176], [214, 200], [222, 228], [132, 226], [164, 236], [146, 214]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill={tint(C.red, 60)} />
        ))}
        <g transform="rotate(-8 60 336)">
          <rect x="22" y="326" width="62" height="20" rx="8" fill={C.paper} stroke={C.leaf} strokeWidth="4" />
          <rect x="84" y="330" width="10" height="12" fill={C.warm} />
          {line('M94 336 H106', C.ink, 3)}
        </g>
        <circle cx="116" cy="332" r="15" fill="none" stroke={C.red} strokeWidth="4" strokeDasharray="7 5" />
      </g>
    ),
  },
  seizure: {
    at: [[66, 86], [122, 150], [146, 236], [236, 214], [176, 92]],
    draw: (
      <g>
        <rect x="16" y="40" width="328" height="224" rx="16" fill={tint(C.leaf, 9)} stroke={C.base} strokeWidth="2" />
        {([['M202 128 L330 136', 28], ['M116 128 L118 184 L118 234', 20], ['M126 128 L208 128', 56]] as const).map(([d, w]) => (
          <React.Fragment key={d}>{line(d, SKIN_LINE, w + 4)}{line(d, d.startsWith('M126') ? tint(C.blue, 40) : SKIN, w)}</React.Fragment>
        ))}
        <ellipse cx="66" cy="122" rx="28" ry="24" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        <path d="M42 110 Q50 92 72 96 Q94 100 93 120 Q78 106 42 110Z" fill={tint(C.ink, 60)} />
        {line('M56 124 q4 3 8 0', C.ink, 2)}
        {([['M140 134 L112 166 L72 148', 18], ['M212 134 L236 198 L294 206', 28]] as const).map(([d, w]) => (
          <React.Fragment key={d}>{line(d, SKIN_LINE, w + 4)}{line(d, SKIN, w)}</React.Fragment>
        ))}
      </g>
    ),
  },
  teeth: {
    at: [[180, 40], [128, 92], [180, 122], [112, 146], [78, 232]],
    draw: (
      <g>
        <path d="M14 178 Q60 160 108 178 L116 278 H14Z M346 178 Q300 160 252 178 L244 278 H346Z" fill={BONE} stroke={BONE_LINE} strokeWidth="2" />
        {[[36, 206], [58, 244], [88, 210], [40, 262], [322, 206], [300, 244], [274, 214], [318, 262]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={tint(C.gold, 34)} />)}
        <path d="M14 150 Q70 118 112 136 Q104 158 110 180 Q60 162 14 180Z M346 150 Q290 118 248 136 Q256 158 250 180 Q300 162 346 180Z" fill={tint(C.red, 42)} stroke={FLESH_LINE} strokeWidth="2" />
        <path d="M110 132 Q92 60 118 38 Q134 24 156 38 Q180 50 204 38 Q226 24 242 38 Q268 60 250 132 Q252 214 232 268 Q224 278 216 264 Q204 192 180 178 Q156 192 144 264 Q136 278 128 268 Q108 214 110 132Z" fill={tint(C.gold, 28)} stroke={BONE_LINE} strokeWidth="2" />
        <path d="M110 134 Q92 60 118 38 Q134 24 156 38 Q180 50 204 38 Q226 24 242 38 Q268 60 250 134 Q242 130 240 118 Q246 78 230 62 Q206 58 180 72 Q154 58 130 62 Q114 78 120 118 Q118 130 110 134Z" fill={C.paper} stroke={C.ink} strokeWidth="2" />
        <path d="M148 98 Q180 84 212 98 Q222 130 214 150 Q226 200 222 252 Q210 190 180 156 Q150 190 138 252 Q134 200 146 150 Q138 130 148 98Z" fill={tint(C.red, 60)} stroke={C.red} strokeWidth="1.5" />
        {line('M180 104 V140 M196 112 Q204 170 220 236 M164 112 Q156 170 140 236', C.gold, 2)}
        <g transform="translate(26 20) rotate(45 66 98)">
          <rect x="6" y="88" width="70" height="12" rx="6" fill={C.leaf} />
          {[52, 58, 64, 70].map((x) => <React.Fragment key={x}>{line(`M${x} 100 V114`, C.leaf, 3)}</React.Fragment>)}
        </g>
      </g>
    ),
  },
  eye: {
    at: [[62, 140], [120, 140], [214, 62], [246, 112], [314, 178]],
    draw: (
      <g>
        <path d="M250 156 Q286 160 336 178 L330 204 Q286 190 246 182Z" fill={tint(C.gold, 50)} stroke={C.gold} strokeWidth="2" />
        <circle cx="180" cy="140" r="98" fill={C.paper} stroke={C.ink} strokeWidth="4" />
        <circle cx="180" cy="140" r="91" fill={tint(C.blue, 12)} />
        {line('M140 58 A91 91 0 1 1 140 222', C.warm, 7)}
        <path d="M98 88 Q44 140 98 192 Q88 140 98 88Z" fill={tint(C.blue, 30)} stroke={C.blue} strokeWidth="3" />
        {line('M104 84 L112 116 M104 196 L112 164', C.leaf, 9)}
        <ellipse cx="124" cy="140" rx="15" ry="33" fill={tint(C.blue, 38)} stroke={C.blue} strokeWidth="2.5" />
        {line('M18 122 L116 126 L266 138 M18 158 L116 154 L266 142', C.gold, 2, { strokeDasharray: '5 5' })}
        <path d="M268 126 Q260 140 268 154" fill="none" stroke={C.red} strokeWidth="8" strokeLinecap="round" />
        {line('M256 170 Q226 206 188 214 M256 164 Q230 96 196 72', C.red, 2)}
      </g>
    ),
  },
  ear: {
    at: [[116, 132], [170, 104], [202, 92], [276, 116], [258, 214]],
    draw: (
      <g>
        <path d="M84 40 H350 V262 H84Z" fill={tint(C.warm, 12)} />
        <path d="M70 34 Q18 40 24 118 Q28 158 48 178 Q50 214 76 216 Q100 212 96 172 L96 104 Q104 40 70 34Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="3" />
        {line('M80 62 Q46 58 46 112 Q48 134 64 142', SKIN_LINE, 4)}
        <path d="M66 118 Q110 100 170 112 L166 154 Q110 146 66 156Z" fill={tint(C.warm, 34)} stroke={SKIN_LINE} strokeWidth="2.5" />
        <circle cx="96" cy="148" r="5" fill={C.gold} /><circle cx="106" cy="147" r="4" fill={C.gold} />
        <path d="M172 106 H224 V166 L172 160Z" fill={C.paper} stroke={C.base} strokeWidth="2" />
        <path d="M222 158 Q268 190 310 248 L294 260 Q252 204 206 166Z" fill={tint(C.red, 24)} stroke={FLESH_LINE} strokeWidth="2" />
        {line('M172 108 Q162 132 168 158', C.red, 5)}
        {line('M172 132 L186 120 L198 128 L212 126', BONE_LINE, 7)}
        {line('M212 116 V136', BONE_LINE, 5)}
        {line('M226 96 Q214 52 246 52 Q268 58 252 98 M236 98 Q262 44 288 74 Q292 92 258 104', C.leaf, 7)}
        <path d="M222 120 Q236 96 262 100 Q300 106 298 138 Q292 166 264 162 Q240 156 246 136 Q254 120 270 128 Q280 138 268 144" fill="none" stroke={C.blue} strokeWidth="12" strokeLinecap="round" />
        {line('M296 128 Q320 122 346 126', C.gold, 8)}
        {[8, 0, -8].map((r, i) => <React.Fragment key={r}>{line(`M${6 + i * 5} ${120 - i * 4} q6 ${16 + i * 4} 0 ${32 + i * 8}`, C.blue, 2)}</React.Fragment>)}
      </g>
    ),
  },
  skin: {
    at: [[60, 62], [226, 104], [128, 118], [284, 172], [94, 162]],
    draw: (
      <SkinBlock>
        {[0, 1, 2, 3].map((i) => <React.Fragment key={i}>{line(`M44 ${134 + i * 13} q24 -10 48 0 t48 0 t48 0 t48 0`, tint(C.leaf, 60), 3)}</React.Fragment>)}
        {[156, 190, 224, 252].map((x) => (
          <g key={x}>{line(`M${x} 104 l-8 -10 M${x} 104 V90 M${x} 104 l8 -10`, C.ink, 2)}<circle cx={x} cy="104" r="5" fill={C.ink} /></g>
        ))}
        {line('M128 12 V104 M121 95 L128 105 L135 95', C.warm, 4)}
        {line('M284 12 V158 M277 149 L284 159 L291 149', C.red, 4)}
        <path d="M176 74 Q190 58 206 66 Q222 56 228 74Z" fill={C.ink} />
      </SkinBlock>
    ),
  },
  foot: {
    at: [[136, 40], [226, 66], [176, 108], [170, 56], [186, 244]],
    draw: (
      <g>
        <path d="M120 92 Q126 66 170 72 Q224 80 234 112 Q240 146 224 176 Q214 200 218 232 Q214 268 184 268 Q154 266 152 232 Q154 196 138 168 Q114 126 120 92Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="3" />
        {([[136, 44, 17, 22], [168, 42, 11, 17], [191, 49, 10, 15], [211, 60, 9, 13], [228, 75, 8, 11]] as const).map(([x, y, rx, ry]) => (
          <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} fill={SKIN} stroke={SKIN_LINE} strokeWidth="3" />
        ))}
        <ellipse cx="148" cy="112" rx="22" ry="20" fill={tint(C.red, 42)} />
        <ellipse cx="184" cy="108" rx="15" ry="16" fill={tint(C.red, 34)} />
        <ellipse cx="214" cy="118" rx="13" ry="16" fill={tint(C.red, 34)} />
        <ellipse cx="185" cy="240" rx="24" ry="20" fill={tint(C.red, 34)} />
        {[[136, 40], [191, 45], [228, 73]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="none" stroke={C.blue} strokeWidth="3" />)}
        {line('M154 58 V68 M180 60 V69', C.gold, 5)}
      </g>
    ),
  },
  pelvic: {
    at: [[136, 126], [128, 184], [178, 214], [240, 130], [276, 164]],
    draw: (
      <g>
        <path d="M60 14 Q34 90 58 170 Q70 226 150 262 H232 Q322 230 326 150 Q330 80 296 14Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        <path d="M290 28 Q304 90 292 134 Q286 166 264 184 L254 174 Q270 150 270 120 Q276 74 266 30Z" fill={BONE} stroke={BONE_LINE} strokeWidth="2.5" />
        <ellipse cx="82" cy="164" rx="17" ry="27" transform="rotate(-24 82 164)" fill={BONE} stroke={BONE_LINE} strokeWidth="2.5" />
        <path d="M108 140 Q104 96 144 98 Q178 104 170 140 Q160 166 140 168 Q116 166 108 140Z" fill={tint(C.gold, 40)} stroke={C.gold} strokeWidth="2.5" />
        {line('M137 166 Q134 196 126 232', C.gold, 8)}
        <path d="M120 86 Q124 48 164 52 Q192 58 190 96 L182 156 L172 156 L174 104 Q160 78 120 86Z" fill={tint(C.red, 34)} stroke={FLESH_LINE} strokeWidth="2" />
        {line('M176 156 Q176 196 168 236', FLESH_LINE, 7)}
        {line('M238 24 Q256 62 234 98 Q218 130 226 162 Q234 192 214 234', tint(C.warm, 46), 24)}
        {line('M92 184 Q150 232 206 210 Q238 200 262 182', C.leaf, 13)}
        {line('M154 204 V180 M147 188 L154 179 L161 188 M202 200 V176 M195 184 L202 175 L209 184', C.leaf, 3.5)}
      </g>
    ),
  },
  hands: {
    at: [[180, 34], [201, 122], [92, 146], [236, 176], [176, 256]],
    draw: (
      <g>
        {([['M176 178 L122 172 L88 124', 30], ['M154 140 L142 62', 26], ['M180 136 L180 40', 26], ['M206 140 L216 54', 26], ['M228 152 L252 88', 23], ['M178 214 V276', 62]] as const).map(([d, w]) => <React.Fragment key={d}>{line(d, SKIN_LINE, w + 5)}</React.Fragment>)}
        <rect x="136" y="126" width="104" height="112" rx="32" fill={SKIN} stroke={SKIN_LINE} strokeWidth="5" />
        {([['M176 178 L122 172 L88 124', 30], ['M154 140 L142 62', 26], ['M180 136 L180 40', 26], ['M206 140 L216 54', 26], ['M228 152 L252 88', 23], ['M178 214 V276', 62]] as const).map(([d, w]) => <React.Fragment key={d}>{line(d, SKIN, w)}</React.Fragment>)}
        <rect x="139" y="129" width="98" height="106" rx="30" fill={SKIN} />
        {line('M110 156 L88 124', tint(C.red, 48), 24)}
        {[[142, 60], [180, 38], [216, 52], [252, 87]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="12" fill={tint(C.red, 48)} />)}
        {line('M163 126 V118 M193 124 V114 M219 130 L222 118', tint(C.red, 62), 8)}
        {line('M150 250 H206', tint(C.red, 42), 14)}
        <path d="M226 150 Q238 176 226 208" fill="none" stroke={tint(C.red, 48)} strokeWidth="12" strokeLinecap="round" />
        {[[60, 60, 10], [44, 88, 6], [296, 160, 9], [312, 134, 6], [72, 210, 7], [290, 222, 11]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={tint(C.blue, 16)} stroke={C.blue} strokeWidth="2" />)}
      </g>
    ),
  },
  medicine: {
    at: [[218, 122], [180, 224], [132, 112], [180, 34], [240, 180]],
    draw: (
      <g>
        <path d="M152 0 V20 Q94 26 72 48 Q64 100 82 150 Q74 210 78 278 H282 Q286 210 278 150 Q296 100 288 48 Q266 26 208 20 V0Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        {line('M176 26 V250', C.red, 6)}{line('M186 26 V250', C.blue, 6)}
        <Kidney x={136} /><Kidney x={230} flip />
        <path d="M94 92 Q104 76 150 82 Q196 84 206 96 Q180 126 138 138 Q98 142 94 92Z" fill={tint(C.red, 66)} stroke={C.red} strokeWidth="2.5" />
        <path d="M196 74 Q200 92 214 88 Q248 84 246 118 Q240 154 200 152 Q182 150 180 142 Q206 140 208 122 Q206 104 190 98 L186 74Z" fill={tint(C.warm, 52)} stroke={C.warm} strokeWidth="2.5" />
        <rect x="136" y="172" width="90" height="82" rx="20" fill={SKIN} />
        {line('M146 184 H210 Q222 184 222 193 Q222 202 210 202 H152 Q140 202 140 211 Q140 220 152 220 H210 Q222 220 222 229 Q222 238 210 238 H158', C.warm, 11)}
        <g transform="rotate(-30 226 52)"><rect x="208" y="44" width="36" height="16" rx="8" fill={C.paper} stroke={C.leaf} strokeWidth="2.5" /><path d="M226 44 H236 A8 8 0 0 1 236 60 H226Z" fill={C.leaf} /></g>
      </g>
    ),
  },
  inhaler: {
    at: [[152, 34], [180, 88], [142, 136], [108, 188], [288, 214]],
    draw: (
      <g>
        <path d="M150 86 Q96 92 74 166 Q58 236 84 258 Q130 266 158 232 Q166 170 158 110Z" fill={tint(C.blue, 18)} stroke={C.blue} strokeWidth="2.5" />
        <path d="M210 86 Q264 92 286 166 Q302 236 276 258 Q236 264 214 232 Q196 206 202 110Z" fill={tint(C.blue, 18)} stroke={C.blue} strokeWidth="2.5" />
        <path d="M70 20 H146 Q190 18 192 56 L188 66 H172 Q172 46 146 44 H70Z" fill={tint(C.red, 30)} stroke={FLESH_LINE} strokeWidth="2.5" />
        {line('M180 60 V122', C.blue, 15)}
        {[74, 86, 98, 110].map((y) => <React.Fragment key={y}>{line(`M174 ${y} H186`, C.paper, 2.5)}</React.Fragment>)}
        {line('M180 120 L138 156 M180 120 L222 156', C.blue, 10)}
        {line('M138 156 L108 170 M138 156 L132 204 M222 156 L252 170 M222 156 L228 204', C.blue, 6)}
        {line('M108 170 L88 196 M108 170 L112 212 M132 204 L116 238 M132 204 L146 230 M252 170 L272 196 M252 170 L248 212 M228 204 L244 238 M228 204 L214 230', C.blue, 3)}
        {[[88, 200], [112, 216], [116, 242], [146, 234], [272, 200], [248, 216], [244, 242], [214, 234]].map(([x, y]) => (
          <g key={`${x}-${y}`} fill={tint(C.red, 40)} stroke={C.red} strokeWidth="1.2"><circle cx={x - 5} cy={y} r="5" /><circle cx={x + 5} cy={y} r="5" /><circle cx={x} cy={y + 7} r="5" /></g>
        ))}
        <path d="M14 22 H70 V42 H36 V74 H14Z" fill={C.leaf} /><rect x="16" y="2" width="18" height="24" rx="3" fill={C.base} stroke={C.ink} strokeWidth="1.5" />
        {[[84, 30], [100, 34], [118, 28], [166, 40], [180, 72], [178, 100], [160, 138], [204, 140]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={C.leaf} />)}
      </g>
    ),
  },
  glucose: {
    at: [[216, 66], [168, 104], [150, 170], [278, 160], [264, 68]],
    draw: (
      <g>
        {([[262, 128], [292, 146], [320, 170]] as const).map(([x, y]) => (
          <path key={x} d={`M${x - 12} 280 V${y + 12} Q${x - 12} ${y - 4} ${x} ${y - 4} Q${x + 12} ${y - 4} ${x + 12} ${y + 12} V280Z`} fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        ))}
        <path d="M106 280 V100 Q108 28 166 26 Q224 28 226 100 V280Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="3" />
        {[0, 1, 2, 3].map((i) => <React.Fragment key={i}>{line(`M${144 - i * 9} ${118 + i * 4} Q${146 - i * 7} ${76 - i * 10} 166 ${74 - i * 11} Q${186 + i * 7} ${76 - i * 10} ${188 + i * 9} ${118 + i * 4}`, SKIN_LINE, 1.8)}</React.Fragment>)}
        {line('M106 214 Q166 224 226 214', SKIN_LINE, 2)}
        {line('M150 210 Q136 180 146 156 Q126 146 128 120 M150 180 Q174 170 186 152 Q206 146 204 112 M146 156 Q166 150 186 152', C.red, 3)}
        <circle cx="168" cy="104" r="17" fill="none" stroke={C.red} strokeWidth="3" />{line('M156 116 L180 92', C.red, 3)}
        {[[216, 66], [116, 66]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="16" fill={tint(C.leaf, 30)} stroke={C.leaf} strokeWidth="3" />)}
        <path d="M240 22 q-14 21 0 29 q14 -8 0 -29Z" fill={C.red} />
        <rect x="252" y="30" width="78" height="16" rx="3" fill={C.paper} stroke={C.blue} strokeWidth="2.5" /><rect x="252" y="30" width="16" height="16" fill={tint(C.blue, 50)} />
      </g>
    ),
  },
  fever: {
    at: [[196, 96], [262, 146], [126, 76], [122, 164], [298, 254]],
    draw: (
      <g>
        <path d="M168 222 Q120 236 96 278 H334 Q322 232 250 220Z" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        <HeadProfile />
        <rect x="171" y="214" width="76" height="30" fill={SKIN} />
        <path d="M142 86 Q148 48 202 46 Q262 50 264 106 Q262 138 226 136 Q210 146 192 130 Q150 128 142 86Z" fill={tint(C.red, 26)} stroke={FLESH_LINE} strokeWidth="2.5" />
        {line('M158 84 q14 -16 26 0 t26 -4 t28 4 M176 62 q14 10 28 0 M212 112 q18 8 34 -8', FLESH_LINE, 2.5)}
        <circle cx="196" cy="116" r="9" fill={C.red} />
        <path d="M230 118 Q252 112 250 138 Q246 160 232 154 Q222 140 230 118Z" fill={SKIN} stroke={C.ink} strokeWidth="2.5" />
        <circle cx="136" cy="112" r="3.5" fill={C.ink} />
        {line('M106 158 H126', C.ink, 3)}
        <g transform="rotate(8 80 160)"><rect x="34" y="152" width="78" height="11" rx="5.5" fill={C.paper} stroke={C.blue} strokeWidth="2.5" /><rect x="42" y="155" width="26" height="5" fill={C.red} /></g>
        {line('M300 278 Q286 258 292 240', SKIN_LINE, 3)}
      </g>
    ),
  },
  fitness: {
    at: [[112, 164], [70, 140], [274, 112], [250, 146], [274, 228]],
    draw: (
      <g>
        {line('M20 262 H340', C.base, 4)}
        {line('M118 90 V262 M70 184 H118 M74 184 V262', C.ink, 6)}
        {line('M100 78 L104 164', SKIN_LINE, 34)}{line('M100 78 L104 164', tint(C.blue, 40), 30)}
        {line('M102 164 L48 164 L48 248 L34 254', SKIN_LINE, 26)}{line('M102 164 L48 164 L48 248 L34 254', SKIN, 22)}
        {line('M92 158 L56 158', tint(C.red, 62), 10)}
        <ellipse cx="108" cy="170" rx="14" ry="12" fill={tint(C.red, 62)} />
        {line('M96 88 L70 112 L96 118', SKIN_LINE, 15)}{line('M96 88 L70 112 L96 118', SKIN, 11)}
        <circle cx="96" cy="42" r="21" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        {line('M150 140 H186 M176 130 L187 140 L176 150', C.leaf, 5)}
        {line('M262 74 L262 142', SKIN_LINE, 42)}{line('M262 74 L262 142', tint(C.blue, 40), 38)}
        {line('M272 146 L272 250 L284 254', SKIN_LINE, 26)}{line('M272 146 L272 250 L284 254', SKIN, 22)}
        {line('M252 146 L238 194 L260 224', SKIN_LINE, 24)}{line('M252 146 L238 194 L260 224', SKIN, 20)}
        {line('M244 74 L226 138 M280 74 L300 138', SKIN_LINE, 15)}{line('M244 74 L226 138 M280 74 L300 138', SKIN, 11)}
        <rect x="248" y="98" width="28" height="34" rx="8" fill={tint(C.gold, 60)} />
        <ellipse cx="280" cy="150" rx="9" ry="13" fill={tint(C.red, 62)} /><ellipse cx="245" cy="150" rx="9" ry="13" fill={tint(C.red, 62)} />
        {line('M272 206 V240', tint(C.red, 62), 12)}
        <circle cx="262" cy="34" r="21" fill={SKIN} stroke={SKIN_LINE} strokeWidth="2.5" />
        {line('M330 20 V262', C.base, 6)}
      </g>
    ),
  },
};

const Marker: React.FC<{ n: number; x: number; y: number; on: boolean }> = ({ n, x, y, on }) => (
  <g>
    <circle cx={x} cy={y} r={on ? 14 : 11} fill={on ? C.red : C.ink} stroke={C.paper} strokeWidth="2.5" />
    <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.paper}>{n}</text>
  </g>
);

/** Drawing only — exported so tests can check that every marker sits inside the frame. */
export const SkillDrawing: React.FC<{ id: SkillId; active?: number; className?: string }> = ({ id, active = -1, className }) => (
  <svg viewBox="0 0 360 280" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    {FIGS[id].draw}
    {FIGS[id].at.map(([x, y], i) => <Marker key={i} n={i + 1} x={x} y={y} on={i === active} />)}
  </svg>
);

/** Figure with a clickable legend: choosing a part highlights its marker. */
export const SkillFigure: React.FC<{ skill: Skill }> = ({ skill }) => {
  const [active, setActive] = useState(0);
  return (
    <figure className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-center">
      <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/50">
        <SkillDrawing id={skill.id} active={active} className="mx-auto block h-auto w-full max-w-md" />
        <figcaption className="mt-1 text-center text-xs leading-relaxed text-slate-600 dark:text-slate-400">{skill.figureTitle}（簡化示意，非實際比例）</figcaption>
      </div>
      <ol className="space-y-1.5" aria-label={`${skill.figureTitle}：部位說明`}>
        {skill.parts.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`flex min-h-[44px] w-full gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                i === active ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40' : 'border-slate-200 hover:border-emerald-400 dark:border-slate-800'
              }`}
            >
              <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums ${i === active ? 'bg-red-700 text-white' : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100'}`} aria-hidden="true">{i + 1}</span>
              <span className="min-w-0 text-sm leading-relaxed">
                <strong className="text-slate-900 dark:text-white">{p.name}</strong>
                <span className="block text-slate-700 dark:text-slate-300">{p.role}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </figure>
  );
};

/** Head-to-toe map: every dot is a link. The list beside it repeats the same links as text. */
export const BodyMap: React.FC = () => (
  <svg viewBox="0 0 300 500" className="mx-auto block h-auto w-full max-w-[17rem]" role="group" aria-label="人體地圖：點選部位前往對應的實作技能" xmlns="http://www.w3.org/2000/svg">
    <Human />
    <path d="M144 118 Q116 122 116 176 Q132 186 145 172Z" fill={tint(C.blue, 34)} stroke={C.blue} strokeWidth="2" />
    <path d="M156 118 Q184 122 184 176 Q168 186 155 172Z" fill={tint(C.blue, 34)} stroke={C.blue} strokeWidth="2" />
    <Heart x={162} y={156} s={0.75} />
    <path d="M118 190 Q150 182 162 192 Q148 212 122 210Z" fill={tint(C.red, 55)} />
    <path d="M160 194 Q184 190 180 208 Q170 220 156 212Z" fill={tint(C.warm, 55)} />
    {line('M130 226 H168 Q174 226 174 232 Q174 238 168 238 H132 Q126 238 126 244 Q126 250 132 250 H166', C.warm, 6)}
    {BODY_MAP.map((m, i) => (
      <a key={m.skill} href={`#skills/${m.skill}`} aria-label={`${m.label}：${getSkill(m.skill)?.title}`} className="group focus-visible:outline-none">
        <circle cx={m.x} cy={m.y} r="16" fill="transparent" />
        <circle cx={m.x} cy={m.y} r="10.5" fill={C.leaf} stroke={C.paper} strokeWidth="2.5" className="group-hover:opacity-80 group-focus-visible:stroke-[5]" />
        <text x={m.x} y={m.y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.paper} aria-hidden="true">{i + 1}</text>
      </a>
    ))}
  </svg>
);
