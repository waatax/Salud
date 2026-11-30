import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowRight, BookOpen, ShieldCheck, Clock, ChevronDown, ChevronRight, CheckCircle2,
  Sparkles, ClipboardList, Stethoscope, GraduationCap, Calculator, Bookmark, RotateCcw,
  LibraryBig, CircleHelp, Search, Utensils, Pill, Footprints, Moon, Activity, X, Leaf,
  Sun, Zap, Phone, AlertTriangle, FileCheck2, Lightbulb, XCircle,
} from 'lucide-react';
import { useModal } from '../../context/ModalContext';
import { useLearningProgress } from '../../hooks/useLearningProgress';
import { getDueLessonIds } from '../../compose/spacedRepetition';
import { useActionPlan } from '../../hooks/useActionPlan';
import { ALL_LESSONS, LEARNING_TRACKS, findLesson, getTrack } from '../../data/learning/tracks';
import { getUpdate, UPDATE_CATEGORY_META } from '../../data/learning/evidenceUpdates';
import { DISCOVERY_CATEGORIES, DISCOVERY_TOPICS, filterDiscoveryTopics, type DiscoveryCategory } from '../../data/learning/discovery';
import {
  HOME_EDITORIAL_PRINCIPLES, HOME_FEATURED_LESSON_ID, HOME_INTENTS, HOME_MYTH_CARDS,
  HOME_PILLARS, HOME_QUICK_QUESTIONS, HOME_STARTERS, type HomeIconKey, type HomePillar,
} from '../../data/learning/homeGuide';
import { TrackIcon, ProgressBar, formatYM } from './learnUi';
import './home.css';

const ActionPlanPanel = lazy(() => import('./ActionPlanPanel').then(m => ({ default: m.ActionPlanPanel })));
const QuickTips = lazy(() => import('./QuickTips').then(m => ({ default: m.QuickTips })));
const HealthCompassWidget = lazy(() => import('./HealthCompassWidget').then(m => ({ default: m.HealthCompassWidget })));
const MetabolicJourney = lazy(() => import('./MetabolicJourney').then(m => ({ default: m.MetabolicJourney })));

const HOME_ICONS: Record<HomeIconKey, React.ElementType> = {
  food: Utensils,
  pill: Pill,
  move: Footprints,
  moon: Moon,
  report: ClipboardList,
  care: Stethoscope,
};

const quizLessonIds = ALL_LESSONS.filter(lesson => lesson.quiz).map(lesson => lesson.id);
const featuredLesson = findLesson(HOME_FEATURED_LESSON_ID);
const featuredTrack = featuredLesson ? getTrack(featuredLesson.track_id) : undefined;
const featuredEvidence = ['UPD-2026-DGA', 'UPD-2024-CREATINE-COG', 'UPD-2025-STEPS']
  .map(getUpdate)
  .filter(update => update !== undefined);
const CHALLENGE_LESSONS = ['L-EAT-01', 'L-EAT-02', 'L-EAT-04', 'L-MOVE-01', 'L-REST-01', 'L-PRE-01', 'L-BODY-01', 'L-CHK-01', 'L-MOVE-08']
  .map(findLesson)
  .flatMap(lesson => lesson?.quiz ? [{ ...lesson, quiz: lesson.quiz }] : []);
/** Distinct reference URLs across all lessons — a guideline cited by three lessons counts once. */
const SOURCE_COUNT = new Set(ALL_LESSONS.flatMap(lesson => (lesson.sources ?? []).map(source => source.url))).size;
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

const CATEGORY_COUNTS: Record<DiscoveryCategory, number> = {
  all: DISCOVERY_TOPICS.length,
  daily: DISCOVERY_TOPICS.filter(t => t.category === 'daily').length,
  prevention: DISCOVERY_TOPICS.filter(t => t.category === 'prevention').length,
  care: DISCOVERY_TOPICS.filter(t => t.category === 'care').length,
  body: DISCOVERY_TOPICS.filter(t => t.category === 'body').length,
};

/** Legacy and in-page anchors: `#home/plan`, `#home/topics`, and v7 `#home/read/<topic>` bookmarks. */
function anchorForHash(hash: string): string | null {
  if (hash === '#home/plan') return 'my-plan';
  if (hash === '#home/topics') return 'topics-title';
  if (hash.startsWith('#home/read')) return 'live-well-title';
  return null;
}

