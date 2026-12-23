/**
 * 天氣冷與疾病 — content for #cardiometabolic/COLD_WEATHER.
 *
 * Every number was checked against the cited abstract or official page in 2026-12.
 * Most cold-and-disease evidence is observational, so the wording says "相關" unless
 * a trial supports the claim. Numbers from different studies use different reference
 * temperatures and must not be ranked against each other.
 */

export interface ColdSource {
  label: string;
  url: string;
}

const pm = (label: string, id: string): ColdSource => ({ label, url: `https://pubmed.ncbi.nlm.nih.gov/${id}/` });

export const COLD_SOURCES = {
  mcc: pm('27 國 567 城市心血管死亡研究（Circulation 2023）', '36503273'),
  burden: pm('13 國溫度與死亡負擔（Lancet 2015，含台灣）', '26003380'),
  meta: pm('寒冷與心血管疾病統合分析，159 篇（2023）', '37051068'),
  twAmi: pm('台灣氣溫與急性心肌梗塞（JACC Asia 2023）', '37181401'),
  twHf: pm('台灣氣溫與新發心衰竭（Eur J Prev Cardiol 2024）', '39177222'),
  twBp: pm('台灣 40 萬筆健檢血壓的季節變化（2013）', '23490614'),
  twDtr: pm('台灣日夜溫差與心肺疾病（Environ Res 2024）', '39353528'),
  twClot: pm('台灣兩鄉鎮凝血因子與氣溫（1996）', '8902310'),
  twCopd: pm('台灣氣溫與 COPD 急性發作（PLoS One 2013）', '23554858'),
  twAsthma: pm('台灣單一醫院氣喘急診研究（Toxics 2023）', '36850970'),
  twCo: pm('台灣一氧化碳中毒死亡危險因子（2007）', '17687722'),
  swede: pm('瑞典 27 萬例心肌梗塞與天氣（JAMA Cardiol 2018）', '30422202'),
  mechanism: pm('寒冷、運動與心血管疾病回顧（2018）', '30377633'),
  bpSeason: pm('血壓季節變化統合分析，47 篇（J Hypertens 2020）', '32102047'),
  bpIndoor: pm('日本冬季室溫與居家血壓（Hypertension 2019）', '31446802'),
  bpHouse: pm('日本住宅隔熱改善試驗（J Hypertens 2020）', '32555002'),
  jsh: pm('日本高血壓學會季節性血壓管理共識（2026）', '42855532'),
  stroke: pm('氣溫與中風統合分析，20 篇（2023）', '37269140'),
  aadCn: pm('中國主動脈剝離登錄研究（Eur Heart J 2022）', '34849712'),
  aadJp: pm('日本全國主動脈剝離住院研究（2025）', '39167531'),
  aadTw: pm('高雄主動脈剝離研究（J Am Heart Assoc 2026）', '42757949'),
  af: pm('中國 251 城市心房顫動住院研究（JACC Adv 2025）', '40961739'),
  fluMi: pm('流感確診後的心肌梗塞風險（NEJM 2018）', '29365305'),
  iami: pm('心肌梗塞後接種流感疫苗試驗 IAMI（Circulation 2021）', '34459211'),
  fluMeta: pm('流感疫苗與心血管事件統合分析（JAMA Netw Open 2022）', '35486404'),
  bath: pm('日本 11 萬例入浴溺水死亡與氣溫（2025）', '40691071'),
  bathBp: pm('長者入浴時的血壓與皮膚溫度（2024）', '38447972'),
  bathHeat: pm('重新檢視「熱休克」與入浴意外（2026）', '41987374'),
  raynaud: pm('歐洲血管醫學會雷諾氏現象指引（2017）', '28895508'),
  raynaudCcb: pm('鈣離子阻斷劑治療雷諾氏現象（Cochrane 2017）', '29237099'),
  raynaudBb: pm('β 阻斷劑與雷諾氏症狀統合分析（2012）', '22261435'),
  oa: pm('天氣與退化性關節炎疼痛統合分析（2023）', '37078741'),
  a1c: pm('63 萬筆糖化血色素的季節變化（2026）', '42908711'),
  sad: pm('光照治療季節性情緒低落統合分析（2020）', '31574513'),
  plunge: pm('冷水浸泡健康效果統合分析（PLoS One 2025）', '39879231'),
  decongestant: pm('口服鼻塞藥與血壓（Cochrane 2025）', '40145549'),
  who: { label: 'WHO 住宅與健康指引（室溫 18°C）', url: 'https://www.ncbi.nlm.nih.gov/books/NBK535294/' },
  hpaJan: { label: '國健署低溫保健（2026/1/6）', url: 'https://www.mohw.gov.tw/cp-16-85023-1.html' },
  hpaFeb: { label: '國健署低溫護心三招（2026/2/6）', url: 'https://www.mohw.gov.tw/cp-2704-85368-1.html' },
  hpaDec: { label: '國健署保暖五要點（2024/12/17）', url: 'https://www.mohw.gov.tw/cp-16-80871-1.html' },
  cdcFlu: { label: '疾管署 115 年度公費流感及新冠疫苗', url: 'https://www.mohw.gov.tw/cp-16-88124-1.html' },
  caa: { label: '日本消費者廳冬季入浴安全', url: 'https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_067/index.html' },
  aha: { label: '美國心臟協會：寒冷與心血管疾病', url: 'https://www.heart.org/en/health-topics/consumer-healthcare/what-is-cardiovascular-disease/cold-weather-and-cardiovascular-disease' },
} satisfies Record<string, ColdSource>;

