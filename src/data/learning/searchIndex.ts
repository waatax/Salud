import { HUMAN_SYSTEMS } from '../humanSystemsData';
import { SYSTEM_DEEP_DIVES } from '../systems';
import { CHAPTERS, getChapterPages } from '../chapters';
import { PILLAR_NAV, EXERCISE_SUB_NAV, DIET_SUB_NAV } from '../../config/navigation';
import { LEARNING_TRACKS } from './tracks';
import { MEDICAL_DISCIPLINES, PRACTICE_SCENARIOS } from './masteryAcademy';
import { EVIDENCE_UPDATES } from './evidenceUpdates';
import { LAB_METRICS, TAIWAN_SCREENINGS } from './checkup';
import { GLOSSARY } from './glossary';
import { ALL_QUICK_TIPS } from './quickTips';
import { STARTER_WEEKS } from './starterPlan';
import { NUMB_CAUSES, SPINE_MEDS, PT_MODALITIES, SPINE_EXERCISES, POSTURE_GUIDE, SPUR_CONDITIONS } from '../spineData';
import { SPINE_COURSE_CHAPTERS } from '../spineCareData';
import { GASTRO_CHAPTERS } from '../gastroData';
import { ONCOLOGY_COURSE_CHAPTERS } from '../oncologyData';
import { HEPB_CHAPTERS, HBV_MARKERS, HBV_DRUGS } from '../hepbData';
import { LTC_CHAPTERS, OTHER_SCALES, FACILITY_TYPES, SKILL_CARDS, OTHER_SUBSIDIES } from '../ltcData';
import { STRENGTH_CHAPTERS } from '../strengthCoachData';
import { MINDBODY_CHAPTERS, BREATH_METHODS, MINDFUL_PRACTICES, LIU_ZI_JUE } from '../mindbodyData';
import { CLINIC_SEARCH_DOCS } from '../clinical/searchLite.generated';
import { DRUG_NUTRIENT_INTERACTIONS } from '../supplementsDeepData';
import { NUTRITION_WIKI_ENTRIES } from '../nutritionWiki';
import { NUTRITION_WIKI_CATEGORIES, nutritionWikiHash } from '../nutritionWikiTypes';
import { SKILLS } from '../skills';
import { expandLay, splitWho } from './layTerms';

export type SearchGroup =
  | '實用技巧'
  | '實作技能'
  | '課程'
  | '主題'
  | '營養補給品'
  | '肝膽腸胃科'
  | '癌症防治專區'
  | '脊椎與神經'
  | 'B 型肝炎'
  | '失能與長照'
  | '睡眠呼吸正念'
  | '人體系統'
  | '疾病'
  | '臨床科別'
  | '檢驗與篩檢'
  | '最新實證'
  | '名詞'
  | '飲食章節'
  | '運動專項'
  | '肌力訓練'
  | '工具';

export interface SearchDoc {
  id: string;
  group: SearchGroup;
  title: string;
  subtitle?: string;
  /** In-app hash, or `modal:<id>` for tools that open a dialog. */
  target: string;
  /** Extra text that should match but is not displayed. */
  keywords: string;
}

export const GROUP_ORDER: SearchGroup[] = [
  '實作技能',
  '課程',
  '實用技巧',
  '營養補給品',
  '檢驗與篩檢',
  '臨床科別',
  '疾病',
  '主題',
  '肝膽腸胃科',
  '癌症防治專區',
  '脊椎與神經',
  'B 型肝炎',
  '失能與長照',
  '睡眠呼吸正念',
  '人體系統',
  '最新實證',
  '名詞',
  '飲食章節',
  '運動專項',
  '工具',
];

/**
 * Build the in-memory search corpus. Every entry points to an existing route so the
 * test suite can assert that no result is a dead link.
 */
const CARE_KEYWORDS: Record<string, string> = {
  ACUTE: '閃到腰 落枕 急性腰痛 急性頸痛 熱敷 冰敷 睡姿 枕頭 72小時 發作',
  CHRONIC: '慢性疼痛 慢性腰痛 中樞敏感化 節律活動 pacing 認知行為治療 CBT 復工 重返工作 失眠',
  CAREGIVER: '照顧者 家屬 照護 臥床 翻身 移位 輪椅 壓瘡 褥瘡 壓力性損傷 防跌 跌倒 輔具 助行器 長照 1966 喘息服務',
  SPECIAL: '脊椎側彎 側彎 Cobb 背架 僵直性脊椎炎 HLA-B27 發炎性背痛 孕婦腰痛 產後腰痛 骨盆帶疼痛 書包 青少年',
  PERIPHERAL_NERVE: '腕隧道症候群 腕隧道 正中神經 肘隧道 尺神經 腓總神經 垂足 股外側皮神經 糖尿病神經病變 肌電圖 神經傳導 NCV EMG 手麻 腳麻',
  KNEE_HIP_OA: '退化性膝關節炎 膝蓋痛 膝關節 髖關節 股骨頭缺血性壞死 十字韌帶 ACL 半月板 玻尿酸 PRP 人工膝關節 TKA 人工髖關節 THA O型腿',
  SHOULDER_UPPER: '五十肩 沾黏性肩關節囊炎 旋轉肌袖 旋轉肌撕裂 肩夾擠 鈣化性肌腱炎 網球肘 高爾夫球肘 媽媽手 板機指 肩膀痛 手舉不高',
  ANKLE_FOOT_NEURO: '足底筋膜炎 足跟痛 腳底痛 阿基里斯腱 腳踝扭傷 慢性踝關節不穩 扁平足 拇趾外翻 步態 頸椎脊髓病變 痙攣步態 間歇性跛行',
};

