import { DEEP_SUPPLEMENTS } from './supplementsDeepData';
import { WL_HEALTH_TOPICS } from './wlHealthTopics';
import { HEALTH_CLAIM_CHECKS } from './healthClaimChecks';
import { HEALTH_TAKEAWAYS } from './healthTakeaways';
import { NUTRITION_WIKI_CATEGORIES, wikiEntryLink, type NutritionWikiCategory, type NutritionWikiEntry } from './nutritionWikiTypes';
import type { SupplementCategory } from '../types';

const ods = (label: string, slug: string) => ({
  label: 'NIH ODS｜' + label,
  href: 'https://ods.od.nih.gov/factsheets/' + slug + '-HealthProfessional/',
});
const hpaPlate = { label: '國民健康署｜每日飲食指南與我的餐盤', href: 'https://www.hpa.gov.tw/3821/ebc' };
const hpaDri = { label: '國民健康署｜國人膳食營養素參考攝取量', href: 'https://www.hpa.gov.tw/Pages/Detail.aspx?kv=tva02&nodeid=4248&pid=12285' };

const guides: NutritionWikiEntry[] = [
  {
    id: 'health-food-label', title: '怎麼查台灣健康食品小綠人', term: 'TFDA health food permit', category: 'labels',
    summary: '「健康食品」是台灣的法定名稱。看小綠人、許可證字號，以及同一產品的核可功效與警語。',
    status: '台灣官方查驗', keywords: '台灣 食藥署 TFDA 小綠人 許可證 字號 健字號 保健食品 一般食品',
    sections: [
      { heading: '食物、補充品與健康食品', items: [
        '「保健品」與「營養補充品」是日常用語，可能指一般食品或依法取得許可的健康食品。膠囊、粉包等劑型本身無法判定法律身分。藥品另依藥品法規管理。',
        '在食藥署的健康食品查驗登記資料中用產品名稱或許可證字號查找，核對製造或輸入業者、產品、效期、核可保健功效、建議量與警語。字號可見於個案審查的「健食字」或規格標準審查的「健食規字」。相同成分的其他品牌有各自的產品身分。',
        '健康食品的保健功效應在核可範圍內。看到「治療疾病、取代處方藥、速效解酒」時可再查核產品身分、標示與宣稱。',
      ] },
    ],
    sources: [
      { label: '食藥署｜健康食品概說、查驗與標章', href: 'https://www.fda.gov.tw/TC/siteContent.aspx?sid=1776' },
      { label: '食藥署｜健康食品許可證查詢', href: 'https://consumer.fda.gov.tw/Food/InfoHealthFood.aspx' },
      { label: '全國法規資料庫｜健康食品管理法', href: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0040012' },
    ],
    related: [wikiEntryLink('supplement-safety', '看成分與用藥安全')],
  },
  {
    id: 'supplement-safety', title: '選補充品前怎麼讀標籤', term: 'Dose · ingredients · interactions', category: 'labels',
    summary: '先釐清飲食缺口，再比成分型態、每份含量及警語。把所有產品加總，檢查重複成分與用藥。',
    status: '營養標示與用藥指南', keywords: '交互作用 藥物 保健品 上限 UL 重複劑量 安全 標籤 藥袋',
    sections: [
      { heading: '看每份，再看每天', items: ['標示上的每份可能是多顆或多匙。將一天從各產品攝取的同成分加總，並留意天然食物和強化食品。礦物質看元素量，魚油看 EPA＋DHA 貢獻，益生菌看屬、種、菌株和保存條件。', '參考攝取量會依年齡與生理狀態不同，上限用來避免不必要的高攝取。建議攝取量、耐受上限、臨床使用量各有不同用途。'] },
      { heading: '檢查用藥', items: ['若正在規律用藥、懷孕哺乳、有腎肝疾病或要手術，可帶著產品外盒及藥袋向醫師或藥師核對。此站的檢查器可查常見情境。'] },
    ],
    sources: [hpaDri, { label: 'NIH ODS｜選擇補充品與注意安全', href: 'https://ods.od.nih.gov/factsheets/WYNTK-Consumer/' }],
    related: [{ label: 'Salud 處方藥與補給品交互作用檢查器', href: '#supplements/ALL' }, wikiEntryLink('health-food-label', '台灣健康食品許可')],
  },
  {
    id: 'b-vitamins', title: '維生素 B 群', term: 'B-complex vitamins', category: 'nutrients',
    summary: 'B 群包含八種維生素。B12、葉酸與其他 B 群各有不同功能，也有不同的補充理由與安全界線。',
    status: '營養素參考資料', keywords: 'B1 B2 B3 B5 B6 B7 B9 B12 維他命 B群 硫胺素 菸鹼酸 生物素 核黃素 泛酸 葉酸',
    sections: [
      { heading: '從食物與需求著手', items: ['B 群包括硫胺素（B1）、核黃素（B2）、菸鹼素（B3）、泛酸（B5）、B6、生物素（B7）、葉酸（B9）及 B12。多樣化的全穀、豆類、蔬菜、蛋奶與魚肉能提供不同 B 群。全素飲食要有可靠的 B12 強化食品或補充來源。'] },
      { heading: '注意高劑量與重複補充', items: ['長期攝取高劑量 B6 補充品可能造成周邊神經傷害。生物素也可能干擾特定抽血檢驗。喝咖啡後疲倦本身缺乏作為維生素缺乏的診斷價值。'] },
    ],
    sources: [hpaDri, ods('維生素 B6', 'VitaminB6'), ods('生物素', 'Biotin')],
    related: [wikiEntryLink('b12-folate', 'B12 與葉酸'), wikiEntryLink('coffee', '咖啡與睡眠')],
  },
  {
    id: 'fat-soluble-vitamins', title: '脂溶性維生素 A、D、E、K', term: 'Fat-soluble vitamins', category: 'nutrients',
    summary: 'A、D、E、K 各有不同生理功能。使用單方或複方時，先核對總攝取量及特殊用藥。',
    status: '營養素參考資料', keywords: '維生素A 維生素D 維生素E 維生素K K1 K2 β胡蘿蔔素 視黃醇 抗凝血',
    sections: [
      { heading: '作用與食物來源', items: ['維生素 A 參與視覺與免疫，D 協助鈣恆定，E 參與抗氧化防護，K 參與凝血及骨代謝。橙黃色和深綠色蔬菜、蛋、富脂魚、堅果種子及各類強化食品能提供不同種類。'] },
      { heading: '補充界線', items: ['補充高劑量預成型維生素 A 有毒性風險，備孕或懷孕時尤其要核對總攝取與型態。使用 warfarin 者調整維生素 K 攝取或補充品前宜先向醫療團隊確認。'] },
    ],
    sources: [ods('維生素 A', 'VitaminA'), ods('維生素 D', 'VitaminD'), ods('維生素 E', 'VitaminE'), ods('維生素 K', 'VitaminK')],
    related: [wikiEntryLink('d3', '維生素 D3 與 K2'), wikiEntryLink('supplement-safety', '標籤與用藥安全')],
  },
  {
    id: 'iodine-selenium', title: '碘與硒', term: 'Iodine & selenium', category: 'nutrients',
    summary: '碘是合成甲狀腺荷爾蒙的原料，硒參與甲狀腺荷爾蒙代謝等功能。補充過量同樣有風險。',
    status: '營養素參考資料', keywords: '微量元素 碘鹽 海帶 海藻 甲狀腺 硒 巴西堅果',
    sections: [
      { heading: '食物來源與補充界線', items: ['碘可來自加碘鹽、海產、蛋及乳品，海藻的含量差異很大。硒由魚、肉、蛋、堅果和穀物提供，含量會隨品種及產地而異。', '若有甲狀腺疾病、正在用藥或懷孕，評估補充前可先問專業人員。也可核對綜合維生素是否已含同成分。'] },
    ],
    sources: [hpaDri, ods('碘', 'Iodine'), ods('硒', 'Selenium')],
    related: [wikiEntryLink('multivitamin', '綜合維他命'), wikiEntryLink('supplement-safety', '看成分與用藥安全')],
  },
  {
    id: 'whole-grains', title: '全穀、豆類與堅果', term: 'Whole grains · legumes · nuts', category: 'foods',
    summary: '全穀、豆類與堅果能補充纖維、蛋白質或不飽和脂肪。可從把部分精製主食換成全穀開始。',
    status: '台灣每日飲食指南', keywords: '糙米 燕麥 豆腐 毛豆 鷹嘴豆 花生 種子 植酸 原型食物',
    sections: [
      { heading: '常見搭配', items: ['糙米、燕麥與其他全穀提供纖維與 B 群。黃豆、毛豆、豆腐和多種豆類可加入主餐作為蛋白質來源，堅果與種子可選無調味品項。', '若想增加纖維，可逐步增加豆類或全穀份量，搭配適量水分。需要限鉀或限磷者，可和營養師確認適合的份量。'] },
    ],
    sources: [hpaPlate],
    related: [wikiEntryLink('phytate', '植酸與礦物質吸收'), wikiEntryLink('plant-protein', '植物蛋白'), wikiEntryLink('beta-glucan', '燕麥 β-葡聚醣')],
  },
  {
    id: 'fermented-dairy', title: '無糖優格、優酪乳與發酵食品', term: 'Yogurt & fermented foods', category: 'foods',
    summary: '優格可提供蛋白質和鈣。挑選時看成分、添加糖和保存條件，並注意每份含量。',
    status: '食品與標示資料', keywords: '優格 優酪乳 酸奶 益生菌 發酵乳 乳糖 乳品 泡菜 味噌 納豆',
    sections: [
      { heading: '發酵食品與益生菌', items: ['營養成分隨原料和製程而變。優格、優酪乳可補充乳品，泡菜、味噌則留意鹽分。菌株與使用條件可以追溯時，才適合與特定益生菌試驗比對。乳蛋白過敏與乳糖不耐也需要各自評估。'] },
    ],
    sources: [hpaPlate, ods('益生菌', 'Probiotics')],
    related: [wikiEntryLink('probiotics', '菌株特異性益生菌'), wikiEntryLink('kombucha', '康普茶')],
  },
  {
    id: 'food-omega3', title: '富脂魚、亞麻籽與 Omega-3', term: 'Food sources of omega-3', category: 'foods',
    summary: '鯖魚、鮭魚等魚類提供 EPA、DHA，亞麻籽和核桃主要提供 ALA。不同來源各有營養價值。',
    status: '營養素參考資料', keywords: '必需脂肪酸 多元不飽和脂肪 藻油 ALA EPA DHA Omega-6 魚油',
    sections: [
      { heading: '辨認型態與食物來源', items: ['ALA 是必需脂肪酸，人體能將一部分轉為 EPA、DHA，但轉換有限。藻油也可提供 DHA，部分配方含 EPA，可依標示比較。', '用魚或其他不飽和脂肪來源搭配餐食，可同時取得不同營養素。若治療高三酸甘油酯，應由醫療團隊評估相應的處方與追蹤。'] },
    ],
    sources: [hpaPlate, ods('Omega-3 脂肪酸', 'Omega3FattyAcids')],
    related: [wikiEntryLink('omega3', '魚油補充品')],
  },
  {
    id: 'protein-foods', title: '從豆魚蛋肉與乳品吃蛋白質', term: 'Protein-rich whole foods', category: 'foods',
    summary: '豆魚蛋肉和乳品可提供蛋白質。用餐時先估算全日飲食，再看蛋白粉是否有實際用途。',
    status: '台灣每日飲食指南', keywords: '原型食物 早餐 增肌 乳清 奶類 豆漿 胺基酸 蛋白質 攝取量',
    sections: [
      { heading: '食物和補充品怎麼選', items: ['可在多餐搭配魚、蛋、瘦肉、豆腐、無糖豆漿或乳品，依個人偏好及過敏狀況調整。乳清或其他粉包適合在時間、食量或取得食物受限時填補缺口。', '蛋白質需求會隨活動與生理狀態而變。慢性腎臟病的需求依分期、是否透析與營養狀態而定，可請營養師或腎臟科協助。'] },
    ],
    sources: [hpaPlate, hpaDri, ods('運動與運動表現補充品', 'ExerciseAndAthleticPerformance')],
    related: [wikiEntryLink('whey', '乳清蛋白'), wikiEntryLink('plant-protein', '植物蛋白粉'), wikiEntryLink('glutamine', '左旋麩醯胺酸')],
  },
];

const supplementCategories: Record<SupplementCategory, NutritionWikiCategory> = {
  AMINO_PROTEIN: 'nutrients',
  VITAMINS_MINERALS: 'nutrients',
  PERFORMANCE_ENERGY: 'performance',
  FIBER_PREBIOTICS: 'gut',
  CARDIOVASCULAR: 'wellness',
  ANTIOXIDANT_LIVER: 'wellness',
  COGNITIVE_SLEEP: 'wellness',
  METABOLIC: 'wellness',
  BONE_JOINT: 'wellness',
};

const supplementLabels: Partial<Record<string, { title: string; keywords?: string; related?: NutritionWikiEntry['related'] }>> = {
  'SUP-WHEY': { title: '乳清蛋白', related: [wikiEntryLink('protein-foods', '從豆魚蛋肉與乳品吃蛋白質')] },
  'SUP-D3': { title: '維生素 D3（含 K2 配方）', keywords: '維他命D 維生素D 維生素D3' },
  'SUP-B12-FOLATE': { title: '維生素 B12 與葉酸', keywords: '維他命B12 甲鈷胺 B9 5-MTHF' },
  'SUP-CAFFEINE': { title: '咖啡因（運動補給）', related: [wikiEntryLink('coffee', '咖啡、咖啡因與睡眠')] },
  'SUP-GLUTAMINE': { title: '左旋麩醯胺酸', keywords: '麩醯胺酸 麩醯氨酸 麩胺醯胺 谷氨酰胺 左旋麩醯胺 L-glutamine Gln Q 味精 麩胺酸', related: [wikiEntryLink('alcohol', '酒精代謝、臉紅與宿醉')] },
  'SUP-OMEGA3': { title: '魚油與 Omega-3 補充品', related: [wikiEntryLink('food-omega3', '富脂魚、亞麻籽與 Omega-3')] },
  'SUP-BETA-GLUCAN': { title: '燕麥 β-葡聚醣' },
  'SUP-MULTIVITAMIN': { title: '綜合維他命與礦物質' },
  'SUP-HANGOVER-CURE': { title: '快速解酒產品與迷思', related: [wikiEntryLink('alcohol', '酒精代謝、臉紅與宿醉')] },
  'SUP-DETOX-PLUMS': { title: '排毒梅、減重酵素與非法瀉劑' },
};

const supplementEntries: NutritionWikiEntry[] = DEEP_SUPPLEMENTS.map((item) => {
  const labels = supplementLabels[item.id];
  const category = item.id === 'SUP-OMEGA3' ? 'nutrients'
    : ['SUP-MELATONIN', 'SUP-HANGOVER-CURE', 'SUP-DETOX-PLUMS'].includes(item.id) ? 'labels'
    : supplementCategories[item.category];
  const sections = [
    { heading: '研究與適用情境', items: [item.scientific_reality_zh] },
    { heading: '食物來源或日常替代', items: item.food_first_zh ? [item.food_first_zh] : [] },
    { heading: '使用前的注意事項', items: [item.caution_and_risks_zh] },
  ].filter((section) => section.items.length > 0);

  return {
    id: item.id.replace(/^SUP-/, '').toLowerCase(),
    title: labels?.title ?? item.name_zh.split(/ [（(]/)[0],
    term: item.name_en,
    category,
    summary: item.effect_summary_zh ?? item.scientific_reality_zh,
    status: 'Salud 實證 ' + item.evidence_grade + ' 級',
    keywords: [item.name_zh, labels?.keywords].filter(Boolean).join(' '),
    slides: item.id === 'SUP-GLUTAMINE' ? [20, 33] : undefined,
    sections,
    sources: (item.citations ?? []).flatMap((cite) => cite.url ? [{ label: cite.study + '（' + cite.year + '）', href: cite.url }] : []),
    related: [...(labels?.related ?? []), { label: 'Salud 劑型、用量與交互作用總表', href: '#supplements/' + item.category }],
  };
});

export const NUTRITION_WIKI_ENTRIES: NutritionWikiEntry[] = [...guides, ...WL_HEALTH_TOPICS, ...supplementEntries, ...HEALTH_TAKEAWAYS, ...HEALTH_CLAIM_CHECKS];

export const NUTRITION_WIKI_FEATURED = [
  'health-food-label', 'supplement-safety', 'protein-foods', 'creatine', 'b-vitamins', 'psyllium',
  'coffee', 'phytate', 'glutamine', 'kudzu', 'milk-thistle', 'kombucha', 'claim-check-guide', 'sarcopenia-screen',
];

const normalize = (value: string) => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const searchText = new Map(NUTRITION_WIKI_ENTRIES.map((entry) => [entry.id, normalize([
  entry.title, entry.term, entry.summary, entry.keywords, NUTRITION_WIKI_CATEGORIES[entry.category].label,
].join(' '))]));

export function filterNutritionWiki(query: string, category: NutritionWikiCategory | 'all') {
  const terms = query.normalize('NFKC').trim().split(/\s+/).map(normalize).filter(Boolean);
  return NUTRITION_WIKI_ENTRIES.filter((entry) =>
    (category === 'all' || category === entry.category) &&
    terms.every((term) => searchText.get(entry.id)?.includes(term))
  );
}
