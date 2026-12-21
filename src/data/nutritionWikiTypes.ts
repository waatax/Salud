export const NUTRITION_WIKI_CATEGORIES = {
  nutrients: { label: '營養素與補充品', short: '蛋白質、維生素、礦物質' },
  performance: { label: '運動補給', short: '肌酸、電解質、運動表現' },
  gut: { label: '纖維與腸道', short: '膳食纖維、益生元、益生菌' },
  wellness: { label: '草本與保健品', short: '植物萃取、機能成分、證據與風險' },
  foods: { label: '食物與飲品', short: '全食物、咖啡、發酵飲品' },
  labels: { label: '標示與用藥安全', short: '健康食品許可、包裝與交互作用' },
  habits: { label: '飲食與生活', short: '減脂、斷食、跑步、飲酒與習慣' },
  claims: { label: '傳言查核', short: '群組訊息、網路說法與證據對照' },
} as const;

export type NutritionWikiCategory = keyof typeof NUTRITION_WIKI_CATEGORIES;

export interface WikiLink {
  label: string;
  href: string;
}

export interface NutritionWikiEntry {
  id: string;
  title: string;
  term: string;
  category: NutritionWikiCategory;
  summary: string;
  status: string;
  keywords?: string;
  sections: { heading: string; items: string[] }[];
  sources: WikiLink[];
  related?: WikiLink[];
  slides?: number[];
  /** textCells: render value cells as prose instead of monospaced figures. */
  table?: { caption: string; columns: string[]; rows: string[][]; textCells?: boolean };
}

export function nutritionWikiHash(id?: string): string {
  return id ? 'supplements/wiki/' + id : 'supplements/wiki';
}

export function wikiEntryLink(id: string, label: string): WikiLink {
  return { label, href: '#' + nutritionWikiHash(id) };
}
