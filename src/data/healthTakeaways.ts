import { wikiEntryLink, type NutritionWikiEntry } from './nutritionWikiTypes';

/**
 * Health takeaways kept from the 2025–2026 group-chat review (see healthClaimChecks.ts):
 * the parts of those messages that hold up, rewritten as practical guidance.
 * Cut-offs and figures were checked against the cited abstracts in 2026-12.
 */

const pubmed = (label: string, id: string) => ({ label, href: 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/' });
const doi = (label: string, id: string) => ({ label, href: 'https://doi.org/' + id });
const hub = wikiEntryLink('claim-check-guide', '傳言查核總表');

export const HEALTH_TAKEAWAYS: NutritionWikiEntry[] = [
  {
    id: 'sarcopenia-screen', title: '肌少症怎麼自我篩檢', term: 'Sarcopenia screening · AWGS 2019', category: 'habits',
    summary: '亞洲肌少症工作小組 2019 共識提供社區可用的篩檢門檻：小腿圍、SARC-F 問卷、握力與步速。及早發現「可能肌少症」，就能及早開始運動與營養介入。',
    status: '亞洲共識與隨機試驗', keywords: '肌少症 肌肉流失 小腿圍 握力 步速 SARC-F 起立坐下 長者 老人 衰弱 AWGS 阻力訓練 蛋白質',
    sections: [
      { heading: '先篩檢', items: [
        '共識建議在社區或基層先做三擇一篩檢：小腿圍男性小於 34 cm、女性小於 33 cm；SARC-F 問卷 4 分以上；或 SARC-CalF 11 分以上。符合任一項，就值得進一步檢查。',
      ] },
      { heading: '再看肌力與體能', items: [
        '肌力偏低：握力男性小於 28 kg、女性小於 18 kg。體能偏低：6 公尺步行速度小於每秒 1.0 公尺、連續起立坐下 5 次需 12 秒以上，或簡易體能量表 9 分以下。',
        '只有肌力或體能其中一項偏低，就屬於「可能肌少症」，可以先開始生活型態介入；確診還需要以雙能量 X 光或生物電阻測量肌肉量。',
      ] },
      { heading: '可以怎麼做', items: [
        '共識指出，運動與營養補充是目前的治療主軸。PROT-AGE 建議健康長者每日至少攝取每公斤體重 1.0–1.2 g 蛋白質；老年女性試驗中，乳清蛋白刺激肌肉合成的效果優於膠原蛋白。',
        '有慢性腎臟病、心臟病或跌倒史時，先和醫師或物理治療師討論訓練強度與蛋白質份量。',
      ] },
    ],
    table: {
      caption: 'AWGS 2019 篩檢與評估門檻', columns: ['項目', '男性', '女性'],
      rows: [
        ['小腿圍（篩檢）', '< 34 cm', '< 33 cm'],
        ['SARC-F 問卷（篩檢）', '≥ 4 分', '≥ 4 分'],
        ['握力', '< 28 kg', '< 18 kg'],
        ['6 公尺步速', '< 1.0 m/s', '< 1.0 m/s'],
        ['5 次起立坐下', '≥ 12 秒', '≥ 12 秒'],
        ['肌肉量（雙能量 X 光）', '< 7.0 kg/m²', '< 5.4 kg/m²'],
        ['肌肉量（生物電阻）', '< 7.0 kg/m²', '< 5.7 kg/m²'],
      ],
    },
    sources: [
      pubmed('亞洲肌少症工作小組 2019 共識（JAMDA 2020）', '32033882'),
      doi('PROT-AGE｜長者蛋白質建議（JAMDA 2013）', '10.1016/j.jamda.2013.05.021'),
      pubmed('Oikawa 等人｜乳清與膠原蛋白對老年女性肌肉合成（AJCN 2020）', '31919527'),
    ],
    related: [
      wikiEntryLink('collagen-sarcopenia', '雞腳、魚皮與肌少症'), wikiEntryLink('protein-foods', '從豆魚蛋肉與乳品吃蛋白質'),
      { label: 'Salud 肌力訓練', href: '#exercise/strength' }, hub,
    ],
  },
  {
    id: 'microplastics', title: '塑膠微粒：目前知道多少', term: 'Microplastics & nanoplastics', category: 'foods',
    summary: '新技術測得瓶裝水每公升平均約 24 萬個塑膠顆粒，約九成是奈米塑膠。一項觀察研究發現，頸動脈斑塊含塑膠微粒者後續心血管事件較多，但仍無法確認因果。',
    status: '早期人體觀察研究', keywords: '塑膠微粒 微塑膠 奈米塑膠 瓶裝水 塑膠容器 微波 動脈斑塊 心血管 泡菜 環境荷爾蒙',
    sections: [
      { heading: '暴露有多普遍', items: [
        '2024 年的研究以受激拉曼散射顯微技術檢測瓶裝水，估計每公升約有 24 萬個塑膠顆粒，其中約九成是奈米塑膠，遠多於過去只計算微塑膠時的數字。',
      ] },
      { heading: '和健康的關係', items: [
        '義大利一項研究分析 257 位接受頸動脈內膜切除術患者的斑塊，58.4% 測得聚乙烯。追蹤約 34 個月，斑塊中測得塑膠微粒者發生心肌梗塞、中風或死亡的風險比為 4.53。',
        '這是觀察性研究，無法排除其他差異的影響，也無法證明塑膠造成心血管事件。泡菜菌株幫助排出奈米塑膠的研究目前只在小鼠完成。',
      ] },
      { heading: '可以怎麼做', items: [
        '在證據明朗之前，減少不必要的暴露是低成本的預防做法，例如以玻璃或不鏽鋼容器加熱食物，日常飲水不只仰賴瓶裝水。這些是預防性建議，目前尚無研究證明能改善健康結果。',
      ] },
    ],
    sources: [
      pubmed('Qian 等人｜瓶裝水奈米塑膠檢測（PNAS 2024）', '38190543'),
      pubmed('Marfella 等人｜動脈斑塊塑膠微粒與心血管事件（NEJM 2024）', '38446676'),
    ],
    related: [wikiEntryLink('kimchi-nanoplastics', '泡菜菌與塑膠微粒'), hub],
  },
  {
    id: 'ask-your-doctor', title: '看診前可以問的五個問題', term: 'Five questions · Choosing Wisely', category: 'labels',
    summary: '部分檢查、用藥與手術對病人幫助有限。「明智選擇」運動整理了五個問題，幫助病人和醫師一起判斷哪些醫療真正需要。',
    status: '醫療品質指引', keywords: '過度醫療 低價值醫療 明智選擇 Choosing Wisely 醫病共享決策 SDM 看診 問醫生 檢查 手術 用藥 第二意見',
    sections: [
      { heading: '五個問題', items: [
        '一、我真的需要這項檢查、治療或手術嗎？二、有哪些風險？三、有沒有更簡單、更安全的選擇？四、如果先不做，會發生什麼事？五、費用是多少？',
        '這些問題的目的不是拒絕醫療，而是讓決定建立在效益、風險與個人偏好上。急症或醫師判斷需要立即處置時，先處理病情。',
      ] },
      { heading: '為什麼值得問', items: [
        'JAMA 2019 年的估計顯示，美國醫療支出約四分之一屬於浪費，其中包括過度治療與低價值醫療。Ioannidis 也指出，許多臨床研究的設計無法回答病人真正在意的問題。',
        '生活型態有時就是第一線選項：美國糖尿病預防計畫中，生活型態介入使高風險者的糖尿病發生率降低 58%。',
      ] },
    ],
    sources: [
      { label: '澳洲醫療安全與品質委員會｜看診前的五個問題', href: 'https://www.safetyandquality.gov.au/resources/5-questions-ask-your-doctor-or-other-healthcare-provider-you-get-any-test-treatment-or-procedure' },
      doi('Shrank 等人｜美國醫療支出浪費估計（JAMA 2019）', '10.1001/jama.2019.13978'),
      doi('Ioannidis｜多數臨床研究為何對病人無用（PLoS Med 2016）', '10.1371/journal.pmed.1002049'),
      doi('糖尿病預防計畫研究小組｜生活型態與 metformin（NEJM 2002）', '10.1056/NEJMoa012512'),
    ],
    related: [wikiEntryLink('supplement-safety', '選補充品前怎麼讀標籤'), wikiEntryLink('flexner-nutrition', '醫生不懂營養？'), hub],
  },
];
