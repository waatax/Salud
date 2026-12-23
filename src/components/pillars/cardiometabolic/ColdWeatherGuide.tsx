import React, { useState } from 'react';
import { ArrowRight, Check, ChevronRight, ExternalLink, Phone, ShieldAlert, X } from 'lucide-react';
import {
  assessColdBp,
  COLD_CONDITIONS,
  COLD_DAY,
  COLD_LIMITS,
  COLD_MYTHS,
  COLD_SOURCES,
  OTHER_DISEASES,
  TAIWAN_FACTS,
  type ColdBpLevel,
  type ColdConditionId,
  type ColdSourceId,
  type EvidenceStrength,
} from '../../../data/coldWeatherData';
import { Callout, DeepDive, NumberField, Panel, Section, SectionNav, type SectionDef } from '../obesity/tirzepatide/chapterUi';
import { BpSeasonChart, ColdResponseFigure, DayScene, ExcessDeathsChart } from './ColdWeatherFigures';

const SECTIONS: SectionDef[] = [
  { id: 'cold-why', label: '為什麼' },
  { id: 'cold-size', label: '風險多大' },
  { id: 'cold-bp', label: '高血壓' },
  { id: 'cold-heart', label: '心臟與血管' },
  { id: 'cold-day', label: '冷天的一天' },
  { id: 'cold-other', label: '其他疾病' },
  { id: 'cold-facts', label: '迷思與證據' },
];