/**
 * LearnHome — v8.0 home page.
 *
 * One job per module, each destination linked once:
 *   ① hero: ask (search) or start (one recommended lesson + three other doors)
 *   ② returning readers: pick up where they left off
 *   ③ 生活四大基礎: the four everyday levers, healthy diet first
 *   ④ goal finder: six real situations → a three-step reading path
 *   ⑤ learning tracks → ⑥ all topics → ⑦ practice → ⑧ research & how we write → ⑨ tools
 */
export function LearnHome() {
  const { openModal } = useModal();
  const { progress } = useLearningProgress();
  const { plan } = useActionPlan();
  const lastLesson = progress.last ? findLesson(progress.last.lessonId) : undefined;
  const lastTrack = lastLesson ? getTrack(lastLesson.track_id) : undefined;
  const lastDone = lastLesson ? progress.completed.includes(lastLesson.id) : false;
  const nextLesson = lastDone && lastTrack ? lastTrack.lessons.find(lesson => !progress.completed.includes(lesson.id)) : undefined;
  const resumeLesson = nextLesson ?? lastLesson;
  const completedCount = progress.completed.filter(id => ALL_LESSONS.some(l => l.id === id)).length;
  const dueCount = getDueLessonIds(quizLessonIds, progress).length;

  useEffect(() => {
    let frame: number | undefined;
    const moveToSection = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      const id = anchorForHash(window.location.hash);
      if (!id) return;
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        target?.scrollIntoView({ block: 'start' });
        target?.focus({ preventScroll: true });
      });
    };
    moveToSection();
    window.addEventListener('hashchange', moveToSection);
    return () => {
      window.removeEventListener('hashchange', moveToSection);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="home">
      <HomeHero />

      {((resumeLesson && lastTrack) || dueCount > 0) && (
        <section className="home-resume" aria-label="我的學習">
          {resumeLesson && lastTrack && (
            <div className="home-resume-lesson">
              <TrackIcon icon={lastTrack.icon} tone={lastTrack.tone} size="sm" />
              <div className="min-w-0">
                <p className="home-resume-kicker">
                  {nextLesson ? '接著讀下一課' : lastDone ? '回顧上次的小課' : '繼續上次的進度'}
                  {completedCount > 0 && <span className="tabular-nums"> · 已完成 {completedCount}/{ALL_LESSONS.length} 課</span>}
                </p>
                <a href={'#learn/' + lastTrack.id + '/' + resumeLesson.id} className="home-resume-title">
                  {resumeLesson.title_zh}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
          {dueCount > 0 && (
            <a className="home-pill-link" href="#learn/mastery/recall">
              <RotateCcw size={16} aria-hidden="true" />
              <span>今天有 {dueCount} 堂小課該複習了</span>
            </a>
          )}
        </section>
      )}

      <LiveWell />

      <GoalFinder />

      <section aria-labelledby="tracks-title">
        <SectionHeading
          id="tracks-title"
          eyebrow="系統化學習"
          title="由淺入深的 8 條學習路徑"
          description={`共 ${ALL_LESSONS.length} 堂 5–8 分鐘的小課。每一課都有一句話重點、生活比喻、今天就能做的事、小測驗和參考來源。`}
          action={<a href="#learn" className="home-text-link">查看全部課表<ArrowRight size={15} aria-hidden="true" /></a>}
        />
        <ul className="home-track-grid">
          {LEARNING_TRACKS.map(track => {
            const trackDone = track.lessons.filter(l => progress.completed.includes(l.id)).length;
            const pct = track.lessons.length > 0 ? Math.round((trackDone / track.lessons.length) * 100) : 0;
            const totalMin = track.lessons.reduce((s, l) => s + l.minutes, 0);
            const recommended = track.id === featuredLesson?.track_id;
            return (
              <li key={track.id}>
                <a href={`#learn/${track.id}`} className={`home-track${recommended ? ' is-recommended' : ''}`}>
                  <span className="home-track-head">
                    <TrackIcon icon={track.icon} tone={track.tone} size="sm" />
                    <span className="min-w-0">
                      <strong>{track.title_zh}</strong>
                      <span className="home-track-meta tabular-nums">
                        {track.lessons.length} 課 · 約 {totalMin} 分鐘{trackDone > 0 && ` · 已讀 ${trackDone}`}
                      </span>
                    </span>
                    {recommended && <span className="home-badge">建議先讀</span>}
                  </span>
                  <span className="home-track-desc">{track.subtitle_zh}</span>
                  <ProgressBar value={pct} tone={track.tone} label={`${track.title_zh}進度`} />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <TopicDirectory />

      <section aria-labelledby="practice-title">
        <SectionHeading
          id="practice-title"
          eyebrow="邊玩邊記住"
          title="讀完，用練習把觀念留下來"
          description="一題小測驗、一個生活案例，或幾天後的回想複習，都比反覆重讀更容易記住。"
        />
        <div className="home-practice-grid">
          <LearningChallenge />
          <div className="home-practice-links">
            <a href="#learn/mastery" className="home-entry is-featured">
              <span className="home-entry-icon is-solid" aria-hidden="true"><Sparkles size={20} /></span>
              <span>
                <strong className="home-entry-row">
                  <span>健康學習工作坊</span>
                  {dueCount > 0 && <span className="home-badge is-warm">{dueCount} 堂待複習</span>}
                </strong>
                <span>看專家怎麼拆解生活案例，跨主題回想複習，用自己的話寫下重點</span>
              </span>
            </a>
            <a href="#learn/practice" className="home-entry">
              <span className="home-entry-icon" aria-hidden="true"><CircleHelp size={20} /></span>
              <span><strong>情境練習與閃卡</strong><span>12 個真實生活與就醫情境，加上迷思是非快問快答</span></span>
            </a>
            <a href="#learn/academy" className="home-entry">
              <span className="home-entry-icon" aria-hidden="true"><GraduationCap size={20} /></span>
              <span><strong>認識 8 個醫學學科</strong><span>生理、生化、運動科學到怎麼讀懂一篇研究</span></span>
            </a>
            <a href="#start" className="home-entry">
              <span className="home-entry-icon" aria-hidden="true"><Activity size={20} /></span>
              <span><strong>4 週健康啟動計畫</strong><span>每週挑一件做得到的小事，慢慢養成飲食與作息節奏</span></span>
            </a>
            <Expandable label="30 秒身心探索：依生活困擾抽一張建議卡"><HealthCompassWidget /></Expandable>
          </div>
        </div>
      </section>

      <section id="my-plan" tabIndex={-1} className="scroll-mt-24 space-y-4 focus:outline-none">
        {plan.items.length > 0 ? (
          <Suspense fallback={<p role="status">載入行動計畫…</p>}><ActionPlanPanel /></Suspense>
        ) : <Suspense fallback={null}><QuickTips sectionKey="home" /></Suspense>}
        <Expandable label="專題：體重、血壓、血糖與血脂怎麼一起看"><MetabolicJourney /></Expandable>
      </section>

      <div className="home-trust-grid">
        <section aria-labelledby="evidence-title">
          <SectionHeading
            id="evidence-title"
            eyebrow="研究新知"
            title="一起讀懂最新健康研究"
            description="每篇摘要說明發現了什麼、適合誰、有哪些限制，並附原始出處。"
            action={<a href="#updates" className="home-text-link">全部研究摘要<ArrowRight size={15} aria-hidden="true" /></a>}
          />
          <ul className="home-evidence-list">
            {featuredEvidence.map(update => (
              <li key={update.id}>
                <a href={'#updates/' + update.id}>
                  <span className="home-evidence-meta">
                    <span>{UPDATE_CATEGORY_META[update.category].label_zh}</span>
                    <time dateTime={update.date}>{formatYM(update.date)}</time>
                    <span className="home-evidence-org">{update.org}</span>
                  </span>
                  <span>
                    <strong>{update.title_zh}</strong>
                    <span className="home-evidence-summary">{update.what_it_means_zh}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <aside className="home-principles" aria-labelledby="principles-title">
          <h2 id="principles-title">
            <ShieldCheck size={20} aria-hidden="true" />
            我們怎麼寫內容
          </h2>
          <ul>
            {HOME_EDITORIAL_PRINCIPLES.map(line => (
              <li key={line}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          <a href="#about" className="home-text-link">閱讀完整的內容與實證原則<ArrowRight size={15} aria-hidden="true" /></a>
          <div className="home-urgent" role="note" aria-label="緊急就醫提醒">
            <p className="home-urgent-title">
              <AlertTriangle size={18} aria-hidden="true" />
              胸痛、呼吸困難、說話不清或一側手腳無力？
            </p>
            <p>這些可能是急症，請不要先上網查，立即撥打 119。</p>
            <div className="home-urgent-actions">
              <a href="tel:119" className="home-urgent-call"><Phone size={15} aria-hidden="true" />撥打 119</a>
              <button type="button" onClick={() => openModal('emergency')} className="home-text-link">
                查看需要立即就醫的警訊
              </button>
            </div>
          </div>
        </aside>
      </div>

      <section aria-labelledby="tool-title">
        <SectionHeading id="tool-title" title="閱讀與照護工具" />
        <ul className="home-tool-grid">
          <li><a href="#glossary" className="home-entry is-quiet"><span className="home-entry-icon" aria-hidden="true"><BookOpen size={20} /></span><span><strong>健康小辭典</strong><span>用白話查醫學名詞與易混淆的縮寫</span></span></a></li>
          <li><button type="button" onClick={() => openModal('simulators')} className="home-entry is-quiet"><span className="home-entry-icon" aria-hidden="true"><Calculator size={20} /></span><span><strong>互動試算工具</strong><span>動手算喝水量、血壓分級、咖啡因與飲食</span></span></button></li>
          <li><button type="button" onClick={() => openModal('backpack')} className="home-entry is-quiet"><span className="home-entry-icon" aria-hidden="true"><Bookmark size={20} /></span><span><strong>我的收藏與計畫</strong><span>這台裝置上的收藏、行動計畫與學習紀錄</span></span></button></li>
          <li><a href="#evidence" className="home-entry is-quiet"><span className="home-entry-icon" aria-hidden="true"><LibraryBig size={20} /></span><span><strong>實證來源庫</strong><span>全站引用的指引與研究，依主題查詢</span></span></a></li>
        </ul>
      </section>
    </div>
  );
}

function HomeHero() {
  const { openSearch } = useModal();
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-main">
        <div className="home-hero-copy">
          <p className="home-eyebrow">
            <Leaf size={15} aria-hidden="true" />
            給每個人的健康學習平台
          </p>
          <h1 id="home-title">
            從今天的三餐開始，<br />讀懂自己的健康
          </h1>
          <p className="home-lead">
            用 5–8 分鐘的白話小課、圖解和研究來源，學會怎麼吃、怎麼動、怎麼睡，也看得懂健檢報告。不需要醫學背景，照自己的步調就好。
          </p>

          <button
            type="button"
            onClick={() => openSearch('')}
            className="home-search"
            aria-label="搜尋健康知識：食物、補給品、症狀或健檢數值"
          >
            <Search size={19} aria-hidden="true" />
            <span className="home-search-placeholder">想查什麼？例如：便當怎麼配、LDL 偏高、肌酸</span>
            <kbd aria-hidden="true">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <div className="home-chips">
            <span className="home-chips-label" id="home-chips-label">大家常查</span>
            <ul aria-labelledby="home-chips-label">
              {HOME_QUICK_QUESTIONS.map(chip => (
                <li key={chip.query}>
                  <button type="button" onClick={() => openSearch(chip.query)} className="home-chip">
                    {chip.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="home-hero-side">
          {featuredLesson && featuredTrack && (
            <article className="home-feature" aria-labelledby="feature-title">
              <p className="home-feature-kicker">
                <TrackIcon icon={featuredTrack.icon} tone={featuredTrack.tone} size="sm" />
                <span>第一次來？先讀這一課</span>
              </p>
              <h2 id="feature-title">{featuredLesson.title_zh}</h2>
              <p className="home-feature-idea">{featuredLesson.big_idea_zh}</p>
              <p className="home-feature-meta">
                <span><Clock size={14} aria-hidden="true" />約 {featuredLesson.minutes} 分鐘</span>
                <span><Lightbulb size={14} aria-hidden="true" />{featuredLesson.key_points_zh.length} 個重點</span>
                {featuredLesson.sources?.length ? <span><FileCheck2 size={14} aria-hidden="true" />{featuredLesson.sources.length} 個來源</span> : null}
              </p>
              <a href={`#learn/${featuredTrack.id}/${featuredLesson.id}`} className="home-primary">
                開始閱讀
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </article>
          )}
          <nav className="home-starters" aria-labelledby="starters-title">
            <p id="starters-title" className="home-starters-title">或者，從你的需要開始</p>
            <ul>
              {HOME_STARTERS.map(item => {
                const Icon = HOME_ICONS[item.icon];
                return (
                  <li key={item.hash}>
                    <a href={'#' + item.hash}>
                      <span className="home-starter-icon" aria-hidden="true"><Icon size={18} /></span>
                      <span className="min-w-0">
                        <strong>{item.label}</strong>
                        <span>{item.hint}</span>
                      </span>
                      <ChevronRight size={18} aria-hidden="true" className="home-starter-arrow" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      <ul className="home-facts" aria-label="Salud 的內容特色">
        <li>
          <BookOpen size={18} aria-hidden="true" />
          <span><strong>{ALL_LESSONS.length} 堂白話小課</strong><span>每課 5–8 分鐘，附小測驗</span></span>
        </li>
        <li>
          <FileCheck2 size={18} aria-hidden="true" />
          <span><strong>{SOURCE_COUNT} 筆參考來源</strong><span>國際指引、系統性回顧與台灣衛教</span></span>
        </li>
        <li>
          <Stethoscope size={18} aria-hidden="true" />
          <span><strong>標出何時該就醫</strong><span>衛教內容，不取代醫師評估</span></span>
        </li>
      </ul>
    </section>
  );
}

function LiveWell() {
  return (
    <section aria-labelledby="live-well-title">
      <SectionHeading
        id="live-well-title"
        focusable
        eyebrow="生活四大基礎"
        title="吃、補、動、睡：健康從日常開始"
        description="大部分的健康改變，都從這四件小事開始。建議先從健康飲食讀起，再依自己的需要延伸。"
      />
      <ul className="home-pillars">
        {HOME_PILLARS.map((pillar, index) => (
          <PillarCard key={pillar.id} pillar={pillar} featured={index === 0} />
        ))}
      </ul>
    </section>
  );
}

function PillarCard({ pillar, featured }: { pillar: HomePillar; featured: boolean }) {
  const Icon = HOME_ICONS[pillar.icon];
  return (
    <li className={`home-pillar${featured ? ' is-featured' : ''}`}>
      <a href={'#' + pillar.hash} className="home-pillar-media" tabIndex={-1} aria-hidden="true">
        {pillar.photo ? (
          <img
            src={import.meta.env.BASE_URL + pillar.photo}
            alt=""
            width={1000}
            height={750}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="home-pillar-art">
            <Pill size={44} strokeWidth={1.6} />
            <span className="home-pillar-art-row">
              <Leaf size={20} /><Sun size={20} /><Zap size={20} />
            </span>
          </span>
        )}
        {featured && <span className="home-badge is-on-media">建議從這裡開始</span>}
      </a>
      <div className="home-pillar-body">
        <p className="home-pillar-meta"><Icon size={15} aria-hidden="true" />{pillar.meta}</p>
        <h3><a href={'#' + pillar.hash}>{pillar.title}{featured && <span className="sr-only">（建議從這裡開始）</span>}</a></h3>
        <p className="home-pillar-desc">{pillar.description}</p>
        <ul className="home-pillar-links" aria-label={`${pillar.title}主題`}>
          {pillar.links.map(link => (
            <li key={link.hash + link.label}>
              <a href={'#' + link.hash}>
                <span>{link.label}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a href={'#' + pillar.hash} className="home-pillar-cta">
          {pillar.cta}
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}

function GoalFinder() {
  const [selectedId, setSelectedId] = useState<string>(HOME_INTENTS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentIndex = Math.max(0, HOME_INTENTS.findIndex(item => item.id === selectedId));
  const current = HOME_INTENTS[currentIndex];

  // WAI-ARIA tabs: arrow keys move between goals, Home/End jump to the ends.
  const onTabKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = HOME_INTENTS.length - 1;
    const next =
      event.key === 'ArrowRight' ? (currentIndex === last ? 0 : currentIndex + 1)
      : event.key === 'ArrowLeft' ? (currentIndex === 0 ? last : currentIndex - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setSelectedId(HOME_INTENTS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="home-goal" aria-labelledby="goal-title">
      <SectionHeading
        id="goal-title"
        eyebrow="依需要找起點"
        title="你現在最想先解決哪件事？"
        description="選一個最接近你的情況，我們幫你排好三步：先讀入門、再看全貌、最後延伸。"
        action={<a href="#home/topics" className="home-text-link">看全部 {DISCOVERY_TOPICS.length} 個主題<ArrowRight size={15} aria-hidden="true" /></a>}
      />

      <div className="home-goal-tabs" role="tablist" aria-label="選擇你的情況">
        {HOME_INTENTS.map((item, i) => {
          const Icon = HOME_ICONS[item.icon];
          const active = i === currentIndex;
          return (
            <button
              key={item.id}
              ref={el => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`goal-tab-${item.id}`}
              aria-selected={active}
              aria-controls="goal-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setSelectedId(item.id)}
              onKeyDown={onTabKey}
              className="home-goal-tab"
            >
              <Icon size={17} aria-hidden="true" />
              <span>{item.short}</span>
            </button>
          );
        })}
      </div>

      <div id="goal-panel" role="tabpanel" aria-labelledby={`goal-tab-${current.id}`} className="home-goal-panel">
        <div className="home-goal-intro">
          <h3>{current.label}</h3>
          <p>{current.summary}</p>
        </div>

        <ol className="home-goal-steps">
          {current.steps.map((step, i) => (
            <li key={step.hash + step.tag}>
              <a href={'#' + step.hash} className="home-goal-step">
                <span className="home-goal-step-num" aria-hidden="true">{i + 1}</span>
                <span className="home-goal-step-tag">
                  <span className="sr-only">第 {i + 1} 步：</span>{['先讀入門', '再看全貌', '延伸深入'][i]} · {step.tag}
                </span>
                <strong>{step.title}</strong>
                <span className="home-goal-step-desc">{step.desc}</span>
                <span className="home-goal-step-go">前往<ArrowRight size={14} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ol>

        <div className="home-goal-footer">
          <p className="home-goal-tip">
            <Lightbulb size={17} aria-hidden="true" />
            <span><strong>先記住一件事：</strong>{current.tip}</span>
          </p>
          <ul className="home-goal-more" aria-label="相關延伸閱讀">
            {current.more.map(link => (
              <li key={link.hash + link.label}>
                <a href={'#' + link.hash}>{link.label}<ArrowRight size={13} aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ id, eyebrow, title, description, action, focusable }: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  /** Headings that in-page anchors move focus to. */
  focusable?: boolean;
}) {
  return (
    <div className="home-section-heading">
      <div>
        {eyebrow && <p className="home-section-eyebrow">{eyebrow}</p>}
        <h2 id={id} tabIndex={focusable ? -1 : undefined}>{title}</h2>
        {description && <p className="home-section-desc">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function TopicDirectory() {
  const [category, setCategory] = useState<DiscoveryCategory>('all');
  const [expanded, setExpanded] = useState(false);
  const [filterText, setFilterText] = useState('');
  const directory = filterDiscoveryTopics(category, expanded, filterText);

  return (
    <section className="home-directory" aria-labelledby="topics-title">
      <SectionHeading
        id="topics-title"
        focusable
        eyebrow="全部主題"
        title={`探索 ${DISCOVERY_TOPICS.length} 個健康主題`}
        description="從飲食、補給、運動和睡眠，一路讀到健檢紅字、人體圖解與疾病照護。"
        action={<a href="#learn" className="home-text-link">全部 {ALL_LESSONS.length} 堂小課<ArrowRight size={15} aria-hidden="true" /></a>}
      />

      <div className="home-directory-controls">
        <div role="group" aria-label="主題分類" className="home-filters">
          {DISCOVERY_CATEGORIES.map(item => (
            <button key={item.id} type="button" aria-pressed={category === item.id} aria-controls="discovery-results"
              onClick={() => { setCategory(item.id); setExpanded(false); }}>
              <span>{item.label}</span>
              <span className="home-filter-count tabular-nums">{CATEGORY_COUNTS[item.id]}</span>
            </button>
          ))}
        </div>

        <div className="home-filter-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="篩選主題，例如：飲食、失眠"
            aria-label={`以關鍵字篩選 ${DISCOVERY_TOPICS.length} 個健康主題`}
          />
          {filterText && (
            <button type="button" onClick={() => setFilterText('')} aria-label="清除主題篩選">
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" role="status">共 {directory.total} 個主題，目前顯示 {directory.topics.length} 個</p>
      {directory.topics.length === 0 ? (
        <div className="home-empty">
          <p>找不到含有「{filterText}」的主題。可以清除篩選，或用最上方的搜尋查全站內容。</p>
          <button type="button" onClick={() => { setFilterText(''); setCategory('all'); }} className="home-text-link">
            顯示全部主題
          </button>
        </div>
      ) : (
        <ul id="discovery-results" className="home-topic-grid">
          {directory.topics.map(topic => (
            <li key={topic.id}>
              <a href={'#' + topic.hash} className="home-entry">
                <TrackIcon icon={topic.icon} tone={topic.tone} size="sm" />
                <span><strong>{topic.title}</strong><span>{topic.description}</span></span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {!filterText && (directory.topics.length < directory.total || expanded) && (
        <button type="button" className="home-more-button" aria-expanded={expanded} aria-controls="discovery-results"
          onClick={() => setExpanded(!expanded)}>
          <LibraryBig size={18} aria-hidden="true" />
          {expanded ? '收合主題' : `展開全部 ${directory.total} 個主題`}
          <ChevronDown size={16} aria-hidden="true" className={expanded ? 'rotate-180' : undefined} />
        </button>
      )}
    </section>
  );
}

function Expandable({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="home-expandable" onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>{label}<ChevronDown size={18} aria-hidden="true" /></summary>
      {open && <div className="pt-4"><Suspense fallback={<p role="status">載入中…</p>}>{children}</Suspense></div>}
    </details>
  );
}

function LearningChallenge() {
  const { recordRecall } = useLearningProgress();
  const [mode, setMode] = useState<'quiz' | 'myth'>('quiz');
  const [questionIdx, setQuestionIdx] = useState<number>(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [correctIds, setCorrectIds] = useState<string[]>([]);
  const [scheduledId, setScheduledId] = useState<string | null>(null);

  const [mythIdx, setMythIdx] = useState<number>(0);
  const [mythPick, setMythPick] = useState<boolean | null>(null);
  const [mythHits, setMythHits] = useState<string[]>([]);

  const currentLesson = CHALLENGE_LESSONS[questionIdx];
  const currentMyth = HOME_MYTH_CARDS[mythIdx];
  if (!currentLesson || !currentMyth) return null;
  const currentTrack = getTrack(currentLesson.track_id);
  const quiz = currentLesson.quiz;

  const fireConfetti = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    import('canvas-confetti').then(({ default: confetti }) => {
      confetti({
        particleCount: 42,
        spread: 58,
        origin: { y: 0.75 },
        colors: ['#047857', '#10B981', '#F59E0B'],
      });
    }).catch(() => { /* Celebration animation is optional. */ });
  };

  const handleSelectOption = (idx: number) => {
    setAnswer(idx);
    if (idx === quiz.answer && !correctIds.includes(currentLesson.id)) {
      setCorrectIds((prev) => [...prev, currentLesson.id]);
      fireConfetti();
    }
  };

  const handleJump = (nextIdx: number) => {
    setAnswer(null);
    setScheduledId(null);
    setQuestionIdx(nextIdx);
  };

  const handleNextQuestion = () => handleJump((questionIdx + 1) % CHALLENGE_LESSONS.length);

  const handleMythPick = (pickedTrue: boolean) => {
    setMythPick(pickedTrue);
    if (pickedTrue === currentMyth.isTrue && !mythHits.includes(currentMyth.id)) {
      setMythHits((prev) => [...prev, currentMyth.id]);
      fireConfetti();
    }
  };

  const handleMythJump = (nextIdx: number) => {
    setMythPick(null);
    setMythIdx(nextIdx);
  };

  const handleNextMyth = () => handleMythJump((mythIdx + 1) % HOME_MYTH_CARDS.length);

  return (
    <section className="home-quiz" aria-labelledby="challenge-title">
      <div className="home-quiz-head">
        <div className="home-quiz-mode" role="group" aria-label="切換練習模式">
          <button
            type="button"
            aria-pressed={mode === 'quiz'}
            onClick={() => setMode('quiz')}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>隨堂小測驗</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'myth'}
            onClick={() => setMode('myth')}
          >
            <Zap size={14} aria-hidden="true" />
            <span>真假迷思快閃</span>
          </button>
        </div>

        <div className="home-quiz-status">
          {mode === 'quiz' ? (
            <>
              {currentTrack && <span className="home-badge">{currentTrack.title_zh}</span>}
              <span className="tabular-nums">第 {questionIdx + 1} / {CHALLENGE_LESSONS.length} 題</span>
              {correctIds.length > 0 && <span className="home-badge is-warm">答對 {correctIds.length} 題</span>}
            </>
          ) : (
            <>
              <span className="home-badge">{currentMyth.tag}</span>
              <span className="tabular-nums">第 {mythIdx + 1} / {HOME_MYTH_CARDS.length} 題</span>
              {mythHits.length > 0 && <span className="home-badge is-warm">破除 {mythHits.length} 題</span>}
            </>
          )}
        </div>
      </div>

      {mode === 'quiz' ? (
        <>
          <div className="home-quiz-dots" role="group" aria-label="隨堂練習題目進度">
            {CHALLENGE_LESSONS.map((l, i) => {
              const isCur = i === questionIdx;
              const isHit = correctIds.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => handleJump(i)}
                  aria-label={`跳至第 ${i + 1} 題${isHit ? '（已答對）' : ''}`}
                  aria-current={isCur ? 'step' : undefined}
                  className={isCur ? 'is-current' : isHit ? 'is-correct' : undefined}
                />
              );
            })}
          </div>

          <div className="home-quiz-title-row">
            <h2 id="challenge-title">用一題，測測你的健康觀念</h2>
            <button type="button" onClick={handleNextQuestion} className="home-text-link is-small">
              換一題<ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <p className="home-quiz-question">{quiz.question_zh}</p>

          <div className="home-quiz-options" role="group" aria-label={quiz.question_zh}>
            {quiz.options_zh.map((option, i) => {
              const picked = answer === i;
              const isRight = i === quiz.answer;
              const revealed = answer !== null;
              const state = revealed && isRight ? ' is-right' : picked && !isRight ? ' is-wrong' : '';
              return (
                <button key={option} type="button" aria-pressed={picked} onClick={() => handleSelectOption(i)} className={'home-quiz-option' + state}>
                  <span className="home-quiz-letter" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1">{option}</span>
                  {revealed && isRight && <CheckCircle2 size={17} aria-hidden="true" className="shrink-0" />}
                </button>
              );
            })}
          </div>

          {answer !== null && (
            <div role="status" className="home-quiz-feedback">
              <p className="font-semibold">
                {answer === quiz.answer ? '答對了！你已經掌握一個實用觀念。' : '差一點！一起看看背後的原理。'}
              </p>
              <p className="mt-1">正確答案：{quiz.options_zh[quiz.answer]}。{quiz.explain_zh}</p>
              <div className="home-quiz-feedback-actions">
                <a href={`#learn/${currentLesson.track_id}/${currentLesson.id}`} className="home-text-link">
                  閱讀完整小課：{currentLesson.title_zh}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      recordRecall(currentLesson.id, answer === quiz.answer ? 'good' : 'again');
                      setScheduledId(currentLesson.id);
                    }}
                    className="home-secondary is-small"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    {scheduledId === currentLesson.id ? '已排入複習' : '過幾天提醒我複習'}
                  </button>
                  <button type="button" onClick={handleNextQuestion} className="home-primary is-small">
                    下一題<ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
          <p className="home-quiz-note">小測驗只幫助理解，不評估體能或健康風險。</p>
        </>
      ) : (
        <>
          <div className="home-quiz-dots" role="group" aria-label="迷思快閃題目進度">
            {HOME_MYTH_CARDS.map((card, i) => {
              const isCur = i === mythIdx;
              const isHit = mythHits.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleMythJump(i)}
                  aria-label={`跳至第 ${i + 1} 則迷思${isHit ? '（已答對）' : ''}`}
                  aria-current={isCur ? 'step' : undefined}
                  className={isCur ? 'is-current' : isHit ? 'is-correct' : undefined}
                />
              );
            })}
          </div>

          <div className="home-quiz-title-row">
            <h2 id="challenge-title">30 秒判斷：這句說法是真是假？</h2>
            <button type="button" onClick={handleNextMyth} className="home-text-link is-small">
              下一張<ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <blockquote className="home-myth-statement">「{currentMyth.statement}」</blockquote>

          <div className="home-myth-actions" role="group" aria-label="判斷這句健康說法是否正確">
            <button
              type="button"
              aria-pressed={mythPick === true}
              onClick={() => handleMythPick(true)}
              className={
                'home-myth-btn' +
                (mythPick !== null && currentMyth.isTrue
                  ? ' is-right'
                  : mythPick === true && !currentMyth.isTrue
                  ? ' is-wrong'
                  : '')
              }
            >
              <CheckCircle2 size={20} aria-hidden="true" />
              <span>這是真的（正確觀念）</span>
            </button>
            <button
              type="button"
              aria-pressed={mythPick === false}
              onClick={() => handleMythPick(false)}
              className={
                'home-myth-btn' +
                (mythPick !== null && !currentMyth.isTrue
                  ? ' is-right'
                  : mythPick === false && currentMyth.isTrue
                  ? ' is-wrong'
                  : '')
              }
            >
              <XCircle size={20} aria-hidden="true" />
              <span>這是迷思（常見誤解）</span>
            </button>
          </div>

          {mythPick !== null && (
            <div role="status" className="home-quiz-feedback">
              <p className="font-semibold">
                {mythPick === currentMyth.isTrue ? `答對了！${currentMyth.verdict}` : `差一點！${currentMyth.verdict}`}
              </p>
              <p className="mt-1">{currentMyth.explain}</p>
              <div className="home-quiz-feedback-actions">
                <a href={'#' + currentMyth.hash} className="home-text-link">
                  {currentMyth.linkLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <div className="flex flex-wrap items-center gap-2">
                  <a href="#learn/flashcards" className="home-secondary is-small">
                    挑戰全 16 題
                  </a>
                  <button type="button" onClick={handleNextMyth} className="home-primary is-small">
                    下一張<ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
          <p className="home-quiz-note">用生活常見傳言練直覺；點下方連結可看完整科學依據與適用限制。</p>
        </>
      )}
    </section>
  );
}