const GASTRO_KEYWORDS: Record<string, string> = {
  OVERVIEW: '消化系統 腸胃 肝膽腸胃科 腦腸軸 迷走神經 腸道菌 微生物 消化不良 脹氣',
  GERD_ULCER: '胃食道逆流 火燒心 溢赤酸 胃酸 巴瑞特氏食道 胃潰瘍 十二指腸潰瘍 PPI P-CAB 氫離子幫浦抑制劑 止痛藥傷胃 NSAIDs',
  HP_GASTRIC: '幽門螺旋桿菌 幽門桿菌 碳13吹氣 除菌 四合一 萎縮性胃炎 腸化生 Correa 胃癌預防',
  IBS_FODMAP: '腸躁症 大腸激躁症 IBS 腹瀉 便秘 低FODMAP FODMAP 腹痛 脹氣 Rome IV',
  IBD_CARE: '發炎性腸道疾病 克隆氏症 潰瘍性結腸炎 IBD 血便 黏液便 生物製劑 鈣衛蛋白 Calprotectin',
  CRC_POLYPS: '大腸息肉 腺瘤 大腸癌 糞便潛血 FIT 大腸鏡 無痛大腸鏡 清腸 低渣飲食 痔瘡 血便',
  MASLD_FATTY: '脂肪肝 代謝性脂肪肝 MASLD NAFLD NASH MASH 肝纖維化 FIB-4 減重 果糖 肝指數 GPT ALT',
  HEPATITIS_BC: 'B型肝炎 C型肝炎 病毒性肝炎 C肝根治 DAA 全口服抗病毒 恩替卡韋 替諾福韋 猛爆性肝炎',
  CIRRHOSIS_PORTAL: '肝硬化 門脈高壓 食道靜脈曲張 腹水 肝性腦病變 肝昏迷 黃疸 白蛋白 Child-Pugh MELD',
  GALLBLADDER_BILE: '膽結石 膽囊炎 膽囊息肉 膽管炎 膽管結石 Charcot 夏科氏三聯徵 ERCP 腹腔鏡膽囊切除 右上腹痛',
  PANCREAS_CARE: '急性胰臟炎 慢性胰臟炎 胰臟 胰管 IPMN 胰臟囊腫 脂肪便 澱粉酶 解脂酶 上腹痛',
  ENDOSCOPY_TRIAGE: '胃鏡 大腸鏡 腹部超音波 內視鏡 清腸準備 布里斯托大便分類法 黑便 吐血 腹痛分流',
};