export type ColdSourceId = keyof typeof COLD_SOURCES;

// ── 為什麼 ────────────────────────────────────────────────────

export const COLD_CHAIN = [
  { title: '皮膚感覺到冷', body: '交感神經活化，心跳與血管張力跟著改變。' },
  { title: '表層血管收縮', body: '身體把血液留在核心，減少散熱；血液通過變窄的血管，阻力上升。' },
  { title: '血壓上升', body: '心臟每一下都要更用力，需要的氧氣變多。' },
  { title: '供氧可能不足', body: '冠狀動脈已有狹窄的人，心肌得到的血流可能反而減少，引發心絞痛。' },
] as const;

// ── 數字 ──────────────────────────────────────────────────────

/** Alahmad 2023: excess deaths per 1,000 deaths of that cause, hot vs cold days. One study, one scale. */
export const EXCESS_DEATHS = [
  { label: '所有心血管死亡', cold: 9.1, hot: 2.2 },
  { label: '心衰竭死亡', cold: 12.8, hot: 2.6 },
] as const;

export const TAIWAN_FACTS: { value: string; title: string; body: string; source: ColdSourceId }[] = [
  { value: '約 +1.1%', title: '心肌梗塞，每降 1°C', body: '低於 15°C 後，以 50 歲以上高血壓患者為主的族群，發生率隨最低溫下降而增加。', source: 'twAmi' },
  { value: '1.45–1.58 倍', title: '新發心衰竭，17°C 對 29°C', body: '比較冬季與夏季的中位氣溫。60 多歲有 2–3 種慢性病，或 70 歲以上有 1–2 種者最敏感。', source: 'twHf' },
  { value: '5.3／3.2', title: '血壓的冬夏差距（mmHg）', body: '40 多萬筆健檢資料中，冬夏月平均的最大差距；年長者與男性較明顯。', source: 'twBp' },
  { value: '11°C', title: '冬季日夜溫差警戒值', body: '研究提出的預警門檻。超過後，溫差越大，心肺急診、住院與死亡越多；三高患者風險更高。', source: 'twDtr' },
];

// ── 血壓 ──────────────────────────────────────────────────────

/** Kollias 2020: winter minus summer, systolic mmHg. Night-time runs the other way. */
export const BP_SEASON = [
  { label: '居家血壓', diff: 6.1 },
  { label: '診間血壓', diff: 5.6 },
  { label: '日間 24 小時血壓計', diff: 3.4 },
  { label: '夜間 24 小時血壓計', diff: -1.3 },
] as const;

export type ColdBpLevel = 'emergency' | 'urgent' | 'low' | 'high' | 'ok';

export interface ColdBpResult {
  level: ColdBpLevel;
  title: string;
  steps: string[];
}

