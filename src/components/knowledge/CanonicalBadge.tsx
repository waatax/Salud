import React, { useState } from 'react';
import { ShieldCheck, ExternalLink, AlertTriangle, BookOpen, X, ChevronRight } from 'lucide-react';
import { useCanonicalAtoms } from '../../knowledge/useCanonicalAtoms';
import { buildPaperUrls } from '../../utils/paperLinks';

interface CanonicalBadgeProps {
  atomId: string;
  variant?: 'inline' | 'compact' | 'pill';
  className?: string;
}

const CERTAINTY_LABEL: Record<string, string> = {
  high: '高證據',
  moderate: '中證據',
  low: '初步證據',
  'very-low': '待驗證',
};

export const CanonicalBadge: React.FC<CanonicalBadgeProps> = ({
  atomId,
  variant = 'pill',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // The pack loads after the page renders; the badge appears once it arrives.
  const atom = useCanonicalAtoms()?.get(atomId);
  if (!atom) return null;

  const certLabel = CERTAINTY_LABEL[atom.derived_certainty] || atom.derived_certainty;

  return (
    <>
      {/* Trigger Badge */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        title={`檢視實證知識點 ${atom.id} 與判讀提醒`}
        className={`inline-flex items-center gap-1.5 transition-all text-left ${
          variant === 'pill'
            ? 'px-2.5 py-0.5 rounded-full text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 hover:border-emerald-300 dark:bg-emerald-950/60 dark:border-emerald-700/60 dark:text-emerald-300 dark:hover:border-emerald-500'
            : variant === 'compact'
            ? 'px-2 py-0.5 rounded text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300'
            : 'text-xs text-emerald-800 dark:text-emerald-300 underline underline-offset-2'
        } ${className}`}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
        <span className="font-mono font-semibold">{atom.id}</span>
        <span className="text-[0.72rem] px-1.5 py-0.2 rounded-full bg-white/80 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 font-medium">
          {certLabel}
        </span>
      </button>

      {/* Detail Dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`實證知識點 ${atom.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#111C17] border border-slate-200 dark:border-emerald-800/60 rounded-2xl w-full max-w-lg p-5 sm:p-6 shadow-2xl relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">{atom.id}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    實證知識點摘要與判讀提醒
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label="關閉"
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="mt-4 space-y-3.5">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">核心實證陳述</div>
                <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
                  {atom.statement_zh}
                </p>
              </div>

              {/* Misuse Guard */}
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/50 text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-amber-900 dark:text-amber-300 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                  <span>判讀與使用提醒</span>
                </div>
                <p className="text-xs text-amber-950/90 dark:text-amber-100/90 leading-relaxed">
                  {atom.misuse_guard}
                </p>
              </div>

              {/* Meta details */}
              <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  適用族群：<span className="text-slate-900 dark:text-slate-100 font-medium">{atom.applies_to.population}</span>
                </div>
                <div>
                  證據層級：<span className="text-emerald-800 dark:text-emerald-300 font-semibold">{certLabel}</span>
                </div>
                <div className="truncate">
                  參考出處：<span className="text-slate-800 dark:text-slate-200">{atom.primary_source}</span>
                </div>
                <div>
                  整理日期：<span className="text-slate-800 dark:text-slate-200 font-mono tabular-nums">{atom.last_reviewed}</span>
                </div>
              </div>

              {/* Research Paper Citation & Direct Links */}
              {atom.evidence_records[0] && (() => {
                const firstEv = atom.evidence_records[0];
                const urls = buildPaperUrls(firstEv);
                return (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-slate-600 dark:text-slate-400">
                      <span className="font-semibold flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                        <BookOpen className="w-3.5 h-3.5" />
                        參考研究文獻
                      </span>
                      {firstEv.doi && (
                        <a
                          href={urls.doiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-sky-700 dark:text-sky-400 hover:underline flex items-center gap-0.5 text-xs"
                        >
                          <span>DOI: {firstEv.doi}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <div className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {firstEv.title || firstEv.citation}
                    </div>
                    {(firstEv.journal || firstEv.year || firstEv.authors) && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {firstEv.journal} {firstEv.year ? `(${firstEv.year})` : ''} {firstEv.authors ? `· ${firstEv.authors}` : ''}
                      </div>
                    )}

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <a
                        href={urls.scholarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-700/60 text-amber-900 dark:text-amber-300 px-2.5 py-1 rounded-lg transition-colors font-semibold"
                      >
                        <span>Google Scholar</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {urls.pubmedUrl && (
                        <a
                          href={urls.pubmedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 rounded-lg transition-colors font-semibold"
                        >
                          <span>PubMed</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Jump to Explorer */}
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Salud 實證知識點索引
              </span>
              <a
                href={`#explore?atom=${atom.id}`}
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-xs bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-full transition-colors font-semibold"
              >
                查看完整文獻與邊界
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