const ONCOLOGY_KEYWORDS: Record<string, string> = {
  OVERVIEW: '癌症 惡性腫瘤 致癌基因 抑癌基因 TNM分期 原位癌 轉移 活檢 切片 癌症警訊',
  SCREENING_TW: '癌症篩檢 公費癌篩 六癌篩檢 五癌篩檢 LDCT 糞便潛血 乳房攝影 子宮頸抹片 口腔黏膜 腫瘤標記 CEA CA19-9 AFP PSA CA125',
  LUNG_CANCER: '肺癌 肺腺癌 毛玻璃結節 GGO LDCT 低劑量電腦斷層 EGFR ALK ROS1 標靶治療 泰格莎 Osimertinib',
  COLORECTAL_CANCER: '大腸直腸癌 大腸癌 直腸癌 血便 里急後重 KRAS NRAS BRAF MSI-H 人工肛門 腸造口 保肛手術',
  BREAST_CANCER: '乳癌 乳房攝影 BI-RADS 乳房鈣化 三陰性乳癌 HER2 荷爾蒙受體 CDK4/6 ADC 優赫得 Enhertu 基因檢測 BRCA',
  LIVER_BILIARY_PANCREAS: '肝癌 膽管癌 胰臟癌 癌王 BCLC 電燒 RFA 栓塞 TACE 免疫加標靶 黃疸 無痛性黃疸 新發糖尿病 CA19-9',
  GASTRIC_ESOPHAGEAL_HEADNECK: '胃癌 食道癌 口腔癌 頭頸癌 鼻咽癌 NPC EBV 檳榔 喝酒臉紅 ALDH2 內視鏡黏膜下剝離術 ESD',
  GYN_URO_CANCERS: '子宮頸癌 子宮內膜癌 卵巢癌 攝護腺癌 前列腺癌 膀胱癌 腎細胞癌 HPV疫苗 九價 停經後出血 無痛性血尿 PSA 達文西手術 PARP抑制劑',
  THYROID_HEME_CANCERS: '甲狀腺癌 放射碘 淋巴瘤 淋巴癌 何杰金氏 多發性骨髓瘤 CRAB 白血病 血癌 CAR-T 標靶 盜汗 淋巴腫大',
  PRECISION_THERAPY: '精準醫療 基因檢測 NGS 次世代定序 標靶治療 免疫治療 PD-1 PD-L1 抗體藥物複合體 ADC 質子治療 重離子 放療 化療 達文西',
  NUTRITION_SIDE_EFFECTS: '癌症飲食 化療飲食 高蛋白 惡病質 餓死癌細胞 白血球低下 嗜中性球低下發燒 口腔潰瘍 止吐 掉髮 手足症候群',
  SURVIVORSHIP_PALLIATIVE: '癌症追蹤 防復發 癌因性疲憊 運動腫瘤學 疼痛控制 嗎啡 止痛貼片 安寧緩和醫療 預立醫療決定 ACP 癌症資源中心',
};

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const t of LEARNING_TRACKS) {
    docs.push({ id: `track:${t.id}`, group: '課程', title: t.title_zh, subtitle: `學習路徑 · ${t.lessons.length} 課`, target: `learn/${t.id}`, keywords: `${t.subtitle_zh} ${t.audience_zh} ${t.title_en}` });
    for (const l of t.lessons) {
      docs.push({
        id: `lesson:${l.id}`,
        group: '課程',
        title: l.title_zh,
        subtitle: `${t.title_zh} · ${l.big_idea_zh}`,
        target: `learn/${t.id}/${l.id}`,
        keywords: `${l.key_points_zh.join(' ')} ${l.do_today_zh.join(' ')} ${l.myth_zh?.myth ?? ''}`,
      });
    }
  }

  // 健康實作手冊 (v11.2)
  docs.push({ id: 'topic:skills', group: '實作技能', title: '健康實作手冊：急救、自我檢查與居家監測', subtitle: `${SKILLS.length} 項技能，附身體構造圖、步驟與計時工具`, target: 'skills', keywords: '實作 手冊 急救 自我檢查 居家照護 構造圖 first aid' });
  for (const s of SKILLS) {
    docs.push({ id: `skill:${s.id}`, group: '實作技能', title: s.title, subtitle: s.answer, target: `skills/${s.id}`, keywords: s.keywords });
  }

  // 互動實作練習院、知識閃卡與 8 大醫學學科博覽館 (v6.8)
  docs.push(
    {
      id: 'academy:practice-lab',
      group: '工具',
      title: '12 大生活情境實戰練習室',
      subtitle: '把 65 堂課知識變成餐桌、健檢、父母照護與急診分流的真實決策力',
      target: 'learn/practice',
      keywords: '情境實戰 實作練習 健康小白 醫學知識者 闖關 練習 案例 選擇題 決策',
    },
    {
      id: 'academy:flashcards',
      group: '工具',
      title: '65 課主動回憶知識閃卡與迷思快問快答',
      subtitle: '翻卡自測 319 個核心知識點 + 16 題生活迷思是非快閃挑戰',
      target: 'learn/flashcards',
      keywords: '知識閃卡 閃卡 記憶卡 複習 快問快答 迷思 測驗 費曼學習法 主動回憶',
    },
    {
      id: 'academy:disciplines',
      group: '課程',
      title: '8 大醫學學科奇妙博覽館',
      subtitle: '從小白愛上生理學、生物化學、運動力學、睡眠神經科學與實證醫學',
      target: 'learn/academy',
      keywords: '醫學學科 生理學 生物化學 運動生理 生物力學 睡眠神經科學 檢驗醫學 實證醫學 流行病學 預防醫學 小白 入門',
    }
  );

  for (const d of MEDICAL_DISCIPLINES) {
    docs.push({
      id: `discipline:${d.id}`,
      group: '課程',
      title: `${d.name_zh}（${d.name_en}）`,
      subtitle: `醫學學科博覽館 · ${d.subtitle_zh}`,
      target: 'learn/academy',
      keywords: `${d.wonder_story_zh} ${d.daily_superpower_zh} ${d.core_concepts_zh.join(' ')} 醫學學科 喜歡學科 小白入門`,
    });
  }

  for (const sc of PRACTICE_SCENARIOS) {
    docs.push({
      id: `scenario:${sc.id}`,
      group: '實用技巧',
      title: `情境實戰：${sc.title_zh}`,
      subtitle: `${sc.category_zh} · ${sc.practice_action_zh}`,
      target: 'learn/practice',
      keywords: `${sc.situation_zh} ${sc.mechanism_pearl_zh} 情境練習 實作練習`,
    });
  }

  for (const p of PILLAR_NAV) {
    docs.push({ id: `pillar:${p.id}`, group: '主題', title: p.label_zh, subtitle: p.blurb_zh, target: p.hash, keywords: `${p.label_en} ${p.blurb_en}` });
  }
  for (const d of DIET_SUB_NAV) {
    docs.push({ id: `diet:${d.hash}`, group: '主題', title: d.label_zh, subtitle: '健康飲食與營養', target: d.hash, keywords: `${d.label_en} 健康飲食 特別營養品 補給品` });
  }

  for (const entry of NUTRITION_WIKI_ENTRIES) {
    docs.push({
      id: 'nutrition:' + entry.id,
      group: '營養補給品',
      title: entry.title,
      subtitle: entry.summary,
      target: nutritionWikiHash(entry.id),
      keywords: [entry.term, entry.keywords, NUTRITION_WIKI_CATEGORIES[entry.category].label].filter(Boolean).join(' '),
    });
  }
  docs.push({
    id: 'nutrition:source',
    group: '營養補給品',
    title: 'WL Health 原稿頁次索引',
    subtitle: '查閱 36 頁簡報各主題與 Salud 整理條目',
    target: nutritionWikiHash('source'),
    keywords: 'WL Health 2023-01 投影片 簡報 來源 原稿',
  });
  docs.push({
    id: 'tool:drug-nutrient-interactions',
    group: '工具',
    title: '處方藥物 × 營養補給品交互作用檢查器',
    subtitle: `比對 ${DRUG_NUTRIENT_INTERACTIONS.length} 大常見慢性病用藥（Warfarin、Statin、甲狀腺素、Metformin、CKD、抗生素）`,
    target: 'supplements/ALL',
    keywords: DRUG_NUTRIENT_INTERACTIONS.map((d) => `${d.drug_class_zh} ${d.example_drugs} ${d.supplement_name_zh}`).join(' ') + ' 交互作用 禁忌 保健品 補給品',
  });

  // 肝膽腸胃科專區 (v5.2)
  for (const c of GASTRO_CHAPTERS) {
    docs.push({
      id: `gastro:${c.id}`,
      group: '肝膽腸胃科',
      title: c.title_zh,
      subtitle: `肝膽腸胃科 · ${c.label_zh}`,
      target: `gastro/${c.id}`,
      keywords: `${c.goal_zh} ${c.learn_zh.join(' ')} ${c.takeaways_zh.join(' ')} 肝膽腸胃 腸胃科 消化內科 ${GASTRO_KEYWORDS[c.id] ?? ''}`,
    });
  }

  // 臨床科別知識庫 (v6.1): 50 科、157 照護路徑、26 個症狀入口（snapshot, see clinical/searchDocs.ts）
  docs.push(...CLINIC_SEARCH_DOCS);

  // 所有主要癌症防治與精準醫療專區 (v5.2)
  for (const c of ONCOLOGY_COURSE_CHAPTERS) {
    docs.push({
      id: `oncology:${c.id}`,
      group: '癌症防治專區',
      title: c.title_zh,
      subtitle: `癌症防治 · ${c.label_zh}`,
      target: `oncology/${c.id}`,
      keywords: `${c.goal_zh} ${c.learn_zh.join(' ')} ${c.takeaways_zh.join(' ')} 腫瘤科 癌症 抗癌 防癌 ${ONCOLOGY_KEYWORDS[c.id] ?? ''}`,
    });
  }

  // 神經骨科與脊椎關節專區 (v5.2): 20 chapters including peripheral nerve, knee/hip, shoulder/upper, ankle/foot/gait.
  for (const c of SPINE_COURSE_CHAPTERS) {
    docs.push({
      id: `spine:${c.id}`,
      group: '脊椎與神經',
      title: c.title_zh,
      subtitle: `神經骨科與脊椎 · ${c.label_zh}`,
      target: `spine/${c.id}`,
      keywords: `${c.goal_zh} ${c.learn_zh.join(' ')} 神經骨科 骨科 脊椎 骨刺 骨骼疏鬆 骨質疏鬆 壓迫性骨折 微創手術 骨泥 椎體成形術 UBE PELD 復健 物理治療 脊柱健康 生理曲線 McGill 麥吉爾 腰痛 背痛 脖子痛 頸椎 腰椎 手麻 腳麻 關節痛 ${CARE_KEYWORDS[c.id] ?? ''}`,
    });
  }
  // Dedicated specialty keyword targets
  docs.push(
    {
      id: 'topic:osteoporosis',
      group: '疾病',
      title: '骨質疏鬆症與骨骼疏鬆健康管理',
      subtitle: 'DXA 骨密度 T值、FRAX 評估與抗骨折處方藥物（保骼麗、益穩挺、骨穩）',
      target: 'spine/OSTEOPOROSIS',
      keywords: '骨骼疏鬆 骨質疏鬆 骨質流失 DXA T值 FRAX 骨折 保骼麗 Denosumab 益穩挺 Romosozumab 骨穩 福善美 雙磷酸鹽 鈣質 維生素D',
    },
    {
      id: 'topic:osteo-nutrition',
      group: '主題',
      title: '骨鬆營養：鈣、維生素 D、蛋白質與保健品證據分級',
      subtitle: '每日鈣攝取計算器、鈣片劑型比較、骨鬆藥物與鈣片服用時間',
      target: 'spine/OSTEOPOROSIS',
      keywords: '骨鬆營養 骨質疏鬆 飲食 鈣 鈣片 鈣攝取 計算 碳酸鈣 檸檬酸鈣 螯合鈣 海藻鈣 維生素D 維生素K2 MK-7 膠原蛋白 鎂 鍶 蛋白質 板豆腐 豆干 小魚乾 牛奶 雙磷酸鹽 服藥時間',
    },
    {
      id: 'topic:osteo-risk',
      group: '工具',
      title: 'OSTA 骨鬆自我評估與骨折風險分層',
      subtitle: '用年齡與體重一分鐘自評；T 值、FRAX、低／中／高／極高風險與治療',
      target: 'spine/OSTEOPOROSIS',
      keywords: 'OSTA 骨鬆自評 骨質疏鬆風險 骨折風險 FRAX T值 Z值 骨密度 DXA 報告 極高風險 風險分層 篩檢 身高變矮',
    },
    {
      id: 'topic:osteo-sequence',
      group: '主題',
      title: '骨鬆用藥接力、藥物假期與副作用',
      subtitle: '先促生成再抗吸收、Denosumab 不可停、顎骨壞死與非典型股骨骨折的真實比例',
      target: 'spine/OSTEOPOROSIS',
      keywords: '骨鬆藥物 藥物假期 停藥 保骼麗 Denosumab 骨力強 Zoledronic 福善美 Alendronate 益穩挺 Romosozumab 骨穩 Teriparatide 顎骨壞死 ONJ 非典型股骨骨折 AFF 看牙 拔牙 骨折聯合照護 FLS 再骨折',
    },
    {
      id: 'topic:vcf-cement',
      group: '疾病',
      title: '脊椎壓迫性骨折與微創骨泥手術',
      subtitle: 'Genant 楔形塌陷分級、MRI STIR 水腫判讀與氣球擴張椎體成形術 (PKP/PVP)',
      target: 'spine/FRACTURE',
      keywords: '壓迫性骨折 骨泥 骨泥手術 椎體成形術 氣球擴張 PKP PVP SpineJack 楔形塌陷 翻身痛 背架 TLSO 道格氏駝背',
    },
    {
      id: 'topic:miss-surgery',
      group: '主題',
      title: '微創脊椎手術與雙通道內視鏡 (UBE)',
      subtitle: '組織保留哲學、多裂肌保護、經皮內視鏡 (PELD) 與 MIS-TLIF 減壓融合',
      target: 'spine/SURGERY',
      keywords: '微創手術 微創脊椎手術 內視鏡 UBE 雙通道內視鏡 PELD MIS-TLIF 多裂肌 傷口小 出血少 脊椎開刀 減壓手術',
    },
    {
      id: 'topic:spine-rehab',
      group: '實用技巧',
      title: '全方位脊椎復健與麥吉爾三大動作 (McGill Big 3)',
      subtitle: '三階段復健進程、改良式捲腹、側棒式、鳥狗式與骨鬆患者終生禁忌動作',
      target: 'spine/REHAB',
      keywords: '復健 物理治療 核心訓練 McGill 麥吉爾 改良捲腹 側棒式 鳥狗式 滾木翻身 骨鬆禁忌 禁忌動作 髖鉸鏈 健走 WalkBack',
    },
    {
      id: 'topic:spine-health',
      group: '主題',
      title: '整體脊柱健康與生理曲線生物力學',
      subtitle: '頸前凸、胸後凸、腰前凸、薦骨彈簧避震與矢狀平衡 (Sagittal Balance)',
      target: 'spine/OVERVIEW',
      keywords: '脊柱健康 脊椎健康 生理曲線 彈簧避震 矢狀平衡 Sagittal Balance 頸前凸 胸後凸 腰前凸 平背 駝背 避震',
    },
    {
      id: 'topic:tirzepatide',
      group: '主題',
      title: '猛健樂（tirzepatide）完整指南：瘦瘦針怎麼用才有效',
      subtitle: '適應症、劑量怎麼爬、怎麼打、保住肌肉、副作用、三高用藥調整、停藥與長期維持',
      target: 'obesity/TIRZEPATIDE_PROTOCOL',
      keywords: '瘦瘦針 猛健樂 tirzepatide Mounjaro Zepbound 腸泌素 GIP GLP-1 減重針 打針減肥 善纖達 Saxenda 週纖達 Wegovy 劑量 升劑量 漏打 注射 嘔吐 噁心 便秘 打嗝 蛋白質 肌肉流失 復胖 停藥 減量 平台期 副作用 減重 肥胖 體重',
    },
    {
      id: 'topic:three-highs-synergy',
      group: '工具',
      title: '體重與三高完整指南：輸入健檢數字看下一步',
      subtitle: '為什麼三高常一起來、數字怎麼看、怎麼吃怎麼動怎麼治療，以及減重能改善多少',
      target: 'cardiometabolic/THREE_HIGHS',
      keywords: '三高 高血壓 高血糖 高血脂 體重 內臟脂肪 胰島素阻抗 糖尿病 ApoB 膽固醇 三酸甘油酯 722 血壓 血管硬化 CKM 心臟 腦中風',
    },
    {
      id: 'topic:cold-weather',
      group: '主題',
      title: '天氣冷與疾病：高血壓、心臟病、中風怎麼預防',
      subtitle: '冬天血壓為什麼升高、寒流時的警訊、起床洗澡運動怎麼做，以及 COPD、流感、雷諾氏現象等',
      target: 'cardiometabolic/COLD_WEATHER',
      keywords: '天氣冷 冬天 冬季 寒流 低溫 寒冷 冷氣團 保暖 溫差 室溫 18度 高血壓 心臟病 心血管 心肌梗塞 心衰竭 中風 主動脈剝離 心房顫動 猝死 泡澡 洗澡 熱休克 流感 COPD 氣喘 雷諾氏 手腳冰冷 失溫 一氧化碳 暖暖包 cold weather winter',
    },
    {
      id: 'topic:monster-strength-endurance',
      group: '運動專項',
      title: '最大肌力 × 肌耐力科學專題（怪獸訓練與何立安博士實證觀點）',
      subtitle: '為什麼先求最大肌力再求肌耐力？天花板決定地板模擬器、訓練金字塔、人體自然動作、三大能量系統與彈性訓練法',
      target: 'exercise/strength',
      keywords: '肌耐力 最大肌力 怪獸訓練 Monster Training 何立安 SBD怪獸講堂 訓練金字塔 人體自然動作 三大能量系統 磷化物 乳酸 有氧 彈性訓練法 True Max Daily Max Easy Max 抗老化 常訓替代長照 1RM 深蹲 硬舉 農夫走路 醫學知識 肌少症 骨骼肌內分泌 肌激素 橫紋肌溶解症 DOMS 局部肌耐力 LME TUT 張力時間 PHA 周邊心臟循環 EDT 漸進密度 徒手訓練 徒手深蹲 俯臥撐 引體向上 伏地挺身 週期化課表 白胺酸 肝醣超補 慢波睡眠 滾筒放鬆 SMR 生理嘆息',
    },
    {
      id: 'topic:strength-calisthenics',
      group: '肌力訓練',
      title: '徒手肌耐力訓練力學：六大自然動作之進階與退階階梯',
      subtitle: '免器材力學：以身體傾角、力臂、支點調整訓練強度，循序漸進解鎖伏地挺身與引體向上',
      target: 'exercise/strength',
      keywords: '徒手訓練 徒手肌力 自體體重 伏地挺身 俯臥撐 靠牆俯臥撐 跪姿俯臥撐 徒手深蹲 分腿蹲 手槍蹲 單腿深蹲 引體向上 澳式划船 棒式 懸垂舉腿 臀橋 槓桿力臂 傾角 STR-10',
    },
    {
      id: 'topic:strength-medical-recovery',
      group: '肌力訓練',
      title: '肌耐力臨床醫學效益、肌肉修復與營養代謝全指南',
      subtitle: '骨骼肌內分泌、微血管新生、粒線體生化、軟骨健康、DOMS vs 橫紋肌溶解、白胺酸門檻與慢波睡眠修復',
      target: 'exercise/strength',
      keywords: '肌耐力醫學 臨床醫學 肌少症 骨骼肌內分泌 肌激素 Myokines IL-6 粒線體 微血管新生 關節軟骨 滑液吸潤 橫紋肌溶解 茶色尿 DOMS 肌肉痠痛 急診紅旗 白胺酸閾值 mTOR 蛋白質 3:1超補 慢波睡眠 NREM3 SMR 滾筒 生理嘆息 STR-11',
    },
    {
      id: 'topic:strength-endurance-programs',
      group: '肌力訓練',
      title: '肌耐力三大實戰週期化課表：居家無器材、中階 PHA 壺鈴循環、銀髮防肌少護膝',
      subtitle: '科學配速與漸進超負荷：4 週零門檻自重循環、全身周邊心臟循環、年長者防跌抗老化課表',
      target: 'exercise/strength',
      keywords: '肌耐力課表 訓練課表 居家無器材 零門檻 4週課表 PHA 周邊心臟循環 EDT 壺鈴 啞鈴 銀髮族 長輩防肌少 椅子起立 登階 護膝 抗跌倒 週期化課表',
    }
  );
  for (const n of NUMB_CAUSES) {
    docs.push({ id: `numb:${n.id}`, group: '疾病', title: n.condition, subtitle: `手腳麻 · ${n.pattern}`, target: 'spine/NUMBNESS', keywords: `${n.clues} ${n.tests} ${n.dept} 麻 手麻 腳麻 麻木` });
  }
  for (const c of SPUR_CONDITIONS) {
    docs.push({ id: `spur:${c.name}`, group: '疾病', title: c.name, subtitle: `骨刺與退化 · ${c.where}`, target: 'spine/SPURS', keywords: `${c.what} ${c.symptoms} ${c.clue} 骨刺 退化` });
  }
  for (const m of SPINE_MEDS) {
    docs.push({ id: `med:${m.id}`, group: '脊椎與神經', title: m.klass, subtitle: `常見藥物 · ${m.examples}`, target: 'spine/MEDS', keywords: `${m.pain} ${m.evidence} ${m.side_effects} ${m.caution} 止痛藥 用藥 副作用` });
  }
  for (const t of PT_MODALITIES) {
    docs.push({ id: `pt:${t.id}`, group: '脊椎與神經', title: t.name, subtitle: `物理治療 · ${t.verdict}`, target: 'spine/REHAB', keywords: `${t.what} 復健 物理治療 電療 熱敷` });
  }
  for (const e of SPINE_EXERCISES) {
    docs.push({ id: `spex:${e.id}`, group: '實用技巧', title: e.name, subtitle: `護脊運動 · ${e.dose}`, target: 'spine/EXERCISE', keywords: `${e.for_zh} ${e.steps.join(' ')} 運動 伸展` });
  }
  for (const g of POSTURE_GUIDE) {
    for (const it of g.items) {
      docs.push({ id: `posture:${g.group}:${it.title}`, group: '實用技巧', title: it.title, subtitle: `姿勢・${g.group} · ${it.how.slice(0, 40)}`, target: 'spine/POSTURE', keywords: `${it.why} ${it.avoid ?? ''} 姿勢 睡姿 坐姿 站姿 枕頭 床墊` });
    }
  }

  // B 型肝炎專區 (v4.4)
  for (const c of HEPB_CHAPTERS) {
    docs.push({ id: `hepb:${c.id}`, group: 'B 型肝炎', title: c.title_zh, subtitle: `B 肝專區 · ${c.label_zh}`, target: `hepb/${c.id}`, keywords: `${c.goal_zh} ${c.learn_zh.join(' ')} B肝 B型肝炎 肝炎 帶原 肝癌 肝硬化 HBV` });
  }
  for (const m of HBV_MARKERS) {
    docs.push({ id: `hbvlab:${m.marker}`, group: '檢驗與篩檢', title: `${m.zh}（${m.marker}）`, subtitle: m.meaning, target: 'hepb/TESTS', keywords: `B肝 檢驗 報告 ${m.normal}` });
  }
  for (const d of HBV_DRUGS) {
    docs.push({ id: `hbvdrug:${d.name}`, group: 'B 型肝炎', title: d.name, subtitle: `B 肝用藥 · ${d.brand}`, target: 'hepb/TREATMENT', keywords: `${d.how} ${d.pros} ${d.watch} 抗病毒 藥物` });
  }

  // 肌力訓練專區 (v6.7) — section 1: TSCA 丙級肌力及體能教練證照
  const STRENGTH_KW: Partial<Record<string, string>> = {
    OVERVIEW: 'TSCA 丙級 教練證照 肌力教練 體能教練 證照考試 學科 術科 考照 備考',
    M1_SCIENCE: '能量系統 磷酸原 ATP-PC 糖解 有氧系統 運動休息比 W:R 槓桿 力矩 運動面 起止點 神經適應',
    M2_PROGRAM: '需求分析 課表設計 週期化 第一轉換期 線性週期 %1RM RPE 組數 次數 組間休息 籃球課表',
    M3_TECHNIQUE: 'RAMP 熱身 背蹲舉 前蹲舉 硬舉 相撲硬舉 RDL 臥推 推舉 划船 引體向上 爆發上膊 Power Clean 增強式 Plyometrics',
    M4_COACHING: '口令 Cueing 外部提示 錯誤修正 膝蓋內夾 屁股眨眼 圓背 聳肩 退階 進階 保護 Spotting 棄槓',
    M5_EXAM: '運動營養 蛋白質 肌酸 咖啡因 乳清蛋白 水分 術科流程 模擬考 考古題',
  };
  for (const c of STRENGTH_CHAPTERS) {
    docs.push({ id: `strength:${c.id}`, group: '肌力訓練', title: c.title_zh, subtitle: `肌力訓練 · ${c.label_zh}`, target: `strength/${c.id}`, keywords: `${c.learn_zh.join(' ')} 肌力訓練 TSCA 教練 ${STRENGTH_KW[c.id] ?? ''}` });
  }

  // 失能照護與長照專區 (v5.0): chapters, scales, facility types, care skills, subsidies.
  const LTC_KW: Partial<Record<string, string>> = {
    ASSESS: '巴氏量表 巴士量表 Barthel ADL 失能等級 CMS 長照等級 評估 10項評分 CDR 臨床失智評估 嚴重依賴 完全依賴',
    APPLY: '1966 申請長照 照專 照管中心 個管 出院準備 急性後期照護 PAC',
    BENEFITS: '四包錢 補助 喘息 交通接送 輔具 無障礙 自付額 扣除額 長照3.0 智慧輔具',
    FOREIGN: '外籍看護 外籍看戶 外勞 移工 看護工 申請 80歲免評 巴氏量表 仲介 就業安定費 薪資 印尼語 越南語 菲律賓語 三軌免評',
    FACILITY: '機構 護理之家 養護中心 安養 長照機構 住宿 補助 18萬 機構長照 護病比 評鑑 團體家屋 10大指標',
    COMMUNITY: '日照 日間照顧 家托 小規機 巷弄長照站 據點 外看日照',
    HOME: '居家服務 照服員 居家護理 居家醫療 復能 到宅沐浴 三管換管',
    SKILLS: '移位 翻身 壓傷 壓瘡 鼻胃管 尿管 吞嚥 失禁 防跌 三管照護 氣切 導尿管 抽痰 圓木翻身 Braden 敷料 水膠體 泡棉',
    DEMENTIA: '失智 失智症 阿茲海默 BPSD 走失 譫妄 CDR 愛心手鍊',
    CAREGIVER: '照顧者 喘息 家庭照顧者 照顧壓力 1925 家總 0800-507272 負荷量表',
    LEGAL: '監護宣告 輔助宣告 意定監護 信託 預立醫療 安寧 DNR 長照險 病人自主權利法',
    PREVENT: '衰弱 預防失能 ICOPE 肌少症 Fried 握力 走路慢',
  };
  for (const c of LTC_CHAPTERS) {
    docs.push({ id: `ltc:${c.id}`, group: '失能與長照', title: c.title_zh, subtitle: `長照專區 · ${c.label_zh}`, target: `ltc/${c.id}`, keywords: `${c.goal_zh} ${c.learn_zh.join(' ')} 長照 失能 照護 ${LTC_KW[c.id] ?? ''}` });
  }
  for (const s of OTHER_SCALES) {
    docs.push({ id: `ltcscale:${s.name}`, group: '檢驗與篩檢', title: s.name, subtitle: `${s.area} · ${s.cut}`, target: 'ltc/ASSESS', keywords: `${s.use} 量表 評估 失能 長照` });
  }
  for (const f of FACILITY_TYPES) {
    docs.push({ id: `ltcfac:${f.type}`, group: '失能與長照', title: f.type, subtitle: `住宿機構 · ${f.cost}`, target: 'ltc/FACILITY', keywords: `${f.for} ${f.law} 機構 安養 養護 護理之家` });
  }
  for (const k of SKILL_CARDS) {
    docs.push({ id: `ltcskill:${k.id}`, group: '實用技巧', title: k.title, subtitle: `居家照護 · ${k.steps[0].slice(0, 36)}`, target: 'ltc/SKILLS', keywords: `${k.steps.join(' ')} ${k.caution} 照護 照顧` });
  }
  for (const o of OTHER_SUBSIDIES) {
    docs.push({ id: `ltcsub:${o.name}`, group: '失能與長照', title: o.name, subtitle: `補助 · ${o.amount}`, target: 'ltc/BENEFITS', keywords: `${o.rule} 補助 津貼 長照` });
  }
  docs.push({ id: 'tool:barthel', group: '工具', title: '巴氏量表計分器', subtitle: '10 項 ADL 自評，附外看申請門檻', target: 'ltc/ASSESS', keywords: '巴氏量表 Barthel 失能 外籍看護 外勞 評估 分數' });
  docs.push({ id: 'tool:ltcbudget', group: '工具', title: '長照四包錢試算器', subtitle: '依等級與身分算出額度與自付額', target: 'ltc/BENEFITS', keywords: '長照 補助 試算 四包錢 自付額 喘息 輔具 交通' });
  docs.push({ id: 'tool:foreign', group: '工具', title: '外籍看護資格判斷', subtitle: '80 歲免評、癌症、巴氏量表門檻', target: 'ltc/FOREIGN', keywords: '外籍看護 外勞 移工 申請 資格 免評 巴氏量表' });

  // 睡眠・呼吸・正念專區 (v4.7): chapters, breathing methods, mindfulness practices, 六字訣.
  for (const c of MINDBODY_CHAPTERS) {
    docs.push({
      id: `mindbody:${c.id}`,
      group: '睡眠呼吸正念',
      title: c.title_zh,
      subtitle: `身心修復專區 · ${c.label_zh}`,
      target: `mindbody/${c.id}`,
      keywords: `${c.goal_zh} ${c.learn_zh.join(' ')} 睡眠 失眠 睡不著 呼吸法 冥想 正念 放鬆 自律神經`,
    });
  }
  docs.push(
    {
      id: 'topic:kapalabhati',
      group: '睡眠呼吸正念',
      title: '卡帕拉巴提呼吸法（頭顱清明調息・火呼吸）',
      subtitle: '主動吐氣、被動吸氣的提神呼吸：步驟、四週漸進、禁忌快篩',
      target: 'mindbody/KAPALABHATI',
      keywords: '卡帕拉巴提 卡巴拉提 卡帕拉帕提 卡酪梨 Kapalabhati 聖光調息 頭顱清明 火呼吸 breath of fire 風箱式呼吸 瑜伽呼吸 調息 pranayama',
    },
    {
      id: 'topic:tuna',
      group: '睡眠呼吸正念',
      title: '吐納與健身氣功六字訣',
      subtitle: '細勻深長的腹式慢呼吸；噓呵呼呬吹嘻六種吐氣',
      target: 'mindbody/TUNA',
      keywords: '吐納 吐故納新 六字訣 氣功 健身氣功 腹式呼吸 丹田 導引 噓 呵 呼 呬 吹 嘻 太極 養生',
    },
    {
      id: 'topic:mindfulness',
      group: '睡眠呼吸正念',
      title: '正念冥想：呼吸覺察、身體掃描與 MBSR',
      subtitle: '注意力循環、臨床證據、正念計時器與副作用',
      target: 'mindbody/MINDFULNESS',
      keywords: '正念 冥想 靜坐 打坐 身體掃描 MBSR MBCT 正念減壓 慈心 呼吸空間 mindfulness meditation',
    },
    {
      id: 'topic:capd-diary',
      group: '工具',
      title: 'CAP-D 睡眠日記與睡眠效率計算',
      subtitle: '記錄 7 晚，自動建議下週上床時間（CBT-I 睡眠窗口）',
      target: 'mindbody/CAPD_PLAN',
      keywords: '睡眠日記 睡眠效率 睡眠限制 CBT-I 失眠認知行為治療 上床時間 PDCA CAPD',
    },
    {
      id: 'topic:sleep-planner',
      group: '工具',
      title: '24 小時睡眠作息規劃器',
      subtitle: '依起床時間排出晨光、咖啡因截止、晚餐、洗澡與睡前流程',
      target: 'mindbody/SLEEP_PLAN',
      keywords: '作息 幾點睡 咖啡因 咖啡 截止 晨光 曬太陽 洗澡 泡澡 睡前 藍光 手機',
    },
    {
      id: 'topic:night-wake',
      group: '實用技巧',
      title: '半夜醒來睡不著怎麼辦？',
      subtitle: '不看時間、延長吐氣、20 分鐘仍清醒就離床',
      target: 'mindbody/BEDTIME',
      keywords: '半夜醒來 早醒 睡不回去 凌晨 失眠 刺激控制 認知洗牌',
    },
    {
      id: 'atlas:strength-endurance',
      group: '運動專項',
      title: '肌耐力訓練知識點全圖（從小白到大師）',
      subtitle: '8 大領域 × 5 個能力等級 × 36 題常見問題完整覆蓋',
      target: 'exercise/strength',
      keywords: '肌耐力 知識點 地圖 小白 大師 伏地挺身 深蹲 棒式 握力 週期化 粒線體 能量系統 DOMS 痠痛 蛋白質 肌酸 超負荷 訓練量 橫紋肌溶解 體適能',
    },
    {
      id: 'atlas:sleep',
      group: '睡眠呼吸正念',
      title: '睡眠與休息知識點全圖（從小白到大師）',
      subtitle: '8 大領域 × 5 個能力等級 × 37 題常見問題完整覆蓋',
      target: 'sleep/ATLAS',
      keywords: '睡眠 休息 知識點 地圖 小白 大師 失眠 CBT-I 睡眠呼吸中止 OSA 咖啡因 褪黑激素 藍光 生理時鐘 類淋巴 深睡 做夢 REM 鬼壓床 不寧腿 安眠藥 補眠 智慧手錶',
    },
    {
      id: 'atlas:longevity',
      group: '主題',
      title: '抗老化知識點全圖（從小白到大師）',
      subtitle: '8 大領域 × 5 個能力等級 × 38 題常見問題完整覆蓋',
      target: 'longevity/ATLAS',
      keywords: '抗老化 抗老 長壽 知識點 地圖 小白 大師 健康餘命 疾病壓縮 十二大老化標誌 端粒 殭屍細胞 SASP 粒線體自噬 168斷食 7000步 VO2max 毒物興奮 三溫暖 ApoB Lp(a) 二甲雙胍 雷帕黴素 NMN 膠原蛋白 A醇 防曬 助聽器 失智預防',
    }
  );
  for (const b of BREATH_METHODS) {
    docs.push({ id: `breath:${b.method}`, group: '睡眠呼吸正念', title: b.method, subtitle: `呼吸法 · ${b.pattern}`, target: 'mindbody/BREATH_SCIENCE', keywords: `${b.effect} ${b.best} 呼吸法` });
  }
  for (const m of MINDFUL_PRACTICES) {
    docs.push({ id: `mindful:${m.name}`, group: '睡眠呼吸正念', title: m.name, subtitle: `正念練習 · ${m.dose}`, target: 'mindbody/MINDFULNESS', keywords: `${m.how} ${m.for_} 正念 冥想` });
  }
  for (const z of LIU_ZI_JUE) {
    docs.push({ id: `lzj:${z.sound}`, group: '睡眠呼吸正念', title: `六字訣「${z.sound}」字（${z.pinyin}）`, subtitle: z.mouth, target: 'mindbody/TUNA', keywords: `六字訣 吐納 ${z.organ} ${z.modern}` });
  }

  for (const sys of HUMAN_SYSTEMS) {
    docs.push({ id: `system:${sys.id}`, group: '人體系統', title: sys.name_zh, subtitle: sys.tagline_zh, target: `systems/${sys.id}`, keywords: `${sys.name_en} ${sys.description_zh}` });
    const dd = SYSTEM_DEEP_DIVES[sys.id];
    if (!dd) continue;
    for (const kp of dd.how_it_works) {
      docs.push({ id: `how:${kp.id}`, group: '人體系統', title: kp.question_zh, subtitle: sys.name_zh, target: `systems/${sys.id}/how`, keywords: kp.answer_zh.slice(0, 160) });
    }
    for (const c of dd.conditions) {
      docs.push({
        id: `cond:${c.id}`,
        group: '疾病',
        title: c.name_zh,
        subtitle: `${sys.name_zh} · ${c.name_en}`,
        target: `systems/${sys.id}/conditions`,
        keywords: `${c.name_en} ${c.what_zh} ${c.symptoms_early_zh.join(' ')}`,
      });
    }
    for (const pr of dd.protocols) {
      docs.push({ id: `prot:${pr.id}`, group: '人體系統', title: pr.title_zh, subtitle: `${sys.name_zh} · 預防與改善`, target: `systems/${sys.id}/prevent`, keywords: pr.goal_zh });
    }
  }

  // All 11 nutrition curriculum chapters (W, O, A, E, P, C, S, N, M, D, F).
  for (const ch of CHAPTERS) {
    for (const p of getChapterPages(ch.id)) {
      docs.push({
        id: `page:${p.id}`,
        group: '飲食章節',
        title: p.title_zh,
        subtitle: `第 ${ch.id} 章 ${ch.title_zh} · ${p.hook.slice(0, 40)}`,
        target: `${ch.id}/${p.id}`,
        keywords: `${p.title_en} ${p.category_zh ?? ''} ${(p.tags ?? []).join(' ')} ${p.kps.map((k) => `${k.title} ${k.one_liner}`).join(' ')}`,
      });
    }
  }

  for (const e of EXERCISE_SUB_NAV) {
    docs.push({ id: `sport:${e.hash}`, group: '運動專項', title: e.label_zh, subtitle: '運動訓練', target: e.hash, keywords: e.label_en });
  }

  for (const u of EVIDENCE_UPDATES) {
    docs.push({ id: `upd:${u.id}`, group: '最新實證', title: u.title_zh, subtitle: `${u.org} · ${u.date}`, target: `updates/${u.id}`, keywords: `${u.what_changed_zh} ${u.what_it_means_zh}` });
  }

  for (const m of LAB_METRICS) {
    docs.push({ id: `lab:${m.id}`, group: '檢驗與篩檢', title: `${m.name_zh}（${m.abbr}）`, subtitle: m.what_zh, target: 'checkup/labs', keywords: `${m.abbr} ${m.category} ${m.bands.map((b) => b.label_zh).join(' ')}` });
  }
  for (const s of TAIWAN_SCREENINGS) {
    docs.push({ id: `scr:${s.id}`, group: '檢驗與篩檢', title: s.name_zh, subtitle: `${s.who_zh} · ${s.frequency_zh}`, target: 'checkup/screening', keywords: `${s.how_zh} 篩檢 公費` });
  }

  for (const g of GLOSSARY) {
    docs.push({ id: `term:${g.term}`, group: '名詞', title: `${g.term} ${g.zh}`, subtitle: g.plain_zh, target: g.related_hash ?? 'glossary', keywords: g.category });
  }

  for (const tip of ALL_QUICK_TIPS) {
    docs.push({ id: `tip:${tip.id}`, group: '實用技巧', title: tip.title_zh, subtitle: `${tip.section.title_zh} · ${tip.how_zh}`, target: tip.section.hash, keywords: tip.why_zh });
  }
  docs.push({
    id: 'start',
    group: '實用技巧',
    title: '4 週健康啟動計畫',
    subtitle: '從零開始建立運動、飲食與睡眠習慣',
    target: 'start',
    keywords: `開始運動 新手 入門 ${STARTER_WEEKS.map((w) => w.theme_zh + w.tasks.map((t) => t.text_zh).join(' ')).join(' ')}`,
  });

  docs.push(
    { id: 'tool:mastery', group: '課程', title: '健康學習工作坊', subtitle: '從生活案例練習，找出想加強的觀念', target: 'learn/mastery', keywords: '超速學習 ultralearning 刻意練習 費曼 融會貫通 學習地圖 範例 便當 健檢' },
    { id: 'tool:recall', group: '課程', title: '複習題組', subtitle: '回想學過的健康知識，安排下次複習', target: 'learn/mastery/recall', keywords: '間隔複習 間隔回憶 主動回憶 到期 待複習 題目' },
    { id: 'tool:emergency', group: '工具', title: '危險警訊：何時該立刻就醫', subtitle: '胸痛、中風、呼吸困難', target: 'modal:emergency', keywords: '急診 119 紅旗 中風 胸痛' },
    { id: 'tool:auditc', group: '工具', title: 'AUDIT-C 飲酒風險自評', subtitle: '三題快速篩檢', target: 'modal:auditC', keywords: '喝酒 酒精 篩檢' },
    { id: 'tool:722', group: '工具', title: '722 居家血壓評估', subtitle: '連續 7 天、早晚 2 次、每次 2 遍', target: 'cardiometabolic/BP_722', keywords: '血壓 高血壓 量血壓' },
    { id: 'tool:quick', group: '工具', title: '健檢報告快查', subtitle: '填入數字，看落在哪一區', target: 'checkup/quick', keywords: '血壓 血糖 BMI 腰圍 eGFR 代謝症候群' },
    { id: 'tool:hbv', group: '工具', title: 'B 肝報告解讀器', subtitle: '輸入 HBsAg、Anti-HBs、Anti-HBc 看懂結果', target: 'hepb/TESTS', keywords: 'B肝 表面抗原 表面抗體 核心抗體 疫苗 帶原' },
    { id: 'tool:numb', group: '工具', title: '我的麻在哪裡？手腳麻互動判斷', subtitle: '依麻的位置看可能原因與就醫急迫度', target: 'spine/NUMBNESS', keywords: '手麻 腳麻 麻木 腕隧道 坐骨神經 神經根' },
    { id: 'tool:redflag', group: '工具', title: '脊椎警訊：我需要多快就醫？', subtitle: '勾選症狀，看急診、盡快或門診', target: 'spine/TRIAGE', keywords: '腰痛 背痛 急診 馬尾 大小便 無力' },
    { id: 'tool:fib4', group: '工具', title: 'FIB-4 肝纖維化指數計算器', subtitle: '輸入年齡、AST、ALT 與血小板，評估肝硬化風險', target: 'gastro/MASLD_FATTY', keywords: 'FIB-4 肝纖維化 脂肪肝 肝硬化 AST ALT GOT GPT 血小板' },
    { id: 'tool:abdpain', group: '工具', title: '腹痛九宮格與消化道紅旗分流器', subtitle: '依腹痛部位與黑便/吐血/黃疸警訊判斷急診或門診', target: 'gastro/ENDOSCOPY_TRIAGE', keywords: '腹痛 肚子痛 胃痛 右上腹痛 盲腸炎 膽囊炎 胰臟炎 黑便' },
    { id: 'tool:bowelprep', group: '工具', title: '大腸鏡低渣飲食與清腸合格檢查器', subtitle: '檢查前 3 天飲食紅綠燈與糞便清澈度對照', target: 'gastro/ENDOSCOPY_TRIAGE', keywords: '大腸鏡 低渣飲食 清腸 瀉藥 息肉' },
    { id: 'tool:cancerscreen', group: '工具', title: '台灣公費六大癌症篩檢個人化資格試算器', subtitle: '依年齡、性別、吸菸與家族史列出免費癌篩項目', target: 'oncology/SCREENING_TW', keywords: '癌症篩檢 公費癌篩 六癌篩檢 LDCT 乳房攝影 糞便潛血 抹片' },
    { id: 'tool:cancerredflag', group: '工具', title: '癌症十大警訊與化療急症分流器', subtitle: '發燒 ≥38°C 嗜中性球低下、脊髓壓迫與十大症狀評估', target: 'oncology/OVERVIEW', keywords: '癌症警訊 化療發燒 嗜中性球低下 體重減輕 腫塊' }
  );

  return docs;
}

