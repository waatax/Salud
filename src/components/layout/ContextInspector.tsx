import React from 'react';
import { KnowledgePage } from '../../types';
import { Printer } from 'lucide-react';

interface Props {
  page: KnowledgePage;
  onSelectKP?: (kpId: string) => void;
}

const KP_TYPE_LABEL: Record<string, string> = {
  mechanism: '機制',
  number: '數據',
  comparison: '對照',
  action: '行動',
  myth: '迷思',
  risk: '風險',
  context: '情境',
};

export const ContextInspector: React.FC<Props> = ({ page, onSelectKP }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <aside
      data-print-hide
      aria-label="本頁重點導覽"
      className="w-72 shrink-0 sticky top-16 h-[calc(100vh-4rem)] border-l border-salud-light-border/80 dark:border-salud-dark-border/80 bg-salud-light-surface/70 dark:bg-salud-dark-surface/40 p-4 space-y-5 overflow-y-auto text-xs font-sans transition-colors"
    >
      {/* KP Quick Jump */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-slate-800 dark:text-slate-200 font-semibold text-xs">
          <span>本頁知識點 ({page.kps.length})</span>
          <span className="text-[0.72rem] text-emerald-700 dark:text-emerald-400">點擊跳轉</span>
        </div>

        <div className="space-y-1.5">
          {page.kps.map((kp) => (
            <button
              key={kp.id}
              type="button"
              onClick={() => onSelectKP && onSelectKP(kp.id)}
              className="w-full text-left p-2.5 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors group"
            >
              <div className="flex items-center justify-between text-[0.72rem] text-slate-500 dark:text-slate-400 mb-1">
                <span className="font-mono text-emerald-800 dark:text-emerald-300 font-semibold">{kp.id}</span>
                <span className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {KP_TYPE_LABEL[kp.kp_type] || kp.kp_type}
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-xs leading-snug line-clamp-2 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
                {kp.one_liner}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Prerequisites */}
      {page.prerequisites && page.prerequisites.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-salud-light-border/80 dark:border-salud-dark-border/60">
          <span className="font-semibold text-slate-600 dark:text-slate-400 block text-xs">
            建議先備閱讀
          </span>
          <div className="flex flex-wrap gap-1.5">
            {page.prerequisites.map((req, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 text-emerald-800 dark:text-emerald-300 border border-slate-200 dark:border-slate-700 font-mono text-[0.72rem]"
              >
                {req}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Evidence Window Summary */}
      <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/60 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-600 dark:text-slate-400">參考文獻時效</span>
          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
            {page.evidence_freshness}
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-slate-800">
          <span className="text-slate-500">最後更新</span>
          <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{page.last_reviewed}</span>
        </div>
      </div>

      {/* Print Action */}
      <div className="pt-2 border-t border-salud-light-border/80 dark:border-salud-dark-border/60">
        <button
          type="button"
          onClick={handlePrint}
          className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-400 dark:hover:border-emerald-600 bg-white dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-center gap-1.5 text-xs font-semibold"
        >
          <Printer className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
          <span>列印本頁重點講義</span>
        </button>
      </div>
    </aside>
  );
};