/** Returns null until the reading is plausible. Symptoms always outrank the numbers. */
export function assessColdBp(input: { sys?: number; dia?: number; symptoms: boolean }): ColdBpResult | null {
  if (input.symptoms) {
    return {
      level: 'emergency',
      title: '現在就撥 119',
      steps: ['不要等血壓降下來，也不要自行開車。', '記下症狀開始的時間，停止活動並坐下或躺下。', '不要自行多吃降血壓藥。'],
    };
  }
  const { sys, dia } = input;
  if (sys === undefined || dia === undefined || sys < 60 || sys > 280 || dia < 30 || dia > 180 || dia >= sys) return null;
  if (sys >= 180 || dia >= 120) {
    return {
      level: 'urgent',
      title: '血壓過高，先重量一次',
      steps: ['到溫暖的房間靜坐 5 分鐘，再量一次。', '仍達 180 或 120 以上，今天就聯絡醫師或就醫。', '出現胸痛、喘、單側無力、說話不清、劇烈頭痛或視力改變，立刻撥 119。'],
    };
  }
  if (sys < 90) {
    return {
      level: 'low',
      title: '血壓偏低，先確認有沒有不舒服',
      steps: ['坐下重量一次，留意頭暈、冒冷汗或意識變差。', '有昏倒或意識改變請撥 119；反覆偏低請聯絡開藥的醫師。', '起身放慢，避免跌倒。'],
    };
  }
  if (sys >= 130 || dia >= 80) {
    return {
      level: 'high',
      title: '高於 130/80，先看一週平均',
      steps: ['在溫暖的房間，依 722 原則連量 7 天。', '平均仍達 130/80 以上，帶紀錄回診討論。', '先檢查有沒有漏藥、吃得太鹹、睡不好或感冒用藥；藥量由醫師調整。'],
    };
  }
  return {
    level: 'ok',
    title: '目前低於 130/80',
    steps: ['照原本的方式服藥，天氣暖也別自行停藥。', '寒流期間早晚各量一次，看趨勢比看單次重要。'],
  };
}

// ── 五種心血管疾病 ────────────────────────────────────────────

export type ColdConditionId = 'cad' | 'hf' | 'stroke' | 'aorta' | 'af';

export interface ColdCondition {
  id: ColdConditionId;
  tab: string;
  name: string;
  link: string;
  evidence: string;
  watch: string[];
  todo: string[];
  caveat: string;
  sources: ColdSourceId[];
  more: { label: string; hash: string };
}

