/** Reader-facing topic directory. Routes are checked against the real curriculum. */
export const DISCOVERY_CATEGORIES = [
  { id: 'all', label: '全部主題' },
  { id: 'daily', label: '吃・補・動・睡・心' },
  { id: 'prevention', label: '預防與健檢' },
  { id: 'care', label: '疾病與照護' },
  { id: 'body', label: '認識身體' },
] as const;

export type DiscoveryCategory = typeof DISCOVERY_CATEGORIES[number]['id'];
export interface DiscoveryTopic {
  id: string;
  category: Exclude<DiscoveryCategory, 'all'>;
  title: string;
  description: string;
  hash: string;
  icon: 'food' | 'move' | 'moon' | 'brain' | 'report' | 'heart' | 'shield' | 'body' | 'scale' | 'spine' | 'pill' | 'droplets' | 'hourglass';
  tone: 'emerald' | 'sky' | 'amber' | 'rose' | 'violet' | 'teal';
}

export const DISCOVERY_TOPICS: DiscoveryTopic[] = [
  { id: 'diet', category: 'daily', title: '健康飲食與營養重點', description: '我的餐盤、六大營養素與地中海／DASH 飲食法，從每一餐開始。', hash: 'diet', icon: 'food', tone: 'emerald' },
  { id: 'supplements', category: 'daily', title: '特別營養品與科學補給品', description: '胺基酸/蛋白質、一水肌酸、維他命、纖維素與藥物交互實證。', hash: 'supplements', icon: 'pill', tone: 'teal' },
  { id: 'skills', category: 'prevention', title: '健康實作手冊：急救與自我檢查', description: 'CPR、噎到、燒燙傷，到看牙、看腳、測體能，照著圖做一次。', hash: 'skills', icon: 'shield', tone: 'rose' },
  { id: 'exercise', category: 'daily', title: '找到喜歡的運動', description: '從快走到肌力訓練，理解強度與恢復。', hash: 'exercise', icon: 'move', tone: 'sky' },
  { id: 'sleep', category: 'daily', title: '睡好，讓身體休息', description: '生理時鐘、咖啡因、失眠與打呼的線索。', hash: 'sleep', icon: 'moon', tone: 'violet' },
  { id: 'checkup', category: 'prevention', title: '看懂健檢上的紅字', description: '先懂數字的意思，再知道該問什麼。', hash: 'checkup', icon: 'report', tone: 'rose' },
  { id: 'cardio', category: 'prevention', title: '一起認識血壓、血糖、血脂', description: '量測、生活調整與醫療追蹤，一步步理解。', hash: 'cardiometabolic/THREE_HIGHS', icon: 'heart', tone: 'rose' },
  { id: 'cold', category: 'prevention', title: '天氣冷，保護心臟與血管', description: '寒流時的血壓、警訊與保暖，從起床到洗澡一步步做。', hash: 'cardiometabolic/COLD_WEATHER', icon: 'heart', tone: 'sky' },
  { id: 'weight', category: 'prevention', title: '體重以外的健康', description: '肌肉、體脂、飲食與減重治療的利弊。', hash: 'obesity', icon: 'scale', tone: 'amber' },
  { id: 'water', category: 'daily', title: '喝水與電解質', description: '理解口渴、補水與需要個別調整的情況。', hash: 'W', icon: 'droplets', tone: 'sky' },
  { id: 'oil', category: 'daily', title: '選油與烹調', description: '認識脂肪酸，用對照圖理解換油。', hash: 'O', icon: 'food', tone: 'amber' },
  { id: 'mental', category: 'daily', title: '照顧壓力與心情', description: '認識情緒、練習呼吸，也知道何時求助。', hash: 'mental', icon: 'brain', tone: 'teal' },
  { id: 'systems', category: 'body', title: '身體是怎麼運作的？', description: '用圖解認識八大人體系統與器官合作。', hash: 'systems', icon: 'body', tone: 'sky' },
  { id: 'clinic', category: 'care', title: '不舒服，該看哪一科？', description: '從症狀了解就醫方向，準備看診問題。', hash: 'clinic/by/symptom', icon: 'shield', tone: 'teal' },
  { id: 'spine', category: 'care', title: '脊椎、關節與手腳麻', description: '讀懂疼痛與神經訊號，學習安全照護。', hash: 'spine', icon: 'spine', tone: 'amber' },
  { id: 'gastro', category: 'care', title: '胃腸與肝膽的日常', description: '逆流、腸躁、脂肪肝與常見檢查。', hash: 'gastro', icon: 'body', tone: 'emerald' },
  { id: 'oncology', category: 'care', title: '癌症預防、篩檢與治療', description: '分清篩檢與診斷，認識照護與治療選擇。', hash: 'oncology', icon: 'shield', tone: 'rose' },
  { id: 'ltc', category: 'care', title: '陪家人走過照護', description: '失能、長照資源與照顧者的實用指南。', hash: 'ltc', icon: 'heart', tone: 'teal' },
  { id: 'hepb', category: 'care', title: 'B 型肝炎追蹤與照護', description: '篩檢、傳染迷思與治療追蹤重點。', hash: 'hepb', icon: 'shield', tone: 'emerald' },
  { id: 'alcohol', category: 'prevention', title: '酒精與健康風險', description: '酒精代謝、風險與減少飲酒的選擇。', hash: 'A', icon: 'shield', tone: 'rose' },
  { id: 'longevity', category: 'body', title: '健康老化的科學', description: '分清已知、未知與還在研究的可能性。', hash: 'longevity', icon: 'hourglass', tone: 'emerald' },
  { id: 'mindbody', category: 'daily', title: '正念、呼吸與身心練習', description: '在可行的小練習裡，找回生活節奏。', hash: 'mindbody', icon: 'brain', tone: 'violet' },
  { id: 'running', category: 'daily', title: '跑步與配速', description: '從走跑交替認識步頻、小腿肌力、跟腱照顧、膝痛與跑鞋選擇。', hash: 'exercise/running', icon: 'move', tone: 'sky' },
  { id: 'strength', category: 'daily', title: '肌力、最大肌力與肌耐力', description: '先求肌力再求耐力，從人體自然動作與彈性訓練打好抗老基礎。', hash: 'exercise/strength', icon: 'move', tone: 'violet' },
  { id: 'mobility', category: 'daily', title: '伸展與活動度', description: '認識熱身、活動範圍與身體的限制。', hash: 'exercise/mobility', icon: 'spine', tone: 'teal' },
  { id: 'living', category: 'daily', title: '把健康放進一天', description: '作息、微習慣與可以持續的生活選擇。', hash: 'ultrahealth', icon: 'heart', tone: 'emerald' },
];

export function filterDiscoveryTopics(category: DiscoveryCategory, expanded: boolean, query = '') {
  const q = query.trim().toLowerCase();
  const topics = DISCOVERY_TOPICS.filter((t) => {
    const matchCat = category === 'all' || t.category === category;
    const matchQuery = !q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
  return { total: topics.length, topics: expanded || q ? topics : topics.slice(0, 6) };
}
