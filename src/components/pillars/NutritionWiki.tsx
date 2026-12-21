import { useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, ClipboardList, Dumbbell, ExternalLink,
  FlaskConical, HeartPulse, Leaf, Pill, Salad, Search, SearchCheck, ShieldCheck, X,
} from 'lucide-react';
import {
  filterNutritionWiki, NUTRITION_WIKI_ENTRIES, NUTRITION_WIKI_FEATURED,
} from '../../data/nutritionWiki';
import {
  NUTRITION_WIKI_CATEGORIES, nutritionWikiHash, type NutritionWikiCategory,
  type NutritionWikiEntry,
} from '../../data/nutritionWikiTypes';
import { WL_HEALTH_SLIDE_INDEX } from '../../data/wlHealthTopics';

const categories = Object.entries(NUTRITION_WIKI_CATEGORIES) as [
  NutritionWikiCategory, (typeof NUTRITION_WIKI_CATEGORIES)[NutritionWikiCategory],
][];
const categoryIcons = {
  nutrients: Pill, performance: Dumbbell, gut: Leaf, wellness: FlaskConical,
  foods: Salad, labels: ShieldCheck, habits: HeartPulse, claims: SearchCheck,
};
const categoryCounts = Object.fromEntries(categories.map(([id]) => [id, filterNutritionWiki('', id).length]));
const indexHref = '#' + nutritionWikiHash();
const sourceHref = '#' + nutritionWikiHash('source');
const cardClass = 'rounded-2xl border border-stone-200 bg-white dark:border-slate-700 dark:bg-slate-900';
const linkClass = 'text-emerald-800 underline decoration-emerald-700/30 underline-offset-4 hover:decoration-current dark:text-emerald-300';
const controlClass = 'min-h-11 rounded-xl border border-stone-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-white';
const featuredScore = (id: string) => {
  const rank = NUTRITION_WIKI_FEATURED.indexOf(id);
  return rank === -1 ? NUTRITION_WIKI_FEATURED.length : rank;
};
const pageSize = 12;

function EntryCard({ entry }: { entry: NutritionWikiEntry }) {
  const Icon = categoryIcons[entry.category];
  return (
    <article className={cardClass + ' relative flex h-full flex-col gap-2 p-4 transition-colors hover:border-emerald-500 sm:p-5'}>
      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
        <Icon size={15} aria-hidden="true" />
        {NUTRITION_WIKI_CATEGORIES[entry.category].label}
      </div>
      <h3 className="font-display text-base font-bold leading-snug text-slate-950 dark:text-white">
        <a href={'#' + nutritionWikiHash(entry.id)} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-emerald-600">
          {entry.title}
        </a>
      </h3>
      <p lang="en" className="text-xs text-slate-500 dark:text-slate-400">{entry.term}</p>
      <p className="mb-2 line-clamp-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{entry.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-stone-100 pt-3 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">
        <span>{entry.status}</span>
        <ArrowRight size={16} className="shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
      </div>
    </article>
  );
}

