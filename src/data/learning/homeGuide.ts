/**
 * homeGuide.ts — every link and line of copy on the home page (v8.0).
 *
 * Before v8.0 the home page hard-coded its links inside the component, so the dead-link
 * test never saw them, and the same two destinations (healthy diet, supplements) were
 * linked from six different modules. The home page now reads from this file: each
 * destination appears once, in the module whose job it is, and
 * `src/compose/__tests__/homeGuide.test.ts` resolves every hash to a real page.
 *
 * Copy rule: write the way a pharmacist or dietitian would explain it across a counter.
 * Lead with the reader's situation, keep jargon and abbreviations for the topic pages.
 */
import { SUPPLEMENT_COUNT } from '../../config/version';

export type HomeIconKey = 'food' | 'pill' | 'move' | 'moon' | 'report' | 'care';

export interface HomeLink {
  label: string;
  /** In-app hash route without the leading `#`. */
  hash: string;
}

/** The lesson the hero recommends to a first-time reader. Healthy diet comes first. */
export const HOME_FEATURED_LESSON_ID = 'L-EAT-01';

/** Search shortcuts under the hero search box: everyday questions → a query that finds the answer. */
export const HOME_QUICK_QUESTIONS: { label: string; query: string }[] = [
  { label: '便當怎麼配才均衡', query: '便當' },
  { label: '蛋白質要吃多少', query: '蛋白質' },
  { label: '肌酸有用嗎', query: '肌酸' },
  { label: '血壓怎麼量才準', query: '血壓' },
  { label: '健檢 LDL 偏高', query: 'LDL' },
  { label: '半夜醒來睡不好', query: '失眠' },
];

/** Other ways in, shown under the featured lesson for readers who arrive with a different need. */
export const HOME_STARTERS: (HomeLink & { icon: HomeIconKey; hint: string })[] = [
  { label: '看懂健檢報告的紅字', hint: '輸入數字，看落在哪個範圍', hash: 'checkup', icon: 'report' },
  { label: '不舒服，該看哪一科？', hint: '從症狀找到合適的門診', hash: 'clinic/by/symptom', icon: 'care' },
  { label: '健康實作手冊', hint: '急救、自我檢查，照圖做一次', hash: 'skills', icon: 'care' },
  { label: '4 週健康啟動計畫', hint: '每週一件做得到的小事', hash: 'start', icon: 'move' },
];

export interface HomePillar {
  id: string;
  title: string;
  description: string;
  /** Short factual line under the title — counts and scope, never a slogan. */
  meta: string;
  hash: string;
  cta: string;
  icon: HomeIconKey;
  /** File in `public/`; the supplements card uses an illustrated band instead of a photo. */
  photo?: string;
  photoAlt?: string;
  links: HomeLink[];
}

