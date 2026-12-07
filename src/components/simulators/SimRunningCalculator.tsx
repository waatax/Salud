import React, { useState } from 'react';
import { useLanguage } from '../../i18n';
import { Gauge, Timer } from 'lucide-react';

export const SimRunningCalculator: React.FC = () => {
  const { language } = useLanguage();
  const isChinese = language === 'zh-TW';

  const [paceMinutes, setPaceMinutes] = useState<number>(5);
  const [paceSeconds, setPaceSeconds] = useState<number>(30);
  const [cadence, setCadence] = useState<number>(174);
  const [heightCm, setHeightCm] = useState<number>(175);
  const [targetDistance, setTargetDistance] = useState<'10K' | 'HALF' | 'FULL'>('FULL');

  // Math Calculations:
  // Pace in seconds/km
  const totalPaceSeconds = paceMinutes * 60 + paceSeconds;
  // Speed in m/s
  const speedMps = 1000 / totalPaceSeconds;
  // Speed in km/h
  const speedKmh = (speedMps * 3.6).toFixed(1);
  // Stride Length in meters = speedMps / (cadence / 60)
  const strideLengthM = speedMps / (cadence / 60);
  const strideLengthCm = Math.round(strideLengthM * 100);
  const strideRatioToHeight = Math.round((strideLengthCm / heightCm) * 100);

  const distanceKm = targetDistance === '10K' ? 10 : targetDistance === 'HALF' ? 21.0975 : 42.195;
  const finishTimeMinutes = Math.round((distanceKm * totalPaceSeconds) / 60);
  const finishHours = Math.floor(finishTimeMinutes / 60);
  const finishMins = finishTimeMinutes % 60;

  // Example planning assumptions, separate from pace calculations.
  const raceHours = finishTimeMinutes / 60;
  const exampleGels = Math.floor(finishTimeMinutes / 35);
  const hourlyFluidMl = 500;
  const totalFluidL = ((raceHours * hourlyFluidMl) / 1000).toFixed(1);

  return (
    <div className="p-5 sm:p-7 rounded-3xl border border-salud-cyan/50 bg-slate-900/90 shadow-2xl space-y-6 text-slate-100 font-sans">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg sm:text-xl font-display font-extrabold text-white flex items-center gap-2">
            <Gauge className="w-5 h-5 text-salud-cyan" />
            {isChinese ? '跑步配速與步長計算機' : 'Running pace and step length calculator'}
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            {isChinese ? '設定配速與步頻，換算時速、單步步長與預計完賽時間。' : 'Use pace and cadence to calculate speed, step length and an estimated finish time.'}
          </p>
        </div>
      </div>

      {/* Input Parameters Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
        {/* Pace Input */}
        <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
          <div className="flex justify-between text-slate-300">
            <span>{isChinese ? '目標配速（分:秒／公里）' : 'Pace (min:sec / km)'}</span>
            <strong className="text-salud-cyan text-sm">
              {paceMinutes}:{paceSeconds.toString().padStart(2, '0')} /km
            </strong>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <div className="flex-1">
              <label htmlFor="running-pace-minutes" className="text-[0.75rem] text-slate-400">{isChinese ? '分鐘' : 'Minutes'}</label>
              <input
                type="range"
                id="running-pace-minutes"
                min="3"
                max="9"
                value={paceMinutes}
                onChange={(e) => setPaceMinutes(Number(e.target.value))}
                className="w-full accent-salud-cyan cursor-pointer"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="running-pace-seconds" className="text-[0.75rem] text-slate-400">{isChinese ? '秒數' : 'Seconds'}</label>
              <input
                type="range"
                id="running-pace-seconds"
                min="0"
                max="55"
                step="5"
                value={paceSeconds}
                onChange={(e) => setPaceSeconds(Number(e.target.value))}
                className="w-full accent-salud-cyan cursor-pointer"
              />
            </div>
          </div>
          <span className="text-[0.75rem] text-slate-400 block pt-0.5">{isChinese ? '時速' : 'Speed'} · {speedKmh} km/h</span>
        </div>

        {/* Cadence Input */}
        <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
          <div className="flex justify-between text-slate-300">
            <label htmlFor="running-cadence">{isChinese ? '跑步步頻' : 'Cadence'}</label>
            <strong className="text-sm text-amber-300">
              {cadence} spm
            </strong>
          </div>
          <input
            type="range"
            id="running-cadence"
            min="120"
            max="205"
            value={cadence}
            onChange={(e) => setCadence(Number(e.target.value))}
            className="w-full accent-salud-amber cursor-pointer"
          />
          <span className="block text-[0.75rem] text-slate-400">
            {isChinese ? '填入自己在這個配速的步頻。' : 'Enter the step rate you use at this pace.'}
          </span>
        </div>

        {/* Height Input */}
        <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-1.5">
          <div className="flex justify-between text-slate-300">
            <label htmlFor="running-height">{isChinese ? '跑者身高' : 'Runner height'}</label>
            <strong className="text-purple-300 text-sm">{heightCm} cm</strong>
          </div>
          <input
            type="range"
            id="running-height"
            min="150"
            max="200"
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
          <span className="text-[0.75rem] text-slate-400 block pt-0.5">{isChinese ? '用於換算步長占身高的比率。' : 'Used to express step length as a percentage of height.'}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="space-y-1 rounded-2xl border border-slate-800 bg-slate-950 p-3.5">
          <span className="block text-xs text-slate-400">{isChinese ? '單步步長' : 'Step length'}</span>
          <strong className="font-display text-xl font-extrabold text-white">{strideLengthCm} cm</strong>
        </div>
        <div className="space-y-1 rounded-2xl border border-slate-800 bg-slate-950 p-3.5">
          <span className="block text-xs text-slate-400">{isChinese ? '步長占身高' : 'Step length as a share of height'}</span>
          <strong className="font-display text-xl font-extrabold text-salud-cyan">{strideRatioToHeight}%</strong>
        </div>
      </div>

      {/* Race Target & Fueling Protocol */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-4 text-xs font-mono">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-white font-bold">
            <Timer className="w-4 h-4 text-salud-amber" />
            <span>{isChinese ? '比賽完賽時間與補給示例' : 'Race time and example fueling'}</span>
          </div>

          <div className="flex gap-1">
            {(['10K', 'HALF', 'FULL'] as const).map((dist) => (
              <button
                key={dist}
                type="button"
                aria-pressed={targetDistance === dist}
                onClick={() => setTargetDistance(dist)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  targetDistance === dist
                    ? 'bg-salud-cyan text-black'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {dist === 'FULL' ? '42.195 km' : dist === 'HALF' ? '21.1 km' : '10 km'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[0.75rem] block">{language === 'zh-TW' ? '預計完賽總時間' : 'Projected Finish Time'}</span>
            <strong className="text-lg font-display text-salud-amber font-extrabold">
              {finishHours > 0 && (isChinese ? `${finishHours} 小時 ` : `${finishHours} h `)}{finishMins} {isChinese ? '分鐘' : 'min'}
            </strong>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[0.75rem] block">{isChinese ? '能量膠示例（每 35 分鐘 1 包）' : 'Example gels (one per 35 min)'}</span>
            <strong className="text-lg font-display text-emerald-400 font-extrabold">
              {exampleGels} {isChinese ? '包' : 'gels'}
            </strong>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-400 text-[0.75rem] block">{isChinese ? '補水示例（每小時 500 mL）' : 'Example fluids (500 mL per hour)'}</span>
            <strong className="text-lg font-display text-cyan-400 font-extrabold">
              {totalFluidL} L
            </strong>
          </div>
        </div>

        <p className="text-[0.75rem] text-slate-400 leading-relaxed">
          {isChinese
            ? '補給數字是用固定條件演算的示例。安排長跑補給時，請考量天氣、口渴感、跑程與腸胃耐受度，並先在練習時試用。'
            : 'Fuel and fluid totals use fixed example inputs. For long runs, consider weather, thirst, duration and gut tolerance, and test your plan in training.'}
        </p>
      </div>
    </div>
  );
};