function EntryArticle({ entry }: { entry: NutritionWikiEntry }) {
  const Icon = categoryIcons[entry.category];
  return (
    <article aria-labelledby="nutrition-entry-title" className="space-y-5">
      <header className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/50 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
          <span className="inline-flex items-center gap-2"><Icon size={17} aria-hidden="true" /> {NUTRITION_WIKI_CATEGORIES[entry.category].label}</span>
          <span>{entry.status}</span>
        </div>
        <h1 id="nutrition-entry-title" tabIndex={-1} className="mt-3 font-display text-3xl font-extrabold tracking-tight text-emerald-950 dark:text-white sm:text-4xl">{entry.title}</h1>
        <p lang="en" className="mt-1 text-sm text-emerald-900 dark:text-emerald-200">{entry.term}</p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-800 dark:text-slate-100">{entry.summary}</p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className={cardClass + ' space-y-6 p-5 sm:p-7'}>
          {entry.sections.map(({ heading, items }) => (
            <section key={heading} className="space-y-2">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">{heading}</h2>
              {items.map((item) => <p key={item} className="text-sm leading-7 text-slate-700 dark:text-slate-200">{item}</p>)}
            </section>
          ))}
          {entry.table && (
            <div className="overflow-x-auto">
              <table className="w-full border-separate border-spacing-0 text-left text-sm">
                <caption className="pb-3 text-left text-base font-bold text-slate-950 dark:text-white">{entry.table.caption}</caption>
                <thead className="bg-emerald-50 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100">
                  <tr>{entry.table.columns.map((column) => <th key={column} scope="col" className="p-3">{column}</th>)}</tr>
                </thead>
                <tbody>
                  {entry.table.rows.map(([name, ...values]) => (
                    <tr key={name} className="odd:bg-stone-50 dark:odd:bg-slate-800/60">
                      <th scope="row" className="p-3 font-medium">{name}</th>
                      {values.map((value, index) => <td key={entry.table?.columns[index + 1]} className={entry.table?.textCells ? 'p-3 leading-relaxed' : 'p-3 font-mono'}>{value}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <aside className={cardClass + ' min-w-0 space-y-5 p-5'} aria-label="來源與延伸閱讀">
          {entry.slides && (
            <div className="space-y-1">
              <h2 className="font-display font-bold text-slate-950 dark:text-white">WL 簡報原頁</h2>
              <a className={linkClass} href={sourceHref}>第 {entry.slides.join('、')} 頁</a>
            </div>
          )}
          {entry.sources.length > 0 && (
            <div className="space-y-2">
              <h2 className="font-display font-bold text-slate-950 dark:text-white">研究與官方資料</h2>
              <ul className="space-y-2 text-sm">
                {entry.sources.map((source) => (
                  <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer" className={linkClass + ' break-words'}>
                    {source.label} <ExternalLink size={12} className="inline" aria-hidden="true" />
                  </a></li>
                ))}
              </ul>
            </div>
          )}
          {entry.related && (
            <div className="space-y-2">
              <h2 className="font-display font-bold text-slate-950 dark:text-white">延伸閱讀</h2>
              <ul className="space-y-2 text-sm">
                {entry.related.map((item) => <li key={item.href}><a href={item.href} className={linkClass}>{item.label}</a></li>)}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}

function SourceIndex() {
  return (
    <article className={cardClass + ' space-y-4 p-5 sm:p-8'}>
      <h1 tabIndex={-1} className="font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">WL Health 原稿頁次索引</h1>
      <p className="leading-relaxed text-slate-700 dark:text-slate-200">來源為《WL Health - 2023-01》共 36 頁。原稿引用列在各段下方，查核資料放在對應條目內。</p>
      <ol className="divide-y divide-stone-200 dark:divide-slate-700">
        {WL_HEALTH_SLIDE_INDEX.map((row) => (
          <li key={row.pages} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-3 py-3">
            <span className="text-sm tabular-nums text-slate-600 dark:text-slate-300">第 {row.pages} 頁</span>
            <div>
              <a href={'#' + nutritionWikiHash(row.id)} className={linkClass + ' font-semibold'}>{row.topic}</a>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{row.credit}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function NutritionWiki({ entryId }: { entryId?: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<NutritionWikiCategory | 'all'>('all');
  const [order, setOrder] = useState('featured');
  const [limit, setLimit] = useState(pageSize);

  if (entryId) {
    const entry = NUTRITION_WIKI_ENTRIES.find((item) => item.id === entryId);
    return (
      <section id="nutrition-wiki" lang="zh-Hant" className="scroll-mt-24 space-y-4">
        <nav aria-label="營養 Wiki 導覽" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          <a href={indexHref} className={linkClass + ' inline-flex min-h-11 items-center gap-2'}><ArrowLeft size={16} aria-hidden="true" /> 回營養 Wiki</a>
          {entryId !== 'source' && <a href={sourceHref} className={linkClass}>WL 原稿頁次</a>}
        </nav>
        {entryId === 'source' ? <SourceIndex /> : entry ? <EntryArticle entry={entry} /> : <p role="status">找不到這個條目。可回索引以名稱或別名查找。</p>}
      </section>
    );
  }

  const results = filterNutritionWiki(query, category).sort((left, right) => (
    order === 'name'
      ? left.title.localeCompare(right.title, 'zh-TW')
      : order === 'english'
        ? left.term.localeCompare(right.term, 'en')
        : (featuredScore(left.id) - featuredScore(right.id)) || left.title.localeCompare(right.title, 'zh-TW')
  ));

  return (
    <section id="nutrition-wiki" lang="zh-Hant" aria-labelledby="nutrition-wiki-title" className="scroll-mt-24 space-y-5">
      <header className="relative isolate overflow-hidden rounded-3xl bg-emerald-950 px-5 py-7 text-emerald-50 sm:px-8 sm:py-9">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-700/75 via-emerald-950/95 to-emerald-950" aria-hidden="true" />
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-200"><BookOpen size={19} aria-hidden="true" /> Salud 知識庫</div>
          <h1 id="nutrition-wiki-title" tabIndex={-1} className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">營養與保健 Wiki</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50 sm:text-base">從成分、食物或健康問題查資料。每個條目列出適用情境、注意事項和查證來源。</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
          <a href="#supplements/ALL" onClick={() => {
            if (window.location.hash === '#supplements/ALL') {
              const matrix = document.getElementById('supplement-matrix');
              matrix?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
              matrix?.scrollIntoView({ block: 'start' });
            }
          }} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-emerald-950 hover:bg-emerald-50"><ShieldCheck size={17} aria-hidden="true" /> 用藥與補給檢查</a>
          <a href={sourceHref} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-100/60 px-4 text-white hover:bg-white/10"><ClipboardList size={17} aria-hidden="true" /> WL 原稿頁次</a>
        </div>
      </header>

      <div className={cardClass + ' space-y-4 p-4 sm:p-5'}>
        <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-1.5">
            <label htmlFor="nutrition-wiki-search" className="block text-sm font-bold text-slate-950 dark:text-white">搜尋條目</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3.5 text-emerald-700 dark:text-emerald-300" size={17} aria-hidden="true" />
              <input id="nutrition-wiki-search" type="search" className={controlClass + ' w-full pl-9'} placeholder="例如：鎂、glutamine、小綠人" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(pageSize); }} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="nutrition-wiki-order" className="block text-sm font-bold text-slate-950 dark:text-white">索引排序</label>
            <select id="nutrition-wiki-order" className={controlClass + ' w-full'} value={order} onChange={(event) => { setOrder(event.target.value); setLimit(pageSize); }}>
              <option value="featured">常用條目優先</option>
              <option value="name">中文名稱</option>
              <option value="english">英文 A–Z</option>
            </select>
          </div>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-bold text-slate-950 dark:text-white">依類別瀏覽</legend>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {(['all', ...categories.map(([id]) => id)] as const).map((id) => {
              const Icon = id === 'all' ? BookOpen : categoryIcons[id];
              const label = id === 'all' ? '全部條目' : NUTRITION_WIKI_CATEGORIES[id].label;
              return (
                <button type="button" key={id} aria-pressed={category === id} title={id === 'all' ? undefined : NUTRITION_WIKI_CATEGORIES[id].short}
                  className={'flex min-h-11 items-center gap-1.5 rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition-colors ' +
                    (category === id ? 'border-emerald-800 bg-emerald-800 text-white dark:border-emerald-200 dark:bg-emerald-200 dark:text-emerald-950'
                      : 'border-stone-200 text-slate-800 hover:border-emerald-600 dark:border-slate-700 dark:text-white dark:hover:border-emerald-400')}
                  onClick={() => { setCategory(id); setLimit(pageSize); }}>
                  <Icon size={15} className="shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                  <span className="ml-auto shrink-0 tabular-nums">{id === 'all' ? NUTRITION_WIKI_ENTRIES.length : categoryCounts[id]}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 px-1">
        <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">條目索引</h2>
        <p role="status" className="text-sm text-slate-600 dark:text-slate-300">
          {results.length ? '顯示 ' + Math.min(limit, results.length) + '／' + results.length + ' 項' : '找不到相符條目'}
        </p>
      </div>
      {results.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.slice(0, limit).map((entry) => <EntryCard key={entry.id} entry={entry} />)}
          </div>
          {limit < results.length && (
            <button type="button" className={controlClass + ' mx-auto block font-semibold hover:border-emerald-600'} onClick={() => setLimit(results.length)}>顯示其餘 {results.length - limit} 項條目</button>
          )}
        </>
      ) : (
        <div className={cardClass + ' space-y-3 p-5'}>
          <p className="text-sm text-slate-700 dark:text-slate-200">試試成分的別名、英文，或查看全部類別。</p>
          <button type="button" className={controlClass + ' inline-flex items-center gap-2 font-semibold'} onClick={() => { setQuery(''); setCategory('all'); setLimit(pageSize); }}>
            <X size={15} aria-hidden="true" /> 清除篩選
          </button>
        </div>
      )}
    </section>
  );
}
