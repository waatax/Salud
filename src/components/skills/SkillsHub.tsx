import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, ExternalLink, Phone, Repeat2, ShieldAlert, Timer, X } from 'lucide-react';
import { BODY_MAP, getSkill, SKILL_GROUPS, SKILL_SOURCES, SKILLS, type Skill, type SkillQuiz } from '../../data/skills';
import { daysSince, skillStatus, useSkillLog } from '../../hooks/useSkillLog';
import { hashSegment } from '../../config/routes';
import { Callout, DataTable, DeepDive, Panel, Section, SectionNav, type SectionDef } from '../pillars/obesity/tirzepatide/chapterUi';
import { BodyMap, SkillDrawing, SkillFigure } from './SkillFigures';
import { GuidedTimer, SkillToolView, TOOL_TITLE } from './SkillTools';

const LINK = 'inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-emerald-800 underline underline-offset-2 dark:text-emerald-300';

const Quiz: React.FC<{ quiz: SkillQuiz }> = ({ quiz }) => {
  const [pick, setPick] = useState<number>();
  const answered = pick !== undefined;
  return (
    <div className="space-y-3">
      <p className="text-base font-bold leading-relaxed text-slate-900 dark:text-white">{quiz.question}</p>
      <div className="grid gap-2" role="group" aria-label="選項">
        {quiz.options.map((o, i) => {
          const right = answered && i === quiz.answer;
          const wrong = answered && i === pick && i !== quiz.answer;
          return (
            <button key={o} type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm leading-relaxed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
              right ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
                : wrong ? 'border-red-500 bg-red-50 text-red-950 dark:bg-red-950/30 dark:text-red-100'
                  : 'border-slate-300 text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-200'}`}>
              {right ? <Check className="h-4 w-4 shrink-0" aria-hidden="true" /> : wrong ? <X className="h-4 w-4 shrink-0" aria-hidden="true" /> : <span className="h-4 w-4 shrink-0 rounded-full border border-current opacity-50" aria-hidden="true" />}
              <span>{o}{right && <span className="sr-only">（正確答案）</span>}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">{answered && <Callout tone={pick === quiz.answer ? 'tip' : 'warn'} title={pick === quiz.answer ? '答對了' : '再想一下'}>{quiz.why}</Callout>}</div>
    </div>
  );
};

const PracticeLog: React.FC<{ skill: Skill }> = ({ skill }) => {
  const { log, markToday, clear } = useSkillLog();
  const last = log[skill.id];
  const status = skillStatus(last, skill.refreshDays);
  const ago = last ? daysSince(last) : 0;
  return (
    <div className="space-y-3">
      <p className="text-base leading-relaxed text-slate-800 dark:text-slate-200">{skill.drill}</p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => markToday(skill.id)} className="btn-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />今天練過了
        </button>
        {last && <button type="button" onClick={() => clear(skill.id)} className="min-h-[44px] text-sm text-slate-600 underline underline-offset-2 dark:text-slate-400">清除紀錄</button>}
      </div>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400" aria-live="polite">
        {status === 'new' ? `還沒有練習紀錄。建議每 ${skill.refreshDays} 天複習一次。`
          : status === 'due' ? `上次練習是 ${ago} 天前，該複習了。`
            : `${ago <= 0 ? '今天練過了' : `${ago} 天前練過`}，再過 ${skill.refreshDays - Math.max(0, ago)} 天複習。`}
        紀錄只存在這台裝置。
      </p>
    </div>
  );
};

const SkillPage: React.FC<{ skill: Skill }> = ({ skill }) => {
  const i = SKILLS.indexOf(skill);
  const next = SKILLS[(i + 1) % SKILLS.length];
  const hasTool = Boolean(skill.tool || skill.timer);
  const sections: SectionDef[] = [
    { id: 'sk-body', label: '構造圖' },
    { id: 'sk-steps', label: '步驟' },
    ...(hasTool ? [{ id: 'sk-tool', label: '工具' }] : []),
    { id: 'sk-table', label: '對照表' },
    { id: 'sk-mistakes', label: '常見錯誤' },
    { id: 'sk-help', label: '注意與求助' },
    { id: 'sk-practice', label: '練習' },
  ];
  const n = (id: string) => sections.findIndex((s) => s.id === id) + 1;
  return (
    <article className="space-y-10" aria-label={skill.title}>
      <header className="space-y-3">
        <a href="#skills" className={LINK}><ArrowLeft className="h-4 w-4" aria-hidden="true" />全部技能</a>
        {skill.emergency && (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
            <p className="flex min-w-0 flex-1 basis-64 gap-2 text-base font-bold leading-relaxed text-red-900 dark:text-red-100"><ShieldAlert className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />{skill.emergency}</p>
            <a href="tel:119" className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white hover:bg-red-800"><Phone className="h-4 w-4" aria-hidden="true" />撥打 119</a>
          </div>
        )}
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{skill.title}</h1>
        <p className="max-w-3xl border-l-4 border-emerald-500 pl-3 text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">{skill.answer}</p>
        <p className="max-w-3xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{skill.why}</p>
      </header>

      <SectionNav sections={sections} ariaLabel="本頁段落" />

      <Section id="sk-body" n={n('sk-body')} title="先看懂身體" answer="點選部位名稱，圖上對應的編號會變色放大。">
        <Panel><SkillFigure skill={skill} /></Panel>
      </Section>

      <Section id="sk-steps" n={n('sk-steps')} title="一步一步做" answer={`共 ${skill.steps.length} 步，照順序做。`}>
        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {skill.steps.map((s, k) => (
            <li key={s.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-salud-dark-surface">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-700 font-display text-base font-extrabold tabular-nums text-white dark:bg-emerald-600" aria-hidden="true">{k + 1}</span>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-0.5 text-base leading-relaxed text-slate-700 dark:text-slate-300">{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {hasTool && (
        <Section id="sk-tool" n={n('sk-tool')} title="邊做邊用" answer="打開工具，現在就試一次。">
          <div className={`grid grid-cols-1 gap-4 ${skill.tool && skill.timer ? 'lg:grid-cols-2' : ''}`}>
            {skill.timer && <Panel title={skill.timer.title}><GuidedTimer timer={skill.timer} /></Panel>}
            {skill.tool && <Panel title={TOOL_TITLE[skill.tool]}><SkillToolView tool={skill.tool} /></Panel>}
          </div>
        </Section>
      )}

      <Section id="sk-table" n={n('sk-table')} title="一張表看懂" answer={skill.table.caption}>
        <DataTable caption={skill.table.caption} head={skill.table.head.map((h) => h || '項目')} rows={skill.table.rows} />
      </Section>

      <Section id="sk-mistakes" n={n('sk-mistakes')} title="這些做法要改掉" answer="左邊是常見做法，右邊是比較好的做法。">
        <ul className="space-y-2">
          {skill.mistakes.map((m) => (
            <li key={m.wrong} className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-salud-dark-surface md:grid-cols-2 md:gap-5">
              <p className="flex gap-2 text-base leading-relaxed text-slate-700 dark:text-slate-300"><X className="mt-1 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" /><span><span className="sr-only">常見做法：</span>{m.wrong}</span></p>
              <p className="flex gap-2 text-base leading-relaxed text-slate-900 dark:text-white"><Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" /><span><span className="sr-only">較好的做法：</span>{m.right}</span></p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="sk-help" n={n('sk-help')} title="遇到這些情況要特別注意" answer="先記住這幾種情況，和各自該做的事。沒有寫做法的，請就醫。">
        <Callout tone={skill.group === 'emergency' ? 'danger' : 'warn'}>
          <ul className="list-disc space-y-1.5 pl-4 text-base leading-relaxed">{skill.flags.map((f) => <li key={f}>{f}</li>)}</ul>
        </Callout>
      </Section>

      <Section id="sk-practice" n={n('sk-practice')} title="確認自己學會了" answer="先答一題，再做一次今天的練習。">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Panel title="小測驗"><Quiz quiz={skill.quiz} /></Panel>
          <Panel title="今天的練習"><PracticeLog skill={skill} /></Panel>
        </div>
      </Section>

      <DeepDive title="證據來源與限制">
        <p>{skill.caveat}</p>
        <ul className="space-y-1">
          {skill.sources.map((id) => (
            <li key={id}><a href={SKILL_SOURCES[id].url} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 underline decoration-slate-300 underline-offset-2 hover:text-emerald-700 dark:hover:text-emerald-400">{SKILL_SOURCES[id].label}<ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" /><span className="sr-only">（開新視窗）</span></a></li>
          ))}
        </ul>
        <p>本頁是健康教育，不能取代診斷、處方或實體急救訓練。核對日期：2026 年 12 月。</p>
      </DeepDive>

      <nav aria-label="延伸閱讀" className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-slate-200 pt-4 dark:border-slate-800">
        {skill.related.map((r) => <a key={r.hash} href={`#${r.hash}`} className={LINK}>{r.label}<ChevronRight className="h-4 w-4" aria-hidden="true" /></a>)}
        <a href={`#skills/${next.id}`} className={`${LINK} sm:ml-auto`}>下一項：{next.short}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
      </nav>
    </article>
  );
};

const STATUS = {
  new: { text: '還沒練', cls: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
  fresh: { text: '已練習', cls: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200' },
  due: { text: '該複習', cls: 'bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200' },
} as const;

const Landing: React.FC = () => {
  const { log } = useSkillLog();
  const practised = SKILLS.filter((s) => log[s.id]).length;
  const due = SKILLS.filter((s) => skillStatus(log[s.id], s.refreshDays) === 'due');
  return (
    <div className="space-y-10">
      <header className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900 dark:bg-emerald-950/20 sm:p-7 md:grid-cols-[1fr_auto]">
        <div className="space-y-3">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">健康實作手冊</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-800 dark:text-slate-200">{SKILLS.length} 件用雙手就能做的事。看懂身體構造、照步驟做、用工具練一次。</p>
          <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">第一次來，先學 CPR 和噎到急救。家人出事時，這兩件事最來不及查。</p>
          <div className="flex flex-wrap gap-2">
            <a href="#skills/cpr" className="btn-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800 dark:bg-emerald-600">先學 CPR<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            <a href="#skills/choking" className="btn-tactile inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-emerald-700 bg-white px-4 py-2 text-sm font-bold text-emerald-900 dark:bg-slate-900 dark:text-emerald-200">噎到急救</a>
          </div>
          <p className="text-sm tabular-nums text-slate-700 dark:text-slate-300">已練習 {practised} / {SKILLS.length} 項，紀錄只存在這台裝置。</p>
        </div>
        <SkillDrawing id="cpr" className="mx-auto hidden h-auto w-64 md:block" />
      </header>

      {due.length > 0 && (
        <Callout tone="warn" title="這些技能該複習了">
          <ul className="flex flex-wrap gap-x-4">{due.map((s) => <li key={s.id}><a className="inline-flex min-h-[44px] items-center gap-1 font-semibold underline underline-offset-2" href={`#skills/${s.id}`}><Repeat2 className="h-4 w-4" aria-hidden="true" />{s.short}</a></li>)}</ul>
        </Callout>
      )}

      <section aria-labelledby="skills-map" className="space-y-4">
        <h2 id="skills-map" className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">從身體部位找</h2>
        <Panel>
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[18rem_1fr]">
            <BodyMap />
            <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {BODY_MAP.map((m, i) => (
                <li key={m.skill}>
                  <a href={`#skills/${m.skill}`} className="flex min-h-[44px] items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2 text-sm hover:border-emerald-500 dark:border-slate-800">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold tabular-nums text-white dark:bg-emerald-600" aria-hidden="true">{i + 1}</span>
                    <span className="min-w-0"><strong className="text-slate-900 dark:text-white">{m.label}</strong><span className="block text-slate-600 dark:text-slate-400">{getSkill(m.skill)?.short}</span></span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </Panel>
      </section>

      {SKILL_GROUPS.map((g) => (
        <section key={g.id} aria-labelledby={`skills-${g.id}`} className="space-y-4">
          <div>
            <h2 id={`skills-${g.id}`} className="font-display text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">{g.title}</h2>
            <p className="mt-1 text-base leading-relaxed text-slate-700 dark:text-slate-300">{g.description}</p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.filter((s) => s.group === g.id).map((s) => {
              const st = STATUS[skillStatus(log[s.id], s.refreshDays)];
              return (
                <li key={s.id}>
                  <a href={`#skills/${s.id}`} className="flex h-full flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4 hover:border-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-slate-800 dark:bg-salud-dark-surface">
                    <SkillDrawing id={s.id} className="mx-auto h-auto w-full max-w-[12rem]" />
                    <strong className="font-display text-base text-slate-900 dark:text-white">{s.title}</strong>
                    <span className="flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{s.answer}</span>
                    <span className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`rounded-full px-2 py-0.5 font-semibold ${st.cls}`}>{st.text}</span>
                      {(s.timer || s.tool) && <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400"><Timer className="h-3.5 w-3.5" aria-hidden="true" />附工具</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
};

/** `#skills` landing and `#skills/<id>` skill pages. */
export const SkillsHub: React.FC = () => {
  const [id, setId] = useState(() => hashSegment('skills'));
  useEffect(() => {
    const sync = () => {
      if (window.location.hash.startsWith('#skills')) {
        setId(hashSegment('skills'));
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const skill = getSkill(id);
  // key: timers, quiz answers and figure selection must not carry over to the next skill.
  return <div className="mx-auto max-w-5xl">{skill ? <SkillPage key={skill.id} skill={skill} /> : <Landing />}</div>;
};
