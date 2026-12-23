import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Printer, RotateCcw, Trash2 } from 'lucide-react';
import {
  assessChairStand, assessFever, assessGlucose, weeklyListeningMinutes,
  type FeverAge, type SkillTimer, type SkillTool, type ToolResult,
} from '../../data/skills';
import { Callout, Choice, NumberField } from '../pillars/obesity/tirzepatide/chapterUi';

const BTN = 'btn-tactile inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600';
const PRIMARY = `${BTN} bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600`;
const SECONDARY = `${BTN} border border-slate-300 bg-white text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200`;

/** Short beep. Audio is optional: every tool also shows its state on screen. */
function useBeep() {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => { void ctx.current?.close(); }, []);
  /** Must first be called from a click, or browsers keep the context silent. */
  return useRef((freq = 880, ms = 70) => {
    try {
      ctx.current ??= new AudioContext();
      const c = ctx.current;
      if (c.state === 'suspended') void c.resume();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.18, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + ms / 1000);
      osc.connect(gain).connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + ms / 1000);
    } catch {
      /* no audio available */
    }
  }).current;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Which phase a given elapsed second falls in, and how long is left in it. */
export function phaseAt(phases: SkillTimer['phases'], elapsed: number) {
  let start = 0;
  for (let i = 0; i < phases.length; i++) {
    const end = start + phases[i].seconds;
    if (elapsed < end) return { index: i, left: end - elapsed };
    start = end;
  }
  return { index: phases.length, left: 0 };
}

