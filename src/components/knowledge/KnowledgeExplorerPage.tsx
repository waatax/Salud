/**
 * KnowledgeExplorerPage.tsx — Salud 實證知識點索引 (#explore)
 *
 * 供讀者與進階學習者查閱站內結構化知識點、適用族群、判讀提醒、
 * 臨床診斷臨界值、原始論文（DOI / PubMed / Scholar）與台灣公衛政策依據。
 * 內部專案治理條目（meta_architecture）僅留作開發端檢核，不對外呈現。
 */

import React, { useState, useMemo } from 'react';
import {
  Search,
  ShieldAlert,
  Activity,
  Layers,
  Download,
  BookOpen,
  ExternalLink,
  Network,
  GraduationCap,
  Utensils,
  AlertOctagon,
  Lightbulb,
  Dna,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { CANONICAL_KNOWLEDGE_PACK_82 } from '../../knowledge/atoms/pack82';
import { CANONICAL_TAIWAN_POLICIES } from '../../knowledge/policies/taiwanPolicies';
import { CANONICAL_SAFETY_PREDICATES } from '../../compose/safety';
import { CANONICAL_THRESHOLD_MAP } from '../../knowledge/thresholds/thresholdRegistry';
import { deriveCertainty } from '../../compose/certainty';
import { KnowledgeGraphView } from './KnowledgeGraphView';
import { buildPaperUrls } from '../../utils/paperLinks';
import { pressable } from '../../utils/pressable';

type ViewMode = 'summary' | 'mastery' | 'evidence' | 'safety';

const PUBLIC_ATOMS = CANONICAL_KNOWLEDGE_PACK_82.filter(
  (atom) => atom.topic !== 'meta_architecture'
);

const TOPIC_LABEL: Record<string, string> = {
  hydration: '水與體液平衡',
  diet: '膳食與食用油',
  fats_oils: '脂肪與食用油',
  alcohol: '酒精與代謝',
  blood_pressure: '血壓與心血管',
  glucose: '血糖與糖尿病',
  glycemic: '血糖與代謝',
  lipids: '血脂與動脈硬化',
  body_comp: '體組成與脂肪肝',
  renal: '腎臟與尿酸生理',
  activity: '身體活動與運動',
  exercise: '運動與肌力',
  sleep: '睡眠與晝夜節律',
  obesity: '體重管理',
  longevity: '健康老化',
  supplements: '營養與保健品',
  mental: '壓力與情緒',
  taiwan_policy: '台灣公衛與篩檢政策',
  policy: '台灣公衛與篩檢政策',
  methodology: '實證判讀方法',
  nutrition: '飲食與營養素',
  clinical: '臨床判讀與就醫',
};

const KIND_LABEL: Record<string, string> = {
  diagnostic_boundary: '診斷與分級門檻',
  policy: '台灣公衛政策',
  quantitative: '量化數值',
  bound: '安全上下限',
  range: '生理參考區間',
  heuristic: '實務速算原則',
  procedural: '操作步驟',
  comparative: '風險對照',
  qualitative: '核心生理機轉',
  distribution: '流行病學分佈',
  context: '在地情境背景',
};

const CERTAINTY_LABEL: Record<string, string> = {
  high: '高證據',
  moderate: '中證據',
  low: '初步證據',
  'very-low': '待驗證',
};

const PROVENANCE_LABEL: Record<string, string> = {
  'verified-primary': '同儕審查文獻',
  'regulatory-statute': '官方指引／法規',
  'expert-consensus': '臨床共識',
  'needs-provenance-review': '來源補查中',
};

const DESIGN_LABEL: Record<string, string> = {
  systematic_review: '系統性回顧／統合分析',
  rct: '隨機對照試驗 (RCT)',
  guideline: '臨床指引／官方公告',
  cohort: '前瞻性世代研究',
  case_control: '病例對照研究',
  mechanistic: '生理機轉研究',
  consensus: '臨床共識',
};

const labelOf = (map: Record<string, string>, key?: string) =>
  (key && map[key]) || key || '—';

export const KnowledgeExplorerPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedRisk, setSelectedRisk] = useState<string>('all');
  const [selectedKind, setSelectedKind] = useState<string>('all');
  const [selectedCertainty, setSelectedCertainty] = useState<string>('all');
  const [selectedProvenance, setSelectedProvenance] = useState<string>('all');
  const [activeViewMode, setActiveViewMode] = useState<ViewMode>('summary');
  const [masteryLens, setMasteryLens] = useState<'all' | 'public' | 'clinical'>('all');
  const [selectedAtomId, setSelectedAtomId] = useState<string | null>(null);
  const [displayLayout, setDisplayLayout] = useState<'cards' | 'graph'>('cards');

  // Deep link support: e.g. #explore?atom=KA-BP-001
  React.useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      const match = hash.match(/[?&]atom=([^&]+)/);
      if (match && match[1]) {
        const atomId = decodeURIComponent(match[1]);
        const found = PUBLIC_ATOMS.find((a) => a.id === atomId);
        if (found) {
          setSelectedAtomId(found.id);
          setSelectedTopic('all');
          setDisplayLayout('cards');
        }
      }
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, []);

  const topics = useMemo(() => {
    const set = new Set(PUBLIC_ATOMS.map((a) => a.topic));
    return Array.from(set);
  }, []);

  const filteredAtoms = useMemo(() => {
    return PUBLIC_ATOMS.filter((atom) => {
      if (selectedTopic !== 'all' && atom.topic !== selectedTopic) return false;
      if (selectedRisk !== 'all' && atom.risk_class !== selectedRisk) return false;
      if (selectedKind !== 'all' && atom.assertion_kind !== selectedKind) return false;
      if (selectedCertainty !== 'all' && atom.derived_certainty !== selectedCertainty) return false;

      if (selectedProvenance !== 'all') {
        const prov = atom.evidence_records[0]?.provenance_level;
        if (prov !== selectedProvenance) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inStatement = atom.statement_zh.toLowerCase().includes(q);
        const inId = atom.id.toLowerCase().includes(q);
        const inGuard = atom.misuse_guard.toLowerCase().includes(q);
        const inPop = atom.applies_to.population.toLowerCase().includes(q);
        const inTopic = labelOf(TOPIC_LABEL, atom.topic).toLowerCase().includes(q);
        return inStatement || inId || inGuard || inPop || inTopic;
      }

      return true;
    });
  }, [searchQuery, selectedTopic, selectedRisk, selectedKind, selectedCertainty, selectedProvenance]);

  const selectedAtom = useMemo(() => {
    if (!selectedAtomId) return filteredAtoms[0] || null;
    return PUBLIC_ATOMS.find((a) => a.id === selectedAtomId) || filteredAtoms[0] || null;
  }, [selectedAtomId, filteredAtoms]);

  const derivationAudit = useMemo(() => {
    if (!selectedAtom) return null;
    return deriveCertainty(selectedAtom.evidence_records, selectedAtom.certainty_override);
  }, [selectedAtom]);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-fade-in font-sans pb-16">
      <a href="#home" className="discovery-text-link">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>回到首頁</span>
      </a>

      {/* Botanical Editorial Header */}
      <header className="rounded-3xl border border-emerald-200/80 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50/75 via-white to-teal-50/40 dark:from-emerald-950/35 dark:via-[#111C17] dark:to-[#111C17] p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300">
            <BookOpen className="w-3.5 h-3.5" />
            實證知識點索引
          </span>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 tabular-nums">
            收錄 {PUBLIC_ATOMS.length} 條結構化實證條目
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-editorial font-bold tracking-tight text-slate-900 dark:text-white">
          實證知識點索引與文獻對照庫
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 max-w-3xl leading-7">
          將全站核心醫學與健康結論拆解為獨立可查證的知識條目。每一條均附上適用族群、判讀提醒、檢驗門檻、原始研究連結（DOI／PubMed／Google Scholar）與台灣公衛政策依據。
        </p>

        {/* Export & Layout Controls */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="./data/knowledge-graph.json"
              download="knowledge-graph.json"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-slate-700 dark:text-slate-200 transition-colors font-medium"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>匯出知識圖譜 JSON</span>
            </a>
            <a
              href="./data/claims.jsonl"
              download="claims.jsonl"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-slate-700 dark:text-slate-200 transition-colors font-medium"
            >
              <Download className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>匯出實證引用 JSONL</span>
            </a>
          </div>

          <div className="flex rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setDisplayLayout('cards')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
                displayLayout === 'cards'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>條目清單</span>
            </button>
            <button
              type="button"
              onClick={() => setDisplayLayout('graph')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all ${
                displayLayout === 'graph'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>關聯圖譜</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Facet Filtering Bar ── */}
      <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-salud-dark-surface space-y-4 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            aria-label="搜尋知識點陳述、主題、提醒或適用族群"
            placeholder="搜尋知識點內容、代號、判讀提醒或適用族群…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          <div className="space-y-1">
            <label htmlFor="exp-topic" className="text-xs font-medium text-slate-600 dark:text-slate-400 block">主題分類</label>
            <select
              id="exp-topic"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs focus:outline-none"
            >
              <option value="all">全部主題 ({PUBLIC_ATOMS.length})</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {labelOf(TOPIC_LABEL, t)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="exp-risk" className="text-xs font-medium text-slate-600 dark:text-slate-400 block">安全重要性</label>
            <select
              id="exp-risk"
              value={selectedRisk}
              onChange={(e) => setSelectedRisk(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs focus:outline-none"
            >
              <option value="all">全部層級</option>
              <option value="R3">高風險 · 診斷與安全邊界</option>
              <option value="R2">中風險 · 量化與生活建議</option>
              <option value="R1">基礎 · 生理與背景知識</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="exp-kind" className="text-xs font-medium text-slate-600 dark:text-slate-400 block">知識型態</label>
            <select
              id="exp-kind"
              value={selectedKind}
              onChange={(e) => setSelectedKind(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs focus:outline-none"
            >
              <option value="all">全部型態</option>
              {Object.entries(KIND_LABEL).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="exp-certainty" className="text-xs font-medium text-slate-600 dark:text-slate-400 block">證據確定度</label>
            <select
              id="exp-certainty"
              value={selectedCertainty}
              onChange={(e) => setSelectedCertainty(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs focus:outline-none"
            >
              <option value="all">全部層級</option>
              <option value="high">高證據</option>
              <option value="moderate">中證據</option>
              <option value="low">初步證據</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="exp-prov" className="text-xs font-medium text-slate-600 dark:text-slate-400 block">來源性質</label>
            <select
              id="exp-prov"
              value={selectedProvenance}
              onChange={(e) => setSelectedProvenance(e.target.value)}
              className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs focus:outline-none"
            >
              <option value="all">全部來源</option>
              <option value="verified-primary">同儕審查文獻</option>
              <option value="regulatory-statute">官方指引／法規</option>
              <option value="expert-consensus">臨床共識</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Main Content Area (Cards vs Graph) ── */}
      {displayLayout === 'graph' ? (
        <KnowledgeGraphView
          atoms={filteredAtoms}
          onSelectAtom={(atomId) => {
            setSelectedAtomId(atomId);
            setDisplayLayout('cards');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left List (5 cols) */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[760px] overflow-y-auto pr-1">
            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 px-1">
              <span>符合條件：<strong className="text-slate-800 dark:text-slate-200 tabular-nums">{filteredAtoms.length}</strong> 條知識點</span>
              <span>點選查看詳情</span>
            </div>

            {filteredAtoms.map((atom) => {
              const isSelected = selectedAtom?.id === atom.id;
              return (
                <div
                  key={atom.id}
                  {...pressable(() => setSelectedAtomId(atom.id), isSelected)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50/75 dark:bg-emerald-950/35 shadow-sm ring-1 ring-emerald-500/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-salud-dark-surface hover:border-emerald-300 dark:hover:border-emerald-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5 text-xs">
                    <span className="font-mono font-semibold text-emerald-800 dark:text-emerald-300">{atom.id}</span>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[0.72rem]">
                        {labelOf(TOPIC_LABEL, atom.topic)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[0.72rem] font-semibold ${
                          atom.derived_certainty === 'high'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : atom.derived_certainty === 'moderate'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {labelOf(CERTAINTY_LABEL, atom.derived_certainty)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 line-clamp-2 leading-relaxed">
                    {atom.statement_zh}
                  </p>
                </div>
              );
            })}

            {filteredAtoms.length === 0 && (
              <div className="p-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-sm text-slate-500">
                沒有符合條件的知識點，請調整篩選條件。
              </div>
            )}
          </div>

          {/* Right Detail Pane (7 cols) */}
          <div className="lg:col-span-7 sticky top-20">
            {selectedAtom ? (
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-salud-dark-surface p-5 sm:p-7 space-y-6 shadow-sm">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-base text-emerald-800 dark:text-emerald-300">
                        {selectedAtom.id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 font-medium">
                        {labelOf(TOPIC_LABEL, selectedAtom.topic)}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {labelOf(KIND_LABEL, selectedAtom.assertion_kind)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      適用對象：{selectedAtom.applies_to.population}（{selectedAtom.applies_to.region}）· 更新日期：<span className="font-mono tabular-nums">{selectedAtom.last_reviewed}</span>
                    </p>
                  </div>

                  {/* View Switcher */}
                  <div className="flex flex-wrap rounded-full bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
                    {(
                      [
                        { id: 'summary' as const, label: '核心摘要' },
                        { id: 'mastery' as const, label: '多維解析' },
                        { id: 'evidence' as const, label: '文獻來源' },
                        { id: 'safety' as const, label: '安全與政策' },
                      ]
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveViewMode(tab.id)}
                        className={`px-3 py-1.5 rounded-full transition-all ${
                          activeViewMode === tab.id
                            ? 'bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-300 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* View 1: Summary View */}
                {activeViewMode === 'summary' && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="space-y-1.5">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                        核心實證陳述
                      </span>
                      <p className="text-base font-medium text-slate-900 dark:text-slate-100 leading-8">
                        {selectedAtom.statement_zh}
                      </p>
                    </div>

                    {/* Misuse Guard Box */}
                    <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/75 dark:bg-amber-950/20 space-y-1.5">
                      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-semibold text-xs">
                        <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                        <span>判讀與使用提醒</span>
                      </div>
                      <p className="text-sm text-amber-950/90 dark:text-amber-100/90 leading-7">
                        {selectedAtom.misuse_guard}
                      </p>
                    </div>

                    {/* Primary Source Meta with Paper Links */}
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 text-xs space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-slate-500 font-medium">主要參考出處</span>
                        <strong className="text-slate-800 dark:text-slate-200 font-mono">
                          {selectedAtom.primary_source}
                        </strong>
                      </div>

                      {selectedAtom.evidence_records[0] && (() => {
                        const firstEv = selectedAtom.evidence_records[0];
                        const urls = buildPaperUrls(firstEv);
                        return (
                          <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                            <h5 className="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-snug">
                              {firstEv.title || firstEv.citation}
                            </h5>
                            {(firstEv.authors || firstEv.journal || firstEv.year) && (
                              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                                {firstEv.authors && <span>{firstEv.authors}</span>}
                                {firstEv.journal && <span>· {firstEv.journal}</span>}
                                {firstEv.year && <span className="font-mono tabular-nums">({firstEv.year})</span>}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                              {urls.doiUrl && (
                                <a
                                  href={urls.doiUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition-colors font-mono"
                                >
                                  <span>DOI: {firstEv.doi}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              {urls.pubmedUrl && (
                                <a
                                  href={urls.pubmedUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition-colors font-mono"
                                >
                                  <span>PubMed: {firstEv.pmid}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <a
                                href={urls.scholarUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-700 hover:bg-amber-100 font-semibold transition-colors"
                              >
                                <span>Google Scholar</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                              {firstEv.url && !urls.doiUrl && (
                                <a
                                  href={firstEv.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors"
                                >
                                  <span>官方原文</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Clinical Thresholds */}
                    {selectedAtom.threshold_ids && selectedAtom.threshold_ids.length > 0 && (
                      <div className="p-4 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2.5">
                        <div className="flex items-center justify-between text-emerald-900 dark:text-emerald-300 font-semibold text-xs">
                          <span className="flex items-center gap-1.5">
                            <Activity className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                            臨床診斷臨界值與參考標準
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/80 tabular-nums">
                            {selectedAtom.threshold_ids.length} 項
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {selectedAtom.threshold_ids.map((tid) => {
                            const th = CANONICAL_THRESHOLD_MAP[tid];
                            if (!th) return null;
                            return (
                              <div
                                key={tid}
                                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                                    {th.metric_name_zh}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[0.72rem]">
                                    {th.guideline_authority}
                                  </span>
                                </div>
                                <div className="font-mono tabular-nums text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                                  {th.operator === 'range'
                                    ? `${th.value} – ${th.value_upper} ${th.unit}`
                                    : `${th.operator} ${th.value} ${th.unit}`}
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                  {th.actionable_implication_zh}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Medical Terminology Mapping */}
                    {selectedAtom.ontology && (
                      <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-xs space-y-2">
                        <span className="text-slate-600 dark:text-slate-400 block font-semibold">
                          國際醫學標準編碼對應
                        </span>
                        <div className="flex flex-wrap gap-2 font-mono text-xs">
                          {selectedAtom.ontology.mesh_id && (
                            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-emerald-800 dark:text-emerald-300">
                              <strong>MeSH:</strong> {selectedAtom.ontology.mesh_id}
                              {selectedAtom.ontology.mesh_term ? ` (${selectedAtom.ontology.mesh_term})` : ''}
                            </span>
                          )}
                          {selectedAtom.ontology.icd11_code && (
                            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sky-800 dark:text-sky-300">
                              <strong>ICD-11:</strong> {selectedAtom.ontology.icd11_code}
                              {selectedAtom.ontology.icd11_title ? ` (${selectedAtom.ontology.icd11_title})` : ''}
                            </span>
                          )}
                          {selectedAtom.ontology.snomed_ct && (
                            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-indigo-800 dark:text-indigo-300">
                              <strong>SNOMED CT:</strong> {selectedAtom.ontology.snomed_ct}
                              {selectedAtom.ontology.snomed_term ? ` (${selectedAtom.ontology.snomed_term})` : ''}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* View 2: Multi-Dimensional Reading View */}
                {activeViewMode === 'mastery' && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
                      <span className="text-slate-600 dark:text-slate-400 font-semibold px-1.5">閱讀視角：</span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setMasteryLens('all')}
                          className={`px-3 py-1.5 rounded-full font-semibold transition-all ${
                            masteryLens === 'all'
                              ? 'bg-emerald-700 text-white'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          完整 6 面向
                        </button>
                        <button
                          type="button"
                          onClick={() => setMasteryLens('public')}
                          className={`px-3 py-1.5 rounded-full font-semibold transition-all flex items-center gap-1 ${
                            masteryLens === 'public'
                              ? 'bg-emerald-700 text-white'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>生活實用</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setMasteryLens('clinical')}
                          className={`px-3 py-1.5 rounded-full font-semibold transition-all flex items-center gap-1 ${
                            masteryLens === 'clinical'
                              ? 'bg-emerald-700 text-white'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          <Dna className="w-3.5 h-3.5" />
                          <span>機轉與檢驗</span>
                        </button>
                      </div>
                    </div>

                    {selectedAtom.clinical_mastery ? (
                      <div className="space-y-3.5">
                        {(masteryLens === 'all' || masteryLens === 'public') && (
                          <div className="p-4 sm:p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 space-y-1.5">
                            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-semibold text-sm">
                              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                              <span>白話核心與生活比喻</span>
                            </div>
                            <p className="text-sm text-slate-800 dark:text-slate-200 leading-7">
                              {selectedAtom.clinical_mastery.plain_core_zh}
                            </p>
                          </div>
                        )}

                        {(masteryLens === 'all' || masteryLens === 'clinical') && (
                          <div className="p-4 sm:p-5 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20 space-y-1.5">
                            <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-300 font-semibold text-sm">
                              <Dna className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                              <span>生理與生化機轉</span>
                            </div>
                            <p className="text-sm text-slate-800 dark:text-slate-200 leading-7">
                              {selectedAtom.clinical_mastery.biochemical_mechanism_zh}
                            </p>
                          </div>
                        )}

                        {(masteryLens === 'all' || masteryLens === 'clinical') && (
                          <div className="p-4 sm:p-5 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 space-y-1.5">
                            <div className="flex items-center gap-2 text-sky-900 dark:text-sky-300 font-semibold text-sm">
                              <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                              <span>檢驗數值與判讀基準</span>
                            </div>
                            <p className="text-sm text-slate-800 dark:text-slate-200 leading-7">
                              {selectedAtom.clinical_mastery.diagnostic_cutoffs_zh}
                            </p>
                          </div>
                        )}

                        {(masteryLens === 'all' || masteryLens === 'public') && (
                          <div className="p-4 sm:p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1.5">
                            <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-semibold text-sm">
                              <Utensils className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                              <span>飲食與生活調整建議</span>
                            </div>
                            <p className="text-sm text-slate-800 dark:text-slate-200 leading-7">
                              {selectedAtom.clinical_mastery.nutritional_protocol_zh}
                            </p>
                          </div>
                        )}

                        {(masteryLens === 'all' || masteryLens === 'clinical') && (
                          <div className="p-4 sm:p-5 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 space-y-1.5">
                            <div className="flex items-center gap-2 text-rose-900 dark:text-rose-300 font-semibold text-sm">
                              <AlertOctagon className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                              <span>用藥交互作用與安全警示</span>
                            </div>
                            <p className="text-sm text-slate-800 dark:text-slate-200 leading-7">
                              {selectedAtom.clinical_mastery.drug_interactions_red_flags_zh}
                            </p>
                          </div>
                        )}

                        {(masteryLens === 'all' || masteryLens === 'public') && (
                          <div className="p-4 sm:p-5 rounded-2xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-purple-950/20 space-y-1.5">
                            <div className="flex items-center gap-2 text-purple-900 dark:text-purple-300 font-semibold text-sm">
                              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                              <span>常見迷思與關鍵提醒</span>
                            </div>
                            <p className="text-sm text-slate-800 dark:text-slate-200 leading-7">
                              {selectedAtom.clinical_mastery.clinical_pearls_myths_zh}
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-center space-y-2.5">
                        <div className="w-10 h-10 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-700 dark:text-emerald-300">
                          <GraduationCap className="w-5 h-5" />
                        </div>
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                          此條目延伸多維解析整理中
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-6">
                          您可以先在「核心摘要」閱讀主陳述與判讀提醒，或在「文獻來源」查閱原始指引與研究連結。
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* View 3: Evidence Records View */}
                {activeViewMode === 'evidence' && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="p-4 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-2">
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <span className="font-semibold text-sm text-emerald-900 dark:text-emerald-300">
                          證據強度評估：{labelOf(CERTAINTY_LABEL, derivationAudit?.level)}
                        </span>
                        <span className="font-mono tabular-nums text-xs px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
                          參考評分 {derivationAudit?.score.toFixed(1)} / 4.0
                        </span>
                      </div>

                      <div className="space-y-1 pt-2 border-t border-emerald-200/70 dark:border-emerald-900/50 text-xs text-slate-700 dark:text-slate-300 leading-6">
                        {derivationAudit?.rationaleSteps.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">{idx + 1}.</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
                        對應研究與指引紀錄
                      </span>
                      {selectedAtom.evidence_records.map((ev) => {
                        const urls = buildPaperUrls(ev);
                        return (
                          <div
                            key={ev.id}
                            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2.5"
                          >
                            <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
                              <strong className="font-mono text-emerald-800 dark:text-emerald-300">{ev.id}</strong>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                                  {labelOf(DESIGN_LABEL, ev.design)}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                                  {labelOf(PROVENANCE_LABEL, ev.provenance_level)}
                                </span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <h5 className="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-snug">
                                {ev.title || ev.citation}
                              </h5>
                              {(ev.authors || ev.journal || ev.year) && (
                                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                                  {ev.authors && <span>{ev.authors}</span>}
                                  {ev.journal && <span>· <strong className="text-slate-700 dark:text-slate-300">{ev.journal}</strong></span>}
                                  {ev.year && <span className="font-mono tabular-nums">({ev.year})</span>}
                                </div>
                              )}
                            </div>

                            {ev.effect && (
                              <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1 text-slate-700 dark:text-slate-300">
                                <div>
                                  效應估計：<strong className="font-mono">{ev.effect.measure} = {ev.effect.estimate}</strong>
                                </div>
                                <div>對照基準：{ev.effect.comparator}</div>
                                {ev.effect.exposure_definition && (
                                  <div>暴露定義：{ev.effect.exposure_definition}</div>
                                )}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-xs">
                              {urls.doiUrl && (
                                <a
                                  href={urls.doiUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 transition-colors font-mono"
                                >
                                  <span>DOI: {ev.doi}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              {urls.pubmedUrl && (
                                <a
                                  href={urls.pubmedUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition-colors font-mono"
                                >
                                  <span>PubMed: {ev.pmid}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <a
                                href={urls.scholarUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-700 hover:bg-amber-100 font-semibold transition-colors"
                              >
                                <span>Google Scholar</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                              {ev.url && !urls.doiUrl && (
                                <a
                                  href={ev.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors"
                                >
                                  <span>官方原文</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* View 4: Safety & Policy View */}
                {activeViewMode === 'safety' && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="space-y-2.5">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
                        不適用族群與安全邊界
                      </span>
                      {selectedAtom.safety_predicate_ids && selectedAtom.safety_predicate_ids.length > 0 ? (
                        <div className="space-y-2.5">
                          {selectedAtom.safety_predicate_ids.map((pid) => {
                            const pred = CANONICAL_SAFETY_PREDICATES[pid];
                            return (
                              <div
                                key={pid}
                                className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 space-y-1.5"
                              >
                                <div className="flex items-center gap-2 text-rose-800 dark:text-rose-300 font-semibold text-sm">
                                  <ShieldAlert className="w-4 h-4 shrink-0" />
                                  <span>{pred ? pred.name : pid}</span>
                                </div>
                                <p className="text-slate-700 dark:text-slate-300 text-sm leading-7">
                                  {pred ? pred.boundary_explanation_zh : '特殊族群請先諮詢醫師評估。'}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-sm text-slate-600 dark:text-slate-400">
                          此條目無特定疾病排除條件，適用於所列一般族群之日常健康參考；若有慢性病或長期用藥仍建議與醫師討論。
                        </div>
                      )}
                    </div>

                    {selectedAtom.policy_ref_id && (
                      <div className="space-y-2.5">
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
                          對應台灣公衛政策與篩檢資格
                        </span>
                        {(() => {
                          const pol = CANONICAL_TAIWAN_POLICIES[selectedAtom.policy_ref_id!];
                          if (!pol) return null;
                          return (
                            <div className="p-4 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/20 space-y-2 text-sm">
                              <div className="flex flex-wrap justify-between items-center gap-2">
                                <strong className="text-sky-900 dark:text-sky-300">{pol.title_zh}</strong>
                                <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-sky-950 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200 text-xs font-mono tabular-nums">
                                  生效：{pol.effective_from}
                                </span>
                              </div>
                              <div className="space-y-1 text-slate-700 dark:text-slate-300 text-xs leading-6">
                                <div>篩檢方式：{pol.modality_zh}</div>
                                <div>建議週期：{pol.screening_interval_zh}</div>
                                <div>公告版本：{pol.policy_version}</div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 text-center text-sm text-slate-500">
                請從左側清單選取知識點檢視詳情
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