export const COLD_CONDITIONS: ColdCondition[] = [
  {
    id: 'cad',
    tab: '心臟病',
    name: '冠心病與心肌梗塞',
    link: '寒冷讓心臟更費力，同時可能減少心肌血流。冷天突然用力，例如搬重物、趕車或衝刺，負擔會再疊加。',
    evidence: '台灣 32 萬名新發心肌梗塞患者的資料顯示，低於 15°C 後，中高齡高血壓族群的風險隨降溫上升。瑞典 27 萬例的分析方向一致：氣溫每高 7.4°C，發生率約低 2.8%。',
    watch: ['胸口悶、緊、壓迫，可能延伸到下巴、肩膀或手臂', '喘、冒冷汗、噁心、快昏倒', '年長者、女性與糖尿病患者可能只覺得很喘或異常疲倦'],
    todo: ['先在室內熱身 5–10 分鐘，出門後從慢走開始', '重物分次搬，冷天避免憋氣用力', '醫師開過舌下硝化甘油者隨身攜帶，並先問清楚用法', '心絞痛比平常更頻繁或休息時也痛，立刻就醫'],
    caveat: '個人單日的風險增加很小；影響大，是因為整個社會的人同時受冷。',
    sources: ['twAmi', 'swede', 'mechanism'],
    more: { label: '動脈硬化與鈣化分數', hash: 'cardiometabolic/ATHERO_CAC' },
  },
  {
    id: 'hf',
    tab: '心衰竭',
    name: '心衰竭',
    link: '血管收縮使心臟面對更大阻力，已經無力的心臟較難應付。冬天的呼吸道感染與年節重鹹飲食，也常讓病情惡化。',
    evidence: '27 國研究中，心衰竭是寒冷日超額死亡比例最高的心血管死因：每 1,000 例心衰竭死亡約有 12.8 例與寒冷日相關。台灣資料中，氣溫每低 1°C，新發心衰竭約多 3–4%。',
    watch: ['3 天內體重增加超過 2 公斤', '腳踝或小腿越來越腫', '躺平會喘、半夜喘醒，或走路比上週更喘'],
    todo: ['每天早上如廁後、早餐前量體重並記錄', '火鍋湯、滷汁、醃製年菜少量就好', '水分與利尿劑依醫囑，不因天冷自行增減', '每年接種流感疫苗，並詢問其他疫苗'],
    caveat: '這些研究無法把氣溫、感染與飲食的影響完全分開。',
    sources: ['mcc', 'twHf'],
    more: { label: '心衰竭與心房顫動照護路徑', hash: 'clinic/cardiology/hf_af' },
  },
  {
    id: 'stroke',
    tab: '中風',
    name: '缺血性與出血性中風',
    link: '血壓上升會增加血管破裂與阻塞的機會。台灣早年的社區研究也發現，日均溫 20°C 以下時，血液的凝血傾向較高。',
    evidence: '統合 20 篇研究，極端寒冷與中風發生增加 33%、中風死亡增加 18% 相關。炎熱也會增加風險，幅度約 9–10%。',
    watch: ['微笑時一邊嘴角下垂', '雙手平舉時一邊掉下來', '說話不清楚，或聽不懂別人說話', '突然看不清、走不穩，或從未有過的劇烈頭痛'],
    todo: ['任何一項出現就撥 119，記下最後正常的時間', '症狀消失也要就醫，可能是小中風', '抗血小板與抗凝血藥不要自行停', '高血壓先控制好，這是最能改變的危險因子'],
    caveat: '各研究對「極端寒冷」的定義不同，33% 不能直接換算成某一天的個人風險。',
    sources: ['stroke', 'twClot', 'hpaJan'],
    more: { label: '722 居家血壓', hash: 'cardiometabolic/BP_722' },
  },
  {
    id: 'aorta',
    tab: '主動脈剝離',
    name: '主動脈剝離',
    link: '血壓突然升高時，主動脈內層可能撕裂，血液灌入血管壁。少見，但每分鐘都很重要。',
    evidence: '中國 8,182 例的研究中，1°C 時的發生勝算約為 28°C 的 2.4 倍，與前一天相比驟降也有關。日本 96,812 例的研究同樣發現越冷越多，且溫暖地區更明顯。',
    watch: ['突然發生、撕裂般的胸痛或上背痛，一開始就最痛', '疼痛往背部、腹部移動', '兩手血壓差很多、昏倒，或一側手腳無力'],
    todo: ['立刻撥 119，不要自行吃阿斯匹靈', '已知主動脈瘤、馬凡氏症候群或家族史者，先和醫師訂好血壓目標', '寒流時避免憋氣搬重物與爆發性用力'],
    caveat: '高雄 798 例的研究沒有找到穩定的氣溫關聯。台灣南部的資料仍有限，控制血壓的建議不變。',
    sources: ['aadCn', 'aadJp', 'aadTw'],
    more: { label: '主動脈疾病照護路徑', hash: 'clinic/cv_surgery/aortic_aneurysm' },
  },
  {
    id: 'af',
    tab: '心房顫動',
    name: '心房顫動',
    link: '交感神經活化、血壓上升與感染，都可能讓心律較不穩定。心房顫動會增加血栓與中風風險。',
    evidence: '中國 251 城市、166 萬名患者的研究中，極端寒冷與心房顫動住院增加 32% 相關；高溫的影響不明顯。',
    watch: ['心跳忽快忽慢、完全不規則', '心悸合併胸痛、昏倒或很喘，請撥 119', '任何中風徵兆'],
    todo: ['量血壓時順便看脈搏；不規則時連量 3 次取平均', '按時服用抗凝血藥，漏服時照藥袋或藥師指示處理', '年節避免一次大量飲酒，酒精可能誘發發作'],
    caveat: '這項研究看的是住院，不等於寒冷直接造成心房顫動。',
    sources: ['af'],
    more: { label: '酒精與健康風險', hash: 'A' },
  },
];

// ── 冷天的一天 ────────────────────────────────────────────────

export type SceneId = 'bed' | 'door' | 'walk' | 'bath' | 'heater';