const Cite: React.FC<{ ids: ColdSourceId[] }> = ({ ids }) => (
  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
    <span>依據：</span>
    {ids.map((id) => (
      <a key={id} href={COLD_SOURCES[id].url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-0.5 underline decoration-slate-300 underline-offset-2 hover:text-emerald-700 dark:decoration-slate-600 dark:hover:text-emerald-400">
        {COLD_SOURCES[id].label}
        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span className="sr-only">（開新視窗）</span>
      </a>
    ))}
  </p>
);

const Bullets: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-1.5">
    {items.map((t) => (
      <li key={t} className="flex gap-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

const BP_TONE: Record<ColdBpLevel, 'danger' | 'warn' | 'info' | 'tip'> = { emergency: 'danger', urgent: 'danger', low: 'warn', high: 'warn', ok: 'tip' };

const ColdBpChecker: React.FC = () => {
  const [sys, setSys] = useState<number>();
  const [dia, setDia] = useState<number>();
  const [symptoms, setSymptoms] = useState(false);
  const result = assessColdBp({ sys, dia, symptoms });
  const filled = sys !== undefined && dia !== undefined;
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <NumberField label="收縮壓（高的）" unit="mmHg" value={sys} onChange={setSys} min={60} max={280} placeholder="例如 138" />
          <NumberField label="舒張壓（低的）" unit="mmHg" value={dia} onChange={setDia} min={30} max={180} placeholder="例如 84" />
        </div>
        <label className="flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-xl border border-slate-300 p-3 text-sm leading-relaxed text-slate-800 dark:border-slate-700 dark:text-slate-200">
          <input type="checkbox" checked={symptoms} onChange={(e) => setSymptoms(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-700" />
          <span>現在有胸痛、呼吸困難、單側無力、說話不清、劇烈頭痛、視力改變或昏倒</span>
        </label>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">數字只在你的瀏覽器計算，不會儲存或上傳。</p>
      </div>
      <div aria-live="polite">
        {result ? (
          <Callout tone={BP_TONE[result.level]} title={result.title}>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              {result.steps.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Callout>
        ) : (
          <div className="grid h-full min-h-[120px] place-items-center rounded-xl border border-dashed border-slate-300 p-4 text-center text-sm leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-400">
            {filled ? '這組數字看起來不合理，請確認收縮壓與舒張壓有沒有填反。' : '填入剛量到的血壓，或最近 7 天的平均。'}
          </div>
        )}
      </div>
    </div>
  );
};

const ConditionPanel: React.FC = () => {
  const [active, setActive] = useState<ColdConditionId>('cad');
  const c = COLD_CONDITIONS.find((x) => x.id === active)!;
  return (
    <div className="space-y-3">
      <div role="group" aria-label="選擇疾病" className="flex flex-wrap gap-1.5">
        {COLD_CONDITIONS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={x.id === active}
            onClick={() => setActive(x.id)}
            className={`btn-tactile min-h-[44px] flex-1 whitespace-nowrap rounded-xl border px-3 py-2 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              x.id === active ? 'border-emerald-700 bg-emerald-700 text-white dark:bg-emerald-600' : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {x.tab}
          </button>
        ))}
      </div>
      <Panel>
        <div className="space-y-4">
          <div>
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-white">{c.name}</h3>
            <p className="mt-1 max-w-3xl text-base leading-relaxed text-slate-800 dark:text-slate-200">{c.link}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-3 dark:border-red-900 dark:bg-red-950/20">
              <h4 className="flex items-center gap-1.5 text-sm font-bold text-red-900 dark:text-red-200"><ShieldAlert className="h-4 w-4" aria-hidden="true" />要留意的症狀</h4>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-red-950 dark:text-red-100">
                {c.watch.map((w) => <li key={w}>{w}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="mb-1.5 text-sm font-bold text-slate-900 dark:text-white">可以怎麼做</h4>
              <Bullets items={c.todo} />
            </div>
          </div>
          <div className="space-y-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
            <p><strong className="text-slate-900 dark:text-white">研究看到什麼：</strong>{c.evidence}</p>
            <p><strong className="text-slate-900 dark:text-white">限制：</strong>{c.caveat}</p>
            <Cite ids={c.sources} />
          </div>
          <a href={`#${c.more.hash}`} className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-emerald-800 underline underline-offset-2 dark:text-emerald-300">
            {c.more.label}<ChevronRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Panel>
    </div>
  );
};

const STRENGTH_CLS: Record<EvidenceStrength, string> = {
  較強: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200',
  中等: 'bg-sky-100 text-sky-900 dark:bg-sky-950/60 dark:text-sky-200',
  有限: 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-slate-100',
};

export const ColdWeatherGuide: React.FC = () => (
  <article className="space-y-10" aria-label="天氣冷與心血管健康">
    <header className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-5 dark:border-sky-900 dark:from-sky-950/40 dark:to-salud-dark-surface sm:p-7">
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">天氣冷，怎麼保護心臟與血管</h2>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
        寒冷會讓血管收縮、血壓上升。有高血壓、心臟病、中風病史或 65 歲以上的人，冷天要多做三件事：
        <strong className="text-slate-900 dark:text-white">室內保持 18°C 以上、早晚量血壓、照常吃藥。</strong>
      </p>
      <p className="mt-3 flex items-start gap-2 text-sm font-semibold leading-relaxed text-red-800 dark:text-red-300">
        <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        胸痛、呼吸困難、臉歪、手無力、說話不清：立刻撥 119，不要等天亮，也不要自行開車。
      </p>
    </header>

    <SectionNav sections={SECTIONS} ariaLabel="本頁段落" />

    <Section id="cold-why" n={1} title="冷的時候，身體發生什麼事？" answer="身體為了保溫會收縮血管。血壓因此上升，心臟更費力；血管已經狹窄的人，心肌可能供氧不足。">
      <Panel><ColdResponseFigure /></Panel>
      <DeepDive title="深入一點：凝血、感染與溫差">
        <p><strong>血液較容易凝固：</strong>台灣兩個鄉鎮 2,877 人的研究發現，日均溫 20°C 以下時，多項凝血指標往較易凝血的方向改變。</p>
        <p><strong>感染加上寒冷：</strong>流感會引起發炎，增加心臟負擔。冬天的心血管風險，有一部分來自呼吸道感染。</p>
        <p><strong>溫差也有影響：</strong>台灣 2000–2019 年的資料顯示，日夜溫差與心肺疾病的關聯，和低溫本身差不多，有時更強。白天回暖時，早晚仍要保暖。</p>
        <Cite ids={['mechanism', 'twClot', 'fluMi', 'twDtr']} />
      </DeepDive>
    </Section>

    <Section id="cold-size" n={2} title="風險到底有多大？" answer="在 27 國的研究中，寒冷日的心血管超額死亡約為炎熱日的 4 倍，心衰竭患者受影響最大。台灣的資料也看得到寒冷的影響。">
      <Panel title="寒冷日與炎熱日的超額死亡"><ExcessDeathsChart /><div className="mt-2"><Cite ids={['mcc']} /></div></Panel>
      <div>
        <h3 className="mb-2 font-display text-base font-bold text-slate-900 dark:text-white">台灣的研究</h3>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {TAIWAN_FACTS.map((f) => (
            <li key={f.title} className="space-y-1 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-salud-dark-surface">
              <div className="font-display text-2xl font-extrabold tabular-nums text-sky-800 dark:text-sky-300">{f.value}</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{f.title}</div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.body}</p>
              <Cite ids={[f.source]} />
            </li>
          ))}
        </ul>
      </div>
      <Callout tone="info" title="怎麼看這些數字">
        這些是整個族群的平均。健康的人在某個冷天出事的機率仍然很低；原本風險就高的人，同樣的增幅影響更大。
      </Callout>
    </Section>

    <Section id="cold-bp" n={3} title="高血壓的人，冬天要怎麼調整？" answer="冬天的居家收縮壓平均比夏天高約 6 mmHg。先把房間弄暖、照常服藥並記錄血壓，再由醫師決定要不要調藥。">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Panel title="血壓在冬天高多少？"><BpSeasonChart /><div className="mt-2"><Cite ids={['bpSeason']} /></div></Panel>
        <Panel title="室內溫度比你想的重要">
          <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>日本約 2,900 人的居家量測顯示，室溫每低 10°C，早晨收縮壓平均高 <strong className="text-slate-900 dark:text-white">8.2 mmHg</strong>，晚上高 6.5 mmHg。年長者與女性更敏感。</p>
            <p>改善住宅隔熱後，早晨收縮壓平均降 <strong className="text-slate-900 dark:text-white">3.1 mmHg</strong>；高血壓患者降 7.7 mmHg。</p>
            <p>WHO 建議冬季室溫至少 18°C。長者、幼兒與慢性病患者可能需要更暖。</p>
            <Cite ids={['bpIndoor', 'bpHouse', 'who']} />
          </div>
        </Panel>
      </div>
      <Panel title="冷天血壓檢查" hint="輸入血壓，看下一步該做什麼。這個工具不能取代診斷。"><ColdBpChecker /></Panel>
      <Panel title="冬天量血壓與用藥">
        <Bullets items={[
          '在溫暖的房間靜坐 5 分鐘再量；剛從戶外回來先休息一下。',
          '早上量在如廁後、早餐與服藥前；晚上量在睡前。',
          '夏天曾減藥的人，入秋就開始記錄，回診時和醫師確認冬天的劑量。',
          '春天回暖後若頭暈或血壓偏低，也要回診，不要自行減藥。',
          '感冒時先告訴藥師你有高血壓。口服鼻塞藥長期影響的研究很少，結果也不確定；血壓控制不佳時更要先問。',
        ]} />
        <div className="mt-3"><Cite ids={['jsh', 'decongestant']} /></div>
        <a href="#cardiometabolic/BP_722" className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-emerald-800 underline underline-offset-2 dark:text-emerald-300">
          722 居家血壓怎麼量<ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Panel>
    </Section>

    <Section id="cold-heart" n={4} title="不同的心血管疾病，各要注意什麼？" answer="保暖與控制血壓是共同的基礎。每種病的警訊不同，選一種看。">
      <ConditionPanel />
    </Section>

    <Section id="cold-day" n={5} title="冷天的一天，可以怎麼過？" answer="風險常集中在受冷、用力與溫差同時出現的時候。把起床、出門、運動、洗澡和睡覺各改一點。">
      <ol className="space-y-3">
        {COLD_DAY.map((d) => (
          <li key={d.scene} className="grid grid-cols-1 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-salud-dark-surface sm:grid-cols-[13rem_1fr] sm:p-5">
            <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-900/50"><DayScene scene={d.scene} /></div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white"><span className="mr-2 text-sky-800 dark:text-sky-300">{d.when}</span>{d.title}</h3>
              <Bullets items={d.steps} />
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{d.why}</p>
              <Cite ids={d.sources} />
            </div>
          </li>
        ))}
      </ol>
    </Section>

    <Section id="cold-other" n={6} title="寒冷還會影響哪些疾病？" answer="呼吸道疾病的影響最需要預防，尤其是流感。血糖、關節、手指循環與情緒也可能在冬天變差。">
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {OTHER_DISEASES.map((d) => (
          <li key={d.name} className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-salud-dark-surface">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{d.name}</h3>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STRENGTH_CLS[d.strength]}`}>證據{d.strength}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{d.what}</p>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"><strong className="text-slate-900 dark:text-white">怎麼做：</strong>{d.todo}</p>
            <Cite ids={d.sources} />
          </li>
        ))}
      </ul>
    </Section>

    <Section id="cold-facts" n={7} title="哪些說法不對？證據又有多可靠？" answer="寒冷與心血管疾病的關聯在許多國家都一致，但大多來自觀察研究。保暖措施能減少多少心肌梗塞，還沒有大型試驗回答。">
      <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-salud-dark-surface">
        {COLD_MYTHS.map((m) => (
          <li key={m.myth} className="space-y-1.5 p-4">
            <h3 className="flex gap-1.5 text-base font-bold text-slate-900 dark:text-white"><X className="mt-1 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" /><span><span className="sr-only">迷思：</span>{m.myth}</span></h3>
            <p className="flex gap-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" /><span>{m.fact}</span></p>
            <Cite ids={m.sources} />
          </li>
        ))}
      </ul>
      <DeepDive title="研究限制與還不確定的事">
        <ul className="list-disc space-y-1.5 pl-5">
          {COLD_LIMITS.map((l) => <li key={l}>{l}</li>)}
        </ul>
        <Cite ids={['meta', 'bpHouse', 'fluMeta']} />
      </DeepDive>
      <DeepDive title={`全部參考資料（${Object.keys(COLD_SOURCES).length} 筆）`}>
        <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {Object.entries(COLD_SOURCES).map(([id, s]) => (
            <li key={id}><a href={s.url} target="_blank" rel="noreferrer noopener" className="underline decoration-slate-300 underline-offset-2 hover:text-emerald-700 dark:hover:text-emerald-400">{s.label}<span className="sr-only">（開新視窗）</span></a></li>
          ))}
        </ul>
      </DeepDive>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">本頁提供健康教育，不能取代診斷或處方。文獻核對日期：2026 年 12 月。</p>
    </Section>
  </article>
);
