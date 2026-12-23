import { EMERGENCY_SKILLS } from './emergency';
import { BODY_SKILLS } from './body';
import { HOME_SKILLS } from './home';
import type { Skill, SkillGroupId } from './types';

export * from './types';
export { SKILL_SOURCES } from './sources';
export type { SkillSourceId } from './sources';

export const SKILLS: Skill[] = [...EMERGENCY_SKILLS, ...BODY_SKILLS, ...HOME_SKILLS];

export const SKILL_GROUPS: { id: SkillGroupId; title: string; description: string }[] = [
  { id: 'emergency', title: '急救：前幾分鐘怎麼做', description: '救護車到達之前，你能做的事。先學 CPR 和噎到。' },
  { id: 'body', title: '照顧自己的身體', description: '從牙齒到腳底，每天或每月花幾分鐘檢查。' },
  { id: 'home', title: '居家用藥與監測', description: '藥怎麼吃、血糖怎麼測、發燒怎麼照顧。' },
  { id: 'fitness', title: '測測自己的體能', description: '一張椅子、10 分鐘，知道腿力與平衡在哪裡。' },
];

export const getSkill = (id?: string): Skill | undefined => SKILLS.find((s) => s.id === id);

/** Head-to-toe map on the handbook landing page; coordinates match BodyMap's viewBox. */
export const BODY_MAP: { skill: Skill['id']; label: string; x: number; y: number }[] = [
  { skill: 'seizure', label: '大腦', x: 150, y: 28 },
  { skill: 'eye', label: '眼睛', x: 139, y: 52 },
  { skill: 'ear', label: '耳朵', x: 176, y: 56 },
  { skill: 'teeth', label: '牙齒', x: 150, y: 74 },
  { skill: 'choking', label: '喉嚨', x: 150, y: 102 },
  { skill: 'inhaler', label: '肺', x: 124, y: 146 },
  { skill: 'cpr', label: '心臟', x: 164, y: 156 },
  { skill: 'medicine', label: '肝與胃', x: 142, y: 198 },
  { skill: 'pelvic', label: '骨盆底', x: 150, y: 268 },
  { skill: 'glucose', label: '指尖', x: 62, y: 296 },
  { skill: 'hands', label: '手', x: 238, y: 280 },
  { skill: 'skin', label: '皮膚', x: 214, y: 196 },
  { skill: 'fitness', label: '大腿', x: 126, y: 340 },
  { skill: 'foot', label: '腳', x: 176, y: 478 },
];

/** CDC STEADI 30-second chair stand: scores below these are "below average". */
export const CHAIR_STAND_NORMS: { from: number; to: number; male: number; female: number }[] = [
  { from: 60, to: 64, male: 14, female: 12 },
  { from: 65, to: 69, male: 12, female: 11 },
  { from: 70, to: 74, male: 12, female: 10 },
  { from: 75, to: 79, male: 11, female: 10 },
  { from: 80, to: 84, male: 10, female: 9 },
  { from: 85, to: 89, male: 8, female: 8 },
  { from: 90, to: 94, male: 7, female: 4 },
];

export type Tone = 'danger' | 'warn' | 'info' | 'tip';
export interface ToolResult { tone: Tone; title: string; body: string }

export function assessChairStand(age: number | undefined, sex: 'male' | 'female', reps: number | undefined): ToolResult | null {
  if (age === undefined || reps === undefined || age < 18 || age > 110 || reps < 0 || reps > 60) return null;
  const row = CHAIR_STAND_NORMS.find((r) => age >= r.from && age <= r.to);
  if (!row) return { tone: 'info', title: '這個年齡沒有對照值', body: `先記下 ${reps} 次當作自己的起點，每月用同一張椅子再測一次。` };
  const cut = row[sex];
  return reps < cut
    ? { tone: 'warn', title: `低於參考值 ${cut} 次`, body: '跌倒風險較高，但腿力可以練回來。從每天 2 組坐站開始；過去一年跌倒過的話，先找醫師或物理治療師評估。' }
    : { tone: 'tip', title: `達到參考值 ${cut} 次`, body: '腿力在同年齡的參考範圍內。每週做 2 天肌力訓練，下個月再測一次。' };
}

export function assessGlucose(mgdl: number | undefined, alert: boolean): ToolResult | null {
  if (!alert) return { tone: 'danger', title: '不要餵食，撥 119', body: '讓他側躺，保持呼吸道通暢。有升糖素而且受過指導，就立刻使用。' };
  if (mgdl === undefined || mgdl < 10 || mgdl > 1000) return null;
  if (mgdl < 54) return { tone: 'danger', title: '血糖很低，立刻處理', body: '馬上吃 15 克糖，請人陪著你。15 分鐘後再測；沒有改善或意識變差，撥 119。' };
  if (mgdl < 70) return { tone: 'warn', title: '低血糖：吃 15 克糖，等 15 分鐘', body: '例如半杯果汁。15 分鐘後再測，仍低於 70 就重複一次，回升後再吃主食。' };
  if (mgdl <= 250) return { tone: 'info', title: '不是低血糖', body: '記下時間和餐前或餐後，對照醫療團隊給你的個人目標。' };
  return { tone: 'warn', title: '血糖偏高', body: '洗手後換試紙再測一次，補充水分，依你的照護計畫處理。若有嘔吐、腹痛、呼吸深快或嗜睡，立刻就醫。' };
}

export type FeverAge = 'u3m' | 'm3to6' | 'child' | 'adult';

export function assessFever(age: FeverAge, temp: number | undefined, warning: boolean): ToolResult | null {
  if (warning) return { tone: 'danger', title: '立刻就醫或撥 119', body: '有危險徵兆時，不用等體溫數字，也不要先在家觀察。' };
  if (temp === undefined || temp < 34 || temp > 43) return null;
  if (temp < 35) return { tone: 'warn', title: '體溫偏低，先重量一次', body: '換位置或換體溫計再量。若仍低於 35°C，先保暖並立刻就醫。' };
  if (age === 'u3m' && temp >= 38) return { tone: 'danger', title: '未滿 3 個月發燒：立刻就醫', body: '這個年紀可能是嚴重感染，表現卻不明顯。不要先餵退燒藥等待。' };
  if (age === 'm3to6' && temp >= 39) return { tone: 'danger', title: '3 至 6 個月、39°C 以上：當天就醫', body: '帶著體溫紀錄、喝奶量和尿布數量。' };
  if (temp < 38) return { tone: 'tip', title: '還不到發燒', body: '感覺不舒服就休息、多喝水，幾小時後再量一次。' };
  return { tone: 'info', title: '發燒：先看精神和喝水量', body: '補水、穿著舒適。超過 38.5°C 而且不舒服，可依醫囑使用退燒藥。發燒 5 天以上或精神變差就就醫。' };
}

/** WHO safe listening: 40 hours a week at 80 dB, halving for every +3 dB. */
export function weeklyListeningMinutes(db: number): number {
  return (40 * 60) / 2 ** ((db - 80) / 3);
}