const norm = (s: string) => s.toLowerCase().normalize('NFKC');

/**
 * Token AND-match with a simple score: a hit in the title outweighs one in the
 * subtitle, which outweighs the hidden keywords; a title that starts with the query wins.
 */
export function searchDocs(docs: SearchDoc[], query: string, limit = 40): SearchDoc[] {
  // Each word may also match the terms it stands for (layTerms.ts): 血壓高 → 高血壓.
  const words = norm(query).split(/\s+/).filter(Boolean).flatMap(splitWho);
  if (!words.length) return [];
  const tokens = words.map(expandLay);
  const scored: { doc: SearchDoc; score: number }[] = [];
  for (const doc of docs) {
    const title = norm(doc.title);
    const sub = norm(doc.subtitle ?? '');
    const kw = norm(doc.keywords);
    let score = 0;
    let ok = true;
    for (const alts of tokens) {
      let best = 0;
      for (const t of alts) {
        const s = title.includes(t) ? (title.startsWith(t) ? 12 : 8) : sub.includes(t) ? 4 : kw.includes(t) ? 1 : 0;
        if (s > best) best = s;
      }
      if (!best) {
        ok = false;
        break;
      }
      score += best;
    }
    if (!ok) continue;
    score += (GROUP_ORDER.length - GROUP_ORDER.indexOf(doc.group)) / 100; // tie-break only: lessons & labs first
    scored.push({ doc, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.doc);
}