/** 「生活四大基礎」: the four everyday levers, healthy diet first. */
export const HOME_PILLARS: HomePillar[] = [
  {
    id: 'diet',
    title: '健康飲食',
    description: '從一個便當開始：看懂餐盤比例，吃夠蛋白質、選對油、補足膳食纖維，再挑一種適合自己的飲食方式。',
    meta: '9 大飲食主題・11 章深度課綱',
    hash: 'diet',
    cta: '進入健康飲食',
    icon: 'food',
    photo: 'salud-healthy-morning.webp',
    photoAlt: '晨光中的餐桌，擺著開水、筆記本和一碗新鮮水果',
    links: [
      { label: '餐盤比例與六大營養素', hash: 'diet' },
      { label: '比較地中海、DASH 等 7 種吃法', hash: 'diet/patterns' },
      { label: '外食便當 10 堂小課', hash: 'learn/eat' },
      { label: '喝水、選油與飲酒', hash: 'W' },
    ],
  },
  {
    id: 'supplements',
    title: '營養與保健 Wiki',
    description: '按類別查營養素、補充品與食物，閱讀人體研究、產品標示及用藥注意事項。',
    meta: `${SUPPLEMENT_COUNT} 項成分・依研究強度分級`,
    hash: 'supplements',
    cta: '開啟分類索引',
    icon: 'pill',
    links: [
      { label: '蛋白質與胺基酸', hash: 'supplements/AMINO_PROTEIN' },
      { label: '肌酸與運動補給', hash: 'supplements/PERFORMANCE_ENERGY' },
      { label: '維生素與礦物質', hash: 'supplements/VITAMINS_MINERALS' },
      { label: '膳食纖維與益生元', hash: 'supplements/FIBER_PREBIOTICS' },
    ],
  },
  {
    id: 'move',
    title: '運動與肌力',
    description: '從散步時「還能不能說話」學會感受強度，再循序加入肌力訓練，練出走得遠、不易跌倒的身體。',
    meta: '8 種運動指南・肌力訓練知識全圖',
    hash: 'exercise',
    cta: '開始運動',
    icon: 'move',
    photo: 'salud-park-walk.webp',
    photoAlt: '清晨綠蔭公園步道上，有人輕鬆健走',
    links: [
      { label: '運動入門與強度', hash: 'exercise' },
      { label: '肌力與肌耐力訓練', hash: 'exercise/strength' },
      { label: '跑步配速與防傷', hash: 'exercise/running' },
      { label: '伸展與活動度', hash: 'exercise/mobility' },
    ],
  },
  {
    id: 'rest',
    title: '睡眠與壓力',
    description: '固定起床時間、抓對咖啡因的時間，再學幾個隨時能做的放鬆呼吸，讓身體真正休息。',
    meta: '睡眠、情緒與身心練習',
    hash: 'sleep',
    cta: '睡個好覺',
    icon: 'moon',
    photo: 'salud-sleep-journal.webp',
    photoAlt: '清晨窗光照在床邊攤開的睡眠日記和鉛筆上',
    links: [
      { label: '睡眠與失眠', hash: 'sleep' },
      { label: '咖啡因代謝試算', hash: 'sleep/CAFFEINE_SIM' },
      { label: '壓力與情緒', hash: 'mental' },
      { label: '正念與呼吸練習', hash: 'mindbody' },
    ],
  },
];

export interface HomeIntentStep {
  /** What kind of step this is, e.g. 「6 分鐘入門」. The step number is rendered by the UI. */
  tag: string;
  title: string;
  desc: string;
  hash: string;
}

export interface HomeIntent {
  id: string;
  /** Tab label: the reader's situation in a few words. */
  short: string;
  icon: HomeIconKey;
  /** Full sentence shown above the three steps. */
  label: string;
  summary: string;
  /** One evidence-based takeaway the reader can use even without clicking. */
  tip: string;
  steps: [HomeIntentStep, HomeIntentStep, HomeIntentStep];
  more: HomeLink[];
}