/** Phase timer driven by the clock, so a background tab or sleeping phone does not fall behind. */
export const GuidedTimer: React.FC<{ timer: SkillTimer }> = ({ timer }) => {
  const total = useMemo(() => timer.phases.reduce((n, p) => n + p.seconds, 0), [timer]);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const base = useRef(0);
  const beep = useBeep();
  const { index, left } = phaseAt(timer.phases, elapsed);
  const done = index >= timer.phases.length;

  useEffect(() => {
    if (!running) return;
    const started = Date.now() - base.current * 1000;
    const id = window.setInterval(() => {
      const now = Math.min(total, Math.floor((Date.now() - started) / 1000));
      base.current = now;
      setElapsed(now);
      if (now >= total) setRunning(false);
    }, 200);
    return () => window.clearInterval(id);
  }, [running, total]);

  useEffect(() => {
    if (elapsed > 0) beep(done ? 1040 : 760, done ? 400 : 140);
    // Beep on phase changes only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const toggle = () => {
    if (done) { base.current = 0; setElapsed(0); }
    beep(660, 60);
    setRunning(done ? true : !running);
  };
  const reset = () => { setRunning(false); base.current = 0; setElapsed(0); };

  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{timer.hint}</p>
      <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-900/50">
        <p className="text-base font-bold text-slate-900 dark:text-white" aria-live="polite">{done ? '完成' : timer.phases[index].label}</p>
        <p className="font-display text-5xl font-extrabold tabular-nums text-emerald-800 dark:text-emerald-300" role="timer">{mmss(left)}</p>
        <div className="mx-auto mt-3 h-2 max-w-md overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" aria-hidden="true">
          <div className="h-full rounded-full bg-emerald-600" style={{ width: `${(elapsed / total) * 100}%` }} />
        </div>
        {timer.phases.length > 1 && <p className="mt-1.5 text-xs tabular-nums text-slate-600 dark:text-slate-400">第 {Math.min(index + 1, timer.phases.length)} / {timer.phases.length} 段・全長 {mmss(total)}</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={toggle} className={PRIMARY}>
          {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {running ? '暫停' : done ? '再做一次' : elapsed > 0 ? '繼續' : '開始計時'}
        </button>
        <button type="button" onClick={reset} disabled={elapsed === 0} className={`${SECONDARY} disabled:opacity-50`}><RotateCcw className="h-4 w-4" aria-hidden="true" />重設</button>
      </div>
    </div>
  );
};

const BPM = 110;
const Metronome: React.FC = () => {
  const [beats, setBeats] = useState(0);
  const [running, setRunning] = useState(false);
  const beep = useBeep();
  const seconds = Math.floor((beats * 60) / BPM);
  const finished = seconds >= 120;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setBeats((b) => b + 1), 60_000 / BPM);
    return () => window.clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (!running) return;
    if (finished) { setRunning(false); beep(1040, 500); } else beep(beats % 30 === 0 ? 1040 : 780, 50);
    // One sound per beat.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beats]);

  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">每分鐘 {BPM} 下。跟著聲音和圓圈壓枕頭，滿 2 分鐘就該換手。真的遇到狀況時，請聽 119 執勤人員的指示。</p>
      <div className="flex flex-col items-center gap-2 rounded-xl bg-slate-50 p-4 dark:bg-slate-900/50">
        <div className={`grid h-28 w-28 place-items-center rounded-full border-4 border-red-700 text-red-800 dark:border-red-400 dark:text-red-200 ${beats % 2 ? 'scale-90 bg-red-200 dark:bg-red-900/60' : 'bg-red-50 dark:bg-red-950/30'} motion-safe:transition-transform motion-safe:duration-150`}>
          <span className="font-display text-4xl font-extrabold tabular-nums">{beats === 0 ? 0 : ((beats - 1) % 30) + 1}</span>
        </div>
        <p className="text-sm tabular-nums text-slate-700 dark:text-slate-300">共 {beats} 下・{mmss(Math.min(seconds, 120))} / 2:00</p>
        <p className="sr-only" aria-live="polite">{finished ? '2 分鐘到，請換手' : running ? '節拍進行中' : ''}</p>
        {finished && <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">2 分鐘到，換手。</p>}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" className={PRIMARY} onClick={() => { beep(780, 50); if (finished) setBeats(0); setRunning(!running); }}>
          {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{running ? '停止' : finished ? '再壓一輪' : '開始節拍'}
        </button>
        <button type="button" className={`${SECONDARY} disabled:opacity-50`} disabled={beats === 0} onClick={() => { setRunning(false); setBeats(0); }}><RotateCcw className="h-4 w-4" aria-hidden="true" />歸零</button>
      </div>
    </div>
  );
};

const AmslerGrid: React.FC = () => {
  const [eye, setEye] = useState<'right' | 'left'>('right');
  const [seen, setSeen] = useState<Record<string, 'ok' | 'odd'>>({});
  return (
    <div className="space-y-3">
      <Choice legend="現在檢查哪一眼？" columns={2} value={eye} onChange={setEye} options={[{ value: 'right', label: '右眼（遮住左眼）' }, { value: 'left', label: '左眼（遮住右眼）' }]} />
      <div className="mx-auto max-w-xs rounded-xl bg-white p-3">
        <svg viewBox="0 0 200 200" className="block h-auto w-full" role="img" aria-label="阿姆斯勒方格：20 乘 20 的格線，中央有一個黑點">
          {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${i * 10} 0V200M0 ${i * 10}H200`} stroke="#111" strokeWidth={i % 20 ? 0.7 : 1.6} />)}
          <circle cx="100" cy="100" r="3.6" fill="#111" />
        </svg>
      </div>
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">距離 30 至 38 公分，盯著中央黑點。有沒有線變彎、模糊、變暗或消失？</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={seen[eye] === 'ok'} className={SECONDARY} onClick={() => setSeen({ ...seen, [eye]: 'ok' })}>都是直的、清楚</button>
        <button type="button" aria-pressed={seen[eye] === 'odd'} className={SECONDARY} onClick={() => setSeen({ ...seen, [eye]: 'odd' })}>有彎曲或缺角</button>
      </div>
      <div aria-live="polite">
        {Object.values(seen).includes('odd')
          ? <Callout tone="danger" title="儘快看眼科">把哪一眼、哪個位置看起來不對記下來，告訴醫師。如果是突然發生，今天就去。</Callout>
          : seen.left && seen.right
            ? <Callout tone="tip" title="兩眼都沒有發現異常">這不能排除青光眼或糖尿病視網膜病變。定期眼科檢查仍要做。</Callout>
            : seen[eye] === 'ok' && <Callout tone="info">這一眼完成了，換另一眼。</Callout>}
      </div>
    </div>
  );
};

const Result: React.FC<{ r: ToolResult | null; empty: string }> = ({ r, empty }) => (
  <div aria-live="polite">
    {r ? <Callout tone={r.tone} title={r.title}>{r.body}</Callout> : <p className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-600 dark:border-slate-700 dark:text-slate-400">{empty}</p>}
  </div>
);

const FitnessCheck: React.FC = () => {
  const [age, setAge] = useState<number>();
  const [sex, setSex] = useState<'male' | 'female'>('female');
  const [reps, setReps] = useState<number>();
  const [balance, setBalance] = useState<'unset' | 'yes' | 'no'>('unset');
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <NumberField label="年齡" unit="歲" value={age} onChange={setAge} min={18} max={110} placeholder="例如 68" />
        <NumberField label="30 秒坐站" unit="次" value={reps} onChange={setReps} min={0} max={60} placeholder="例如 13" />
      </div>
      <Choice legend="參考值" columns={2} value={sex} onChange={setSex} options={[{ value: 'female', label: '女性' }, { value: 'male', label: '男性' }]} />
      <Choice legend="單腳站能撐 10 秒嗎？" columns={3} value={balance} onChange={setBalance} options={[{ value: 'unset', label: '還沒測' }, { value: 'yes', label: '可以' }, { value: 'no', label: '不行' }]} />
      <Result r={assessChairStand(age, sex, reps)} empty="填入年齡與次數，看腿力在哪裡。" />
      {balance === 'no' && <Callout tone="warn" title="平衡需要練習">每天在流理台旁，手輕扶檯面練單腳站，每腳 3 次。走路不穩或跌倒過，先請專業人員評估。</Callout>}
      {balance === 'yes' && <Callout tone="tip" title="平衡過關">維持每週練習，也可以試試邊刷牙邊單腳站，旁邊留手扶的地方。</Callout>}
    </div>
  );
};

const NoiseTool: React.FC = () => {
  const [db, setDb] = useState(85);
  const min = weeklyListeningMinutes(db);
  const text = min >= 60 ? `約 ${(min / 60).toFixed(min >= 600 ? 0 : 1)} 小時` : `約 ${min >= 10 ? Math.round(min) : min.toFixed(1)} 分鐘`;
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
        平均音量：<span className="tabular-nums">{db} 分貝</span>
        <input type="range" min={75} max={110} step={1} value={db} onChange={(e) => setDb(Number(e.target.value))} aria-valuetext={`${db} 分貝，每週${text}`} className="mt-2 block h-11 w-full" />
      </label>
      <div className="rounded-xl bg-slate-50 p-4 text-center dark:bg-slate-900/50" aria-live="polite">
        <p className="text-sm text-slate-700 dark:text-slate-300">每週安全聆聽上限</p>
        <p className="font-display text-3xl font-extrabold tabular-nums text-emerald-800 dark:text-emerald-300">{text}</p>
      </div>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">以每週 80 分貝 40 小時為基準，每增加 3 分貝，時間減半。這是估算，會和 WHO 表格的整數略有差異。</p>
    </div>
  );
};

const GlucoseTool: React.FC = () => {
  const [value, setValue] = useState<number>();
  const [alert, setAlert] = useState<'yes' | 'no'>('yes');
  return (
    <div className="space-y-3">
      <Choice legend="他現在清醒、能吞嚥嗎？" columns={2} value={alert} onChange={setAlert} options={[{ value: 'yes', label: '清醒，可以吞' }, { value: 'no', label: '叫不醒或不能吞' }]} />
      <NumberField label="剛測到的血糖" unit="mg/dL" value={value} onChange={setValue} min={10} max={1000} placeholder="例如 62" />
      <Result r={assessGlucose(value, alert === 'yes')} empty="填入血糖，看下一步。" />
    </div>
  );
};

const FeverTool: React.FC = () => {
  const [age, setAge] = useState<FeverAge>('child');
  const [temp, setTemp] = useState<number>();
  const [warning, setWarning] = useState(false);
  return (
    <div className="space-y-3">
      <Choice legend="年齡" columns={2} value={age} onChange={setAge} options={[{ value: 'u3m', label: '未滿 3 個月' }, { value: 'm3to6', label: '3 至 6 個月' }, { value: 'child', label: '6 個月以上兒童' }, { value: 'adult', label: '成人' }]} />
      <NumberField label="體溫" unit="°C" value={temp} onChange={setTemp} min={34} max={43} step={0.1} placeholder="例如 38.4" />
      <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-xl border border-slate-300 p-3 text-sm leading-relaxed text-slate-800 dark:border-slate-700 dark:text-slate-200">
        <input type="checkbox" checked={warning} onChange={(e) => setWarning(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-700" />
        <span>有以下任一項：叫不太醒、呼吸困難、抽搐、脖子僵硬、壓不退的紫斑、嘴唇發紫</span>
      </label>
      <Result r={assessFever(age, temp, warning)} empty="填入體溫，看下一步。" />
    </div>
  );
};

const CARD_FIELDS = [
  { id: 'name', label: '姓名', placeholder: '王小明' },
  { id: 'contact', label: '緊急聯絡人與電話', placeholder: '家人姓名、手機' },
  { id: 'allergy', label: '過敏的藥物或食物', placeholder: '沒有就寫「無」' },
  { id: 'disease', label: '疾病與手術', placeholder: '例如：高血壓、心臟支架' },
  { id: 'meds', label: '正在吃的藥（藥名、劑量、時間）', placeholder: '一行一種' },
  { id: 'supps', label: '保健品與中藥', placeholder: '例如：魚油、維生素 D' },
] as const;

const cell = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Print markup for the card. User text is escaped because it is written into a new document. */
export function medCardHtml(values: Record<string, string>, date: string): string {
  const rows = CARD_FIELDS.map((f) => `<tr><th>${f.label}</th><td>${cell(values[f.id]?.trim() || '　')}</td></tr>`).join('');
  return `<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>隨身用藥卡</title><style>body{font:14px/1.6 "Noto Sans TC","Microsoft JhengHei",sans-serif;margin:24px;color:#111}table{border-collapse:collapse;width:100%;max-width:560px}th,td{border:1px solid #555;padding:8px;text-align:left;vertical-align:top;white-space:pre-wrap}th{width:36%;background:#eee}h1{font-size:18px}</style><h1>隨身用藥卡（更新日期 ${cell(date)}）</h1><table>${rows}</table><p>緊急時請撥 119，並把這張卡交給醫護人員。</p></html>`;
}

const MedCard: React.FC = () => {
  const [v, setV] = useState<Record<string, string>>({});
  const [note, setNote] = useState('');
  const filled = Object.values(v).some((x) => x.trim());
  const print = () => {
    // A hidden frame prints only the card and leaves nothing behind.
    const frame = document.createElement('iframe');
    frame.title = '列印用藥卡';
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
    frame.onload = () => {
      try {
        frame.contentWindow?.focus();
        frame.contentWindow?.print();
        setNote('已開啟列印視窗，也可以選擇另存為 PDF。');
      } catch {
        setNote('這個瀏覽器無法列印，請改用截圖保存。');
      }
      window.setTimeout(() => frame.remove(), 60_000);
    };
    frame.srcdoc = medCardHtml(v, new Date().toLocaleDateString('zh-TW'));
    document.body.appendChild(frame);
  };
  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">內容只留在這個頁面，不會儲存或上傳。離開頁面就會消失，請先列印。</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CARD_FIELDS.map((f) => (
          <label key={f.id} className={`block ${f.id === 'meds' ? 'sm:col-span-2' : ''}`}>
            <span className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-200">{f.label}</span>
            <textarea rows={f.id === 'meds' ? 4 : 2} autoComplete="off" value={v[f.id] ?? ''} placeholder={f.placeholder} onChange={(e) => setV({ ...v, [f.id]: e.target.value })} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={`${PRIMARY} disabled:opacity-50`} disabled={!filled} onClick={print}><Printer className="h-4 w-4" aria-hidden="true" />列印用藥卡</button>
        <button type="button" className={`${SECONDARY} disabled:opacity-50`} disabled={!filled} onClick={() => { setV({}); setNote(''); }}><Trash2 className="h-4 w-4" aria-hidden="true" />清空</button>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400" aria-live="polite">{note}</p>
    </div>
  );
};

export const TOOL_TITLE: Record<SkillTool, string> = {
  metronome: 'CPR 節拍器',
  amsler: '阿姆斯勒方格',
  medcard: '隨身用藥卡',
  fitness: '對照同年齡參考值',
  noise: '每週能安全聽多久？',
  glucose: '血糖下一步',
  fever: '發燒下一步',
};

const TOOLS: Record<SkillTool, React.FC> = {
  metronome: Metronome, amsler: AmslerGrid, medcard: MedCard, fitness: FitnessCheck, noise: NoiseTool, glucose: GlucoseTool, fever: FeverTool,
};

export const SkillToolView: React.FC<{ tool: SkillTool }> = ({ tool }) => {
  const Tool = TOOLS[tool];
  return <Tool />;
};