export const COLD_DAY: { scene: SceneId; when: string; title: string; steps: string[]; why: string; sources: ColdSourceId[] }[] = [
  {
    scene: 'bed',
    when: '起床',
    title: '慢、熱、起、穿、行',
    steps: ['在被窩裡動動手腳', '坐在床邊穿好外套與襪子', '站穩了再走；半夜上廁所也一樣'],
    why: '國健署給長者與三高族群的口訣，可減少突然受冷與起身頭暈。',
    sources: ['hpaFeb'],
  },
  {
    scene: 'door',
    when: '出門',
    title: '頭、頸、手、腳都蓋住',
    steps: ['穿多層，熱了可以脫', '戴帽子、圍巾與手套', '在門口停一下，讓身體適應溫差'],
    why: '多層衣物之間的空氣能隔熱；風與潮濕會加快散熱。',
    sources: ['hpaFeb', 'aha'],
  },
  {
    scene: 'walk',
    when: '運動',
    title: '改時間，先熱身',
    steps: ['避開清晨最冷的時段，或改在室內', '熱身 5–10 分鐘，強度慢慢加', '胸悶、頭暈或異常喘就停下'],
    why: '冠心病患者在冷空氣中運動，可能更早出現缺血與心絞痛。',
    sources: ['mechanism', 'hpaJan'],
  },
  {
    scene: 'bath',
    when: '洗澡',
    title: '先暖浴室，水別太燙',
    steps: ['先讓浴室與更衣處變暖', '泡澡 40°C 以下、10 分鐘以內', '喝酒後不泡；長者先告訴家人', '擦乾、穿好衣服再開門'],
    why: '泡太熱會讓體溫過高、意識模糊，在浴缸裡很危險。',
    sources: ['hpaDec', 'caa', 'hpaFeb'],
  },
  {
    scene: 'heater',
    when: '取暖與睡覺',
    title: '室溫 18°C 以上，保持通風',
    steps: ['在臥室放一支溫度計', '瓦斯熱水器與爐具旁要通風', '暖暖包、電毯不要直接貼皮膚'],
    why: '門窗緊閉使用瓦斯，可能造成一氧化碳中毒。糖尿病患者與長者容易低溫燙傷。',
    sources: ['who', 'hpaDec', 'hpaFeb'],
  },
];

// ── 其他疾病 ──────────────────────────────────────────────────

export type EvidenceStrength = '較強' | '中等' | '有限';

export interface OtherDisease {
  name: string;
  strength: EvidenceStrength;
  what: string;
  todo: string;
  sources: ColdSourceId[];
}

export const OTHER_DISEASES: OtherDisease[] = [
  {
    name: '流感與呼吸道感染',
    strength: '較強',
    what: '流感確診後 7 天內，心肌梗塞住院率約為平時的 6 倍。隨機試驗中，剛發生心肌梗塞的人接種疫苗後，一年內死亡、心肌梗塞或支架血栓由 7.2% 降到 5.3%。',
    todo: '每年秋天接種，現在補打仍有意義。115 年度公費對象含 65 歲以上與高風險慢性病患者，11 月起開放 50 歲以上成人。',
    sources: ['fluMi', 'iami', 'cdcFlu'],
  },
  {
    name: '慢性阻塞性肺病（COPD）',
    strength: '中等',
    what: '台灣健保資料中，28 天平均氣溫每低 5°C，急性發作的勝算約增加 11%。年長者與沒有使用吸入藥的人較敏感。',
    todo: '吸入藥按時用，出門以圍巾或口罩遮住口鼻。痰變多、變黃或更喘時，依行動計畫就醫。',
    sources: ['twCopd'],
  },
  {
    name: '氣喘',
    strength: '有限',
    what: '台灣一家醫院的資料中，寒冷隔天的氣喘急診約增加 21%；PM2.5 與臭氧也有關。',
    todo: '同時看氣溫與空氣品質。急救吸入劑隨身帶；用了仍喘、說不完一句話，請撥 119。',
    sources: ['twAsthma'],
  },
  {
    name: '糖尿病',
    strength: '中等',
    what: '63 萬筆檢驗顯示，糖化血色素在 3 月最高、9 月最低，平均相差約 0.24 個百分點。活動減少與年節飲食可能都有影響。',
    todo: '冬天照常量血糖、維持活動。每天檢查雙腳，不要用熱水袋直接暖腳。',
    sources: ['a1c', 'hpaFeb'],
  },
  {
    name: '雷諾氏現象',
    strength: '較強',
    what: '遇冷時手指發白、發紫，再轉紅，伴隨麻或痛。使用 β 阻斷劑的人約 15% 有類似症狀。',
    todo: '全身保暖比只戴手套有效，並且要戒菸。頻繁發作可用鈣離子阻斷劑。30 歲後才開始、只有單側或出現潰瘍，要看風濕免疫科。β 阻斷劑不可自行停。',
    sources: ['raynaud', 'raynaudCcb', 'raynaudBb'],
  },
  {
    name: '退化性關節炎',
    strength: '有限',
    what: '14 篇觀察研究中有 13 篇發現天氣與疼痛有關；氣溫越低、氣壓越高，疼痛傾向越明顯，但差異因人而異。',
    todo: '保暖、溫敷並維持活動。天冷會痛，不代表關節正在加速磨損。',
    sources: ['oa'],
  },
  {
    name: '失溫',
    strength: '較強',
    what: '核心體溫低於 35°C 即為失溫。長者對冷較不敏感，可能在室內慢慢發生。',
    todo: '說話含糊、走不穩、昏昏欲睡要立刻撥 119。移到溫暖處、換掉濕衣、蓋被；不要灌酒，也不要用力搓手腳。',
    sources: ['aha'],
  },
  {
    name: '一氧化碳中毒',
    strength: '中等',
    what: '台灣研究中，日最高溫低於 18.4°C 時，一氧化碳中毒死亡的勝算約為溫暖日的 2.2 倍。',
    todo: '全家同時頭痛、噁心、頭暈，先開窗、離開現場，再撥 119。熱水器應裝在室外通風處。',
    sources: ['twCo', 'hpaDec'],
  },
  {
    name: '冬季情緒低落',
    strength: '中等',
    what: '有些人的憂鬱會隨冬季日照減少而反覆出現。光照治療在試驗中有小到中度的改善。',
    todo: '白天多到戶外接觸日光。低落持續兩週以上請就醫；有輕生念頭可撥 1925。',
    sources: ['sad'],
  },
];