/** 「你現在最想先解決哪件事？」: six real situations, each a read → understand → go further path. */
export const HOME_INTENTS: HomeIntent[] = [
  {
    id: 'diet',
    short: '吃得更健康',
    icon: 'food',
    label: '想吃得更健康，外食也能配得好',
    summary: '不用算熱量。先學會看一個便當缺了什麼，再認識蛋白質、好油和膳食纖維，最後挑一種適合自己的吃法。',
    tip: '各國飲食指引的共同點其實很簡單：半盤蔬菜、一掌心蛋白質、主食換成全穀，用植物油取代動物油。',
    steps: [
      { tag: '6 分鐘入門', title: '我的餐盤：一餐怎麼配', desc: '用拳頭和掌心，快速看出外食便當缺了哪一類。', hash: 'learn/eat/L-EAT-01' },
      { tag: '營養全覽', title: '六大營養素與飲食法比較', desc: '認識每天需要的營養，比較地中海、DASH 等 7 種吃法。', hash: 'diet' },
      { tag: '生活細節', title: '家裡的油怎麼選', desc: '看懂脂肪酸和發煙點，挑對廚房裡那兩罐油。', hash: 'O' },
    ],
    more: [
      { label: '蛋白質怎麼分散吃', hash: 'learn/eat/L-EAT-02' },
      { label: '醣、糖與膳食纖維', hash: 'learn/eat/L-EAT-03' },
      { label: '一天要喝多少水', hash: 'W' },
    ],
  },
  {
    id: 'supplements',
    short: '保健品怎麼挑',
    icon: 'pill',
    label: '想知道保健品值不值得吃',
    summary: '保健品不是越多越好。先看人體研究支不支持、劑量和型態對不對，再確認會不會和正在吃的藥互相影響。',
    tip: '評估一項補給品，先問三件事：有沒有人體隨機對照試驗？用的是哪一種型態？每天的安全上限是多少？',
    steps: [
      { tag: '蛋白質與肌酸', title: '蛋白質、胺基酸與肌酸', desc: '乳清蛋白、必需胺基酸和一水肌酸，研究到底怎麼說。', hash: 'supplements/AMINO_PROTEIN' },
      { tag: '維生素與礦物質', title: '維生素 D、B12 與鐵', desc: '哪些人比較容易缺、要不要先抽血確認，補太多有什麼風險。', hash: 'supplements/VITAMINS_MINERALS' },
      { tag: '用藥安全', title: `${SUPPLEMENT_COUNT} 項總表與藥物交互作用`, desc: '正在吃抗凝血劑、降血脂藥、甲狀腺素或有腎臟病，先看這裡。', hash: 'supplements' },
    ],
    more: [
      { label: '肌酸與運動補給', hash: 'supplements/PERFORMANCE_ENERGY' },
      { label: '膳食纖維與益生元', hash: 'supplements/FIBER_PREBIOTICS' },
      { label: '用藥安全小課', hash: 'learn/basics/L-BAS-06' },
    ],
  },
  {
    id: 'fitness',
    short: '開始運動',
    icon: 'move',
    label: '想開始運動、練肌力或健康減重',
    summary: '從走路開始就很好。先學會感受運動強度，再循序加入肌力訓練；想減重時，記得一起把肌肉顧住。',
    tip: '減重時如果沒有搭配每週 2 次肌力訓練和足夠的蛋白質，減掉的體重裡可能有不少是肌肉。',
    steps: [
      { tag: '6 分鐘入門', title: '每週 150 分鐘：運動量的基本盤', desc: '用「還能不能說話」判斷強度，算出自己動得夠不夠。', hash: 'learn/move/L-MOVE-01' },
      { tag: '專項訓練', title: '肌力訓練與 8 種運動指南', desc: '重訓、跑步、單車、登山、伸展與球類，一步步上手。', hash: 'exercise/strength' },
      { tag: '體態管理', title: '健康減重，也保住肌肉', desc: '熱量赤字怎麼抓，減重藥物的效果、副作用與限制。', hash: 'obesity' },
    ],
    more: [
      { label: '為什麼要先練肌力', hash: 'learn/move/L-MOVE-08' },
      { label: '跑步配速與防傷', hash: 'exercise/running' },
      { label: '4 週健康啟動計畫', hash: 'start' },
    ],
  },
  {
    id: 'checkup',
    short: '看懂健檢',
    icon: 'report',
    label: '剛拿到健檢報告，想看懂紅字',
    summary: '先別緊張。輸入數字就能看到落在哪個範圍，學會在家正確量血壓，並把想問醫師的問題整理好。',
    tip: '診間量的血壓常因緊張偏高。連續 7 天、早晚各量 2 次的「722 量法」，比單次數字更有參考價值。',
    steps: [
      { tag: '數字快查', title: '健檢報告逐項看懂', desc: '血壓、血糖、糖化血色素、LDL、腎功能與腰圍代表什麼。', hash: 'checkup' },
      { tag: '三高一起顧', title: '血壓、血糖、血脂', desc: '飲食、餐後散步與用藥追蹤，三高共通的照顧方法。', hash: 'cardiometabolic/THREE_HIGHS' },
      { tag: '肝臟健康', title: '脂肪肝是什麼？', desc: '代謝性脂肪肝怎麼評估，生活上可以從哪裡改善。', hash: 'gastro/MASLD_FATTY' },
    ],
    more: [
      { label: '代謝症候群入門課', hash: 'learn/prevent/L-PRE-01' },
      { label: '在家量血壓 722', hash: 'cardiometabolic/BP_722' },
      { label: 'B 型肝炎報告', hash: 'hepb/TESTS' },
    ],
  },
  {
    id: 'sleep',
    short: '睡眠與壓力',
    icon: 'moon',
    label: '睡不好、常疲倦、壓力大',
    summary: '失眠超過 3 個月，國際指引建議的第一步是「失眠認知行為治療」和調整作息，而不是先吃安眠藥。',
    tip: '早上曬 10 分鐘太陽、下午之後少喝咖啡、睡前做幾次慢慢吐氣的呼吸，是多數人最容易開始的三件事。',
    steps: [
      { tag: '找出原因', title: '睡多久才夠？時數與規律都重要', desc: '從起床時間、咖啡因和打呼，找出睡不好的線索。', hash: 'learn/rest/L-REST-01' },
      { tag: '工具與圖解', title: '睡眠專區與咖啡因試算', desc: '算出咖啡因何時代謝完，認識睡眠效率與打呼篩檢。', hash: 'sleep' },
      { tag: '放鬆練習', title: '呼吸、正念與身心練習', desc: '學幾個隨時能做的放鬆方法，找回生活節奏。', hash: 'mindbody' },
    ],
    more: [
      { label: '壓力與情緒', hash: 'mental' },
      { label: '睡眠相關補給品', hash: 'supplements/COGNITIVE_SLEEP' },
      { label: '失眠的第一線治療', hash: 'learn/rest/L-REST-02' },
    ],
  },
  {
    id: 'care',
    short: '就醫與照護',
    icon: 'care',
    label: '身體不舒服，或想照顧家中長輩',
    summary: '從症狀找到合適的科別，知道哪些情況要馬上就醫；也能查長照資源，陪家人健康變老。',
    tip: '看診前寫下「什麼時候開始、什麼情況會變嚴重、正在吃的藥和保健品」，醫師能更快掌握狀況。',
    steps: [
      { tag: '症狀導引', title: '不舒服，該看哪一科？', desc: '依身體部位和症狀對照科別，列出看診前要準備的問題。', hash: 'clinic/by/symptom' },
      { tag: '常見困擾', title: '腰痠背痛、手腳發麻', desc: '讀懂骨刺、椎間盤與神經壓迫，知道何時該就醫。', hash: 'spine' },
      { tag: '長輩照護', title: '長照資源與健康老化', desc: '長照服務怎麼申請，預防肌少症、跌倒與骨質疏鬆。', hash: 'ltc' },
    ],
    more: [
      { label: '腸胃與肝膽', hash: 'gastro' },
      { label: '癌症篩檢與治療', hash: 'oncology' },
      { label: '健康老化全圖', hash: 'longevity/ATLAS' },
    ],
  },
];

