import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import type { ChapterId } from '../../config/routes';

interface Guide {
  question: string;
  steps: [string, string, string];
  rows: [situation: string, insight: string, page: number][];
}

const guides: Record<ChapterId, Guide> = {
  W: { question: '今天的水分從哪裡來，又從哪裡流失？', steps: ['飲水與食物', '體液平衡', '尿液與汗水'], rows: [
    ['平日補水', '把飲料、湯和食物中的水分一起計入。', 4],
    ['看到八杯水建議', '先釐清杯量與情境，再理解個人需求為何不同。', 5]] },
  O: { question: '換一種油，餐盤裡哪種脂肪跟著改變？', steps: ['找出原本用油', '比較脂肪組成', '選擇替換用油'], rows: [
    ['讀油品標示', '飽和、單元與多元不飽和描述的是脂肪酸結構。', 2],
    ['想調整血脂', '記下新油取代了哪種脂肪，才能判斷這次替換。', 5]] },
  A: { question: '為什麼同桌喝酒，有人很快就臉紅？', steps: ['攝入乙醇', '形成乙醛', '代謝為乙酸'], rows: [
    ['想了解酒精代謝', '沿著兩個代謝步驟找出 ADH 和 ALDH2 各自的作用。', 2],
    ['喝一點就臉紅', '乙醛可能累積；臉紅時應停止飲酒。', 3]] },
  E: { question: '如何看待手錶上的熱量和體重計上的數字？', steps: ['估算能量消耗', '記錄日常變化', '比較長期趨勢'], rows: [
    ['計算每日消耗', '公式提供起始估計，活動量也會影響結果。', 4],
    ['體重變化慢下來', '體重與能量需求會一起變動，固定換算容易高估變化。', 2]] },
  P: { question: '如何把蛋白質和肌力訓練排進日常？', steps: ['盤點蛋白質來源', '分配到各餐', '安排阻力訓練'], rows: [
    ['早餐常只有吐司', '先看看是否方便加一份蛋、豆製品或乳品。', 2],
    ['剛開始練肌力', '一起檢視整天的進食與訓練安排。', 5]] },
  C: { question: '同樣是主食，怎麼比較一碗飯和另一碗飯？', steps: ['辨認穀物種類', '比較纖維含量', '對照實際份量'], rows: [
    ['挑選全穀食品', '看原料中的全穀成分，顏色深淺不足以判斷。', 5],
    ['想理解餐後血糖', '升糖指數描述品質，升糖負荷還把攝取量算進去。', 1]] },
  S: { question: '飲料裡的糖，哪些算進一天的游離糖？', steps: ['找糖的來源', '確認整杯份量', '加總游離糖'], rows: [
    ['用蜂蜜或果汁調味', '蜂蜜與果汁裡的糖都計入游離糖。', 4],
    ['購買調味優格', '營養標示列總糖；配料表能幫忙辨認添加糖來源。', 5]] },
  N: { question: '一餐吃進多少鈉，怎麼從標示算出來？', steps: ['讀每份鈉量', '乘以食用份數', '納入湯與醬料'], rows: [
    ['包裝列出毫克數', '鈉與食鹽重量不同；1 克食鹽約含 400 毫克鈉。', 4],
    ['考慮含鉀低鈉鹽', '腎功能異常或服用影響血鉀的藥物時，先詢問照護團隊。', 3]] },
  M: { question: '營養素吃進去後，哪些因素影響吸收？', steps: ['辨認營養素', '查看食物來源', '考慮餐點搭配'], rows: [
    ['主要從植物攝取鐵', '含維生素 C 的食物能幫助非血基質鐵吸收。', 2],
    ['想增加鈣攝取', '先盤點食物來源，再討論是否需要補充。', 5]] },
  D: { question: '看到一種飲食宣稱能延壽，怎麼判讀？', steps: ['找出研究對象', '確認比較組', '解讀健康結果'], rows: [
    ['看到風險降低的標題', '追問原始風險與追蹤時間，才能理解差距大小。', 4],
    ['把研究用在午餐', '用台灣常見食材對照餐盤，找出可以經常做到的搭配。', 5]] },
  F: { question: '怎麼看出一整包實際吃進多少？', steps: ['讀每份數值', '確認吃了幾份', '換算攝取總量'], rows: [
    ['一包分成兩份', '若吃完整包，每份標出的糖與鈉都要乘以二。', 1],
    ['替有食物過敏的人採買', '一併核對成分、過敏原與交叉接觸提醒。', 4]] },
};

export function ChapterGuide({ id }: { id: string }) {
  if (!Object.prototype.hasOwnProperty.call(guides, id)) return null;
  const guide = guides[id as ChapterId];
  return (
    <section aria-labelledby="chapter-guide-title" className="rounded-3xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-5 bg-white dark:bg-slate-900">
      <h2 id="chapter-guide-title" className="flex items-start gap-2 text-lg font-bold"><Compass aria-hidden="true" className="shrink-0 text-teal-600" />{guide.question}</h2>
      <ol aria-label="概念圖解" className="grid gap-2 sm:grid-cols-3">
        {guide.steps.map((step, index) => <li key={step} className="rounded-xl bg-teal-50 dark:bg-teal-950 p-3 text-sm font-semibold flex justify-between items-center">
          {step}{index < 2 && <ArrowRight aria-hidden="true" size={16} className="rotate-90 sm:rotate-0" />}
        </li>)}
      </ol>
      <table className="w-full text-left text-sm leading-relaxed">
        <caption className="sr-only">生活情境與延伸閱讀</caption>
        <thead><tr><th scope="col" className="py-2 pr-4">生活情境</th><th scope="col">判讀重點與選讀</th></tr></thead>
        <tbody>{guide.rows.map(([situation, insight, page]) => <tr key={page} className="border-t border-slate-200 dark:border-slate-700">
          <th scope="row" className="w-1/3 align-top py-3 pr-4">{situation}</th>
          <td className="py-3">{insight}<a className="mt-1 flex items-center gap-1 underline text-teal-800 dark:text-teal-300" href={`#${id}/PAGE-${id}-${String(page).padStart(2, '0')}`} aria-label={`閱讀第 ${page} 節：${situation}`}><BookOpen size={14} aria-hidden="true" />閱讀第 {page} 節</a></td>
        </tr>)}</tbody>
      </table>
    </section>
  );
}