// ── 迷思 ──────────────────────────────────────────────────────

export const COLD_MYTHS: { myth: string; fact: string; sources: ColdSourceId[] }[] = [
  {
    myth: '台灣不夠冷，不用擔心。',
    fact: '溫暖地區的人未必更安全。日本的主動脈剝離與入浴死亡研究都發現，溫暖地區對降溫更敏感，住宅隔熱較差可能是原因之一。多國研究也顯示，與寒冷相關的死亡多半發生在「有點冷」的日子，因為這種日子多得多。',
    sources: ['aadJp', 'bath', 'burden'],
  },
  {
    myth: '喝點酒可以暖身。',
    fact: '酒精讓人覺得暖，也讓人低估身體正在承受的負擔。喝熱湯或溫開水比較安全。',
    sources: ['aha', 'hpaJan'],
  },
  {
    myth: '冬天血壓高是正常的，春天就會好。',
    fact: '季節上升很常見，但血管承受的壓力是真的。平均達 130/80 以上就該和醫師討論，不必等到春天。',
    sources: ['bpSeason', 'jsh'],
  },
  {
    myth: '泡冰水可以訓練血管，預防心臟病。',
    fact: '目前的試驗多為健康成人的小型研究，量測壓力、睡眠與發炎，沒有證明能減少心臟病。高血壓、心臟病或心律不整者不要自行嘗試。',
    sources: ['plunge', 'mechanism'],
  },
  {
    myth: '洗澡猝死都是溫差造成的「熱休克」。',
    fact: '日本學者近年指出，心肌梗塞或中風在致命入浴意外中占不到一半，泡太熱、太久造成的體溫過高可能更重要。所以除了暖浴室，還要控制水溫與時間。',
    sources: ['bathHeat', 'bathBp'],
  },
];

export const COLD_LIMITS = [
  '寒冷研究幾乎都是觀察性研究。氣溫會和流感、空氣污染、日照、飲食與活動量一起變動，統計調整後仍可能有殘餘影響。',
  '各研究的比較溫度不同，有的比極端寒冷、有的比每 1°C、有的比冬夏。這一頁的倍數不能互相排名。',
  '2023 年統合分析中，氣溫每降 1°C，心血管死亡平均增加 1.6%、發病增加 1.2%；寒流期間死亡增加約 32%。但「高血壓性疾病」這一類的結果並不顯著，血壓上升的證據主要來自直接量血壓的研究。',
  '日本住宅隔熱試驗中，早晨收縮壓平均降 3.1 mmHg，高血壓患者降 7.7 mmHg。試驗並非隨機分派，也沒有證明能減少心肌梗塞或中風。',
  '流感疫苗統合分析的好處集中在近期發生急性冠心症的人；沒有近期發作者，心血管事件沒有明顯差異。疫苗預防流感重症的理由仍然成立。',
];