/** 「我們怎麼寫內容」: plain statements a reader can check against any page. */
export const HOME_EDITORIAL_PRINCIPLES: string[] = [
  '以國際臨床指引、系統性回顧與台灣官方衛教為主要來源，每堂課列出出處。',
  '每堂課標出適用限制，以及什麼情況該停下自我照顧、去看醫師。',
  '整理 2024–2026 年的新研究與指引，並註明發表單位與年份。',
  '免費、無廣告，不需註冊；學習紀錄只存在你自己的裝置上。',
];

export interface HomeMythCard {
  id: string;
  tag: string;
  statement: string;
  isTrue: boolean;
  verdict: string;
  explain: string;
  linkLabel: string;
  hash: string;
}

/** 8 everyday True/False myth-buster cards on the home page (kept lean so masteryAcademy stays lazy). */
export const HOME_MYTH_CARDS: HomeMythCard[] = [
  {
    id: 'HM-01',
    tag: '健康飲食',
    statement: '吃全蛋會讓壞膽固醇飆高，為了護血管應該把蛋黃全部丟掉。',
    isTrue: false,
    verdict: '這是過時迷思！',
    explain: '人體約 70–80% 的膽固醇由肝臟自行調節；對多數健康人來說，適量吃全蛋對血中 LDL 影響有限，真正更該少吃的是飽和脂肪與反式脂肪。',
    linkLabel: '讀小課：我的餐盤怎麼配',
    hash: 'learn/eat/L-EAT-01',
  },
  {
    id: 'HM-02',
    tag: '營養補給品',
    statement: '健康成人按建議量每天吃 3–5 克一水肌酸，會直接造成腎衰竭。',
    isTrue: false,
    verdict: '這是常見誤解！',
    explain: '數十年人體試驗顯示健康成人每日 3–5 克一水肌酸安全性極高；抽血肌酸酐（Creatinine）略升多半只是代謝副產物假象，可改驗胱抑素 C（Cystatin C）確認（原有腎臟病者仍須先問醫師）。',
    linkLabel: '看肌酸完整實證與劑量',
    hash: 'supplements/PERFORMANCE_ENERGY',
  },
  {
    id: 'HM-03',
    tag: '餐後控糖',
    statement: '吃完午晚餐後起身輕鬆散步 10–15 分鐘，能讓同一份餐點的血糖高峰更平緩。',
    isTrue: true,
    verdict: '完全正確！',
    explain: '活動中的骨骼肌會直接啟動 GLUT4 葡萄糖通道，不靠胰島素就把血液中的糖送進肌肉當燃料，比飯後坐著滑手機護血管得多。',
    linkLabel: '讀小課：醣、糖與膳食纖維',
    hash: 'learn/eat/L-EAT-03',
  },
  {
    id: 'HM-04',
    tag: '運動步行',
    statement: '每天如果沒走到 10,000 步，對心血管健康和長壽就幾乎沒有幫助。',
    isTrue: false,
    verdict: '這是迷思！',
    explain: '2025 年《Lancet Public Health》大型統合分析發現：每天約 7,000 步就與全因死亡率顯著下降相關；原本少動的人，光是每天多走 1,000–2,000 步就有很明顯的回報。',
    linkLabel: '讀小課：每週 150 分鐘基本盤',
    hash: 'learn/move/L-MOVE-01',
  },
  {
    id: 'HM-05',
    tag: '睡眠科學',
    statement: '睡前小酌一杯紅酒或威士忌，既能加快入睡又能讓人睡得更深沉。',
    isTrue: false,
    verdict: '這是迷思！',
    explain: '酒精雖會讓人很快昏沉，但 3–4 小時後進入代謝反彈期，反而切碎後半夜的深睡與快速動眼期（REM），並放鬆咽喉肌肉加重打呼。',
    linkLabel: '讀小課：咖啡因與酒精怎麼偷走睡眠',
    hash: 'learn/rest/L-REST-03',
  },
  {
    id: 'HM-06',
    tag: '蛋白質分配',
    statement: '把一天需要的蛋白質平均分到早、午、晚三餐，比全部集中在晚餐吃更能幫助維持肌肉。',
    isTrue: true,
    verdict: '完全正確！',
    explain: '每餐約 20–30 克（約一掌心豆魚蛋肉）就能跨越白胺酸觸發肌肉合成的門檻；三餐平均分配特別能幫助中高齡與減重族群守住肌力。',
    linkLabel: '讀小課：蛋白質怎麼吃才夠',
    hash: 'learn/eat/L-EAT-02',
  },
  {
    id: 'HM-07',
    tag: '膳食纖維',
    statement: '補充洋車前子殼粉幫助降低壞膽固醇（LDL）時，一定要搭配至少 250 毫升足量溫水喝下。',
    isTrue: true,
    verdict: '完全正確！',
    explain: '洋車前子遇水會迅速膨脹成凝膠、把腸道膽汁酸帶出體外；水量不足不只容易腹脹便祕，更可能有食道阻塞風險，且須與處方藥間隔 2 小時。',
    linkLabel: '看膳食纖維與益生元實證',
    hash: 'supplements/FIBER_PREBIOTICS',
  },
  {
    id: 'HM-08',
    tag: '健檢判讀',
    statement: '只要抽血的肝指數 AST / ALT（GOT / GPT）在正常範圍內，就絕對不會有脂肪肝或肝纖維化。',
    isTrue: false,
    verdict: '這是常見誤區！',
    explain: '肝指數只反映抽血當下肝細胞有沒有正在發炎壞死；許多中度脂肪肝或已形成的肝纖維化肝指數仍正常，須配合腹部超音波、FIB-4 與 B/C 肝篩檢判讀。',
    linkLabel: '看懂脂肪肝與肝功能檢查',
    hash: 'gastro/MASLD_FATTY',
  },
];
