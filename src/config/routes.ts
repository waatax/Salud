import {
  HealthPillar,
  SportsDiscipline,
  ObesitySubTab,
  LongevitySubTab,
  CardiometabolicSubTab,
  SleepSubTab,
} from '../types';
import type { SkillId } from '../data/skills/types';

/**
 * routes.ts — the one place a URL hash is turned into a destination (v4.0).
 *
 * Before v4 the hash was parsed by a 150-line if/else chain inside NavigationContext,
 * which could not be tested and silently fell through for anything it did not know.
 * `parseHash` is pure, so every deep link a lesson or search result emits is checked
 * by the test suite against this function.
 *
 * Hash grammar
 *   ''  | home[/plan|/topics]          → learning home, action plan or topic directory
 *   start                              → 4-week starter plan
 *   learn[/<track>[/<lesson>]]         → learning tracks
 *   updates | checkup | glossary       → learner reference pages
 *   skills[/<skill>]                   → hands-on skills handbook
 *   systems[/<system>[/<section>]]     → body systems
 *   <pillar>[/<TAB>]                   → pillar hub, optional tab (incl. spine/<CHAPTER>)
 *   exercise/<discipline> (+ aliases)  → sport discipline
 *   diet | diet/patterns               → dietary patterns
 *   W | O | A [/<PAGE-ID>]             → nutrition chapters
 *   about | evidence | explore         → secondary pages
 */

export type MetaRoute = 'about' | 'evidence' | 'explore';

export type ChapterId = 'W' | 'O' | 'A' | 'E' | 'P' | 'C' | 'S' | 'N' | 'M' | 'D' | 'F';

export type Route =
  | { kind: 'meta'; view: MetaRoute }
  | { kind: 'synergy' }
  | { kind: 'pillar'; pillar: HealthPillar; sub?: string[] }
  | { kind: 'exercise'; discipline: SportsDiscipline }
  | { kind: 'chapter'; chapterId: ChapterId; pageId?: string }
  | { kind: 'learn'; trackId?: string; lessonId?: string };

const EXERCISE_ALIASES: Record<string, SportsDiscipline> = {
  exercise: 'PHYSIOLOGY',
  physiology: 'PHYSIOLOGY',
  walking: 'PHYSIOLOGY',
  running: 'RUNNING',
  cycling: 'CYCLING',
  mountaineering: 'MOUNTAINEERING',
  hiking: 'MOUNTAINEERING',
  strength: 'STRENGTH_TRAINING',
  'strength-training': 'STRENGTH_TRAINING',
  resistance: 'STRENGTH_TRAINING',
  mobility: 'MOBILITY_FASCIA',
  'mobility-fascia': 'MOBILITY_FASCIA',
  fascia: 'MOBILITY_FASCIA',
  stretching: 'MOBILITY_FASCIA',
  badminton: 'BADMINTON',
  'table-tennis': 'TABLE_TENNIS',
  tabletennis: 'TABLE_TENNIS',
  pingpong: 'TABLE_TENNIS',
  pickleball: 'PICKLEBALL',
};

export const DISCIPLINE_HASH: Record<SportsDiscipline, string> = {
  PHYSIOLOGY: 'exercise',
  RUNNING: 'exercise/running',
  CYCLING: 'exercise/cycling',
  MOUNTAINEERING: 'exercise/mountaineering',
  STRENGTH_TRAINING: 'exercise/strength',
  MOBILITY_FASCIA: 'exercise/mobility',
  BADMINTON: 'exercise/badminton',
  TABLE_TENNIS: 'exercise/table-tennis',
  PICKLEBALL: 'exercise/pickleball',
};

/** Pillars whose hash is simply their id, optionally followed by a tab segment. */
const SIMPLE_PILLARS: HealthPillar[] = [
  'skills',
  'start',
  'systems',
  'ultrahealth',
  'obesity',
  'longevity',
  'cardiometabolic',
  'sleep',
  'supplements',
  'mental',
  'updates',
  'checkup',
  'glossary',
  'spine',
  'gastro',
  'oncology',
  'hepb',
  'mindbody',
  'ltc',
  'clinic',
  'strength',
];

const PILLAR_ALIASES: Record<string, HealthPillar> = {
  'ultra-health': 'ultrahealth',
  'first-aid': 'skills',
  handbook: 'skills',
  'anti-aging': 'longevity',
  cardio: 'cardiometabolic',
  breathwork: 'mental',
  news: 'updates',
  labs: 'checkup',
  terms: 'glossary',
  back: 'spine',
  neck: 'spine',
  numbness: 'spine',
  sciatica: 'spine',
  osteoporosis: 'spine',
  fracture: 'spine',
  kyphoplasty: 'spine',
  'bone-cement': 'spine',
  miss: 'spine',
  scoliosis: 'spine',
  caregiver: 'spine',
  'spine-care': 'spine',
  'neuro-ortho': 'spine',
  orthopedics: 'spine',
  'carpal-tunnel': 'spine',
  knee: 'spine',
  shoulder: 'spine',
  gi: 'gastro',
  stomach: 'gastro',
  gerd: 'gastro',
  ibs: 'gastro',
  ibd: 'gastro',
  liver: 'gastro',
  'fatty-liver': 'gastro',
  masld: 'gastro',
  cirrhosis: 'gastro',
  gallbladder: 'gastro',
  pancreas: 'gastro',
  colonoscopy: 'gastro',
  cancer: 'oncology',
  tumor: 'oncology',
  'lung-cancer': 'oncology',
  'breast-cancer': 'oncology',
  'colorectal-cancer': 'oncology',
  hepatitis: 'hepb',
  'hepatitis-b': 'hepb',
  hbv: 'hepb',
  'mind-body': 'mindbody',
  restore: 'mindbody',
  kapalabhati: 'mindbody',
  tuna: 'mindbody',
  qigong: 'mindbody',
  mindfulness: 'mindbody',
  meditation: 'mindbody',
  insomnia: 'mindbody',
  'long-term-care': 'ltc',
  longtermcare: 'ltc',
  disability: 'ltc',
  barthel: 'ltc',
  'foreign-caregiver': 'ltc',
  'nursing-home': 'ltc',
  dementia: 'ltc',
  '1966': 'ltc',
  departments: 'clinic',
  department: 'clinic',
  specialties: 'clinic',
  hospital: 'clinic',
  tsca: 'strength',
  'strength-coach': 'strength',
  'sc-coach': 'strength',
  coach: 'strength',
};

export function parseHash(rawHash: string): Route | null {
  const hash = rawHash.replace(/^#/, '').trim();
  const [head, ...rest] = hash.split('/');
  if (head === '' || head === 'home') return { kind: 'pillar', pillar: 'home', sub: rest.length ? rest : undefined };

  if (head === 'explore' || head === 'knowledge') return { kind: 'meta', view: 'explore' };
  if (head === 'about' || head === 'governance' || head === 'council') return { kind: 'meta', view: 'about' };
  if (head === 'evidence' || head === 'sources' || head === 'council-evidence') return { kind: 'meta', view: 'evidence' };
  if (head === 'synergy') return { kind: 'synergy' };

  if (head === 'learn') return { kind: 'learn', trackId: rest[0], lessonId: rest[1] };

  if (head === 'diet') return { kind: 'pillar', pillar: 'diet', sub: rest };

  if (head === 'exercise') {
    const d = rest[0] ? EXERCISE_ALIASES[rest[0]] : 'PHYSIOLOGY';
    return d ? { kind: 'exercise', discipline: d } : { kind: 'exercise', discipline: 'PHYSIOLOGY' };
  }
  if (EXERCISE_ALIASES[head] && head !== 'exercise' && head !== 'strength') {
    return { kind: 'exercise', discipline: EXERCISE_ALIASES[head] };
  }

  if (['W', 'O', 'A', 'E', 'P', 'C', 'S', 'N', 'M', 'D', 'F'].includes(head)) {
    return { kind: 'chapter', chapterId: head as ChapterId, pageId: rest[0] };
  }

  const pillar = (SIMPLE_PILLARS as string[]).includes(head)
    ? (head as HealthPillar)
    : PILLAR_ALIASES[head];
  if (pillar) return { kind: 'pillar', pillar, sub: rest.length ? rest : undefined };

  return null;
}

/** Tab ids each hub accepts in `#<pillar>/<TAB>`. Hubs and the link tests share these. */
export const OBESITY_TABS: readonly ObesitySubTab[] = ['OVERVIEW', 'TIRZEPATIDE_PROTOCOL', 'HYPERTROPHY', 'FAT_LOSS', 'RECOMP', 'PATHOPHYSIOLOGY', 'PHARMACOTHERAPY', 'DIETARY_REGIMENS', 'SURGERY_AND_SIM', 'BEHAVIOR_AND_QUIZ'];
export const LONGEVITY_TABS: readonly LongevitySubTab[] = ['OVERVIEW', 'HALLMARKS', 'EPIGENETIC_CLOCKS', 'PHARMACOTHERAPY', 'HORMESIS', 'SIMULATOR', 'BEHAVIOR_AND_QUIZ', 'ATLAS'];
export const CARDIO_TABS: readonly CardiometabolicSubTab[] = ['OVERVIEW', 'THREE_HIGHS', 'LIPIDS_APOB', 'BP_722', 'COLD_WEATHER', 'ATHERO_CAC', 'METSYN_CKM', 'CALCULATORS'];
export const SLEEP_TABS: readonly SleepSubTab[] = ['OVERVIEW', 'GLYMPHATIC', 'CAFFEINE_SIM', 'CBTI_CALC', 'OSA_SCREEN', 'CIRCADIAN', 'ATLAS'];
export type MentalTab = 'SIMULATOR' | 'NEUROBIOLOGY' | 'PROTOCOLS' | 'VAGUS_HRV' | 'CAPNOMETRY' | 'TRIAGE';
export const MENTAL_TABS: readonly MentalTab[] = ['SIMULATOR', 'NEUROBIOLOGY', 'PROTOCOLS', 'VAGUS_HRV', 'CAPNOMETRY', 'TRIAGE'];
export type UltrahealthTab = 'BLUEPRINT' | 'PROTOCOL' | 'HABITS' | 'PHYSIO' | 'SKILL_TREE';
export const ULTRAHEALTH_TABS: readonly UltrahealthTab[] = ['BLUEPRINT', 'PROTOCOL', 'HABITS', 'PHYSIO', 'SKILL_TREE'];
export type CheckupTab = 'quick' | 'labs' | 'screening';
export const CHECKUP_TABS: readonly CheckupTab[] = ['quick', 'labs', 'screening'];
export type SpineTab =
  | 'OVERVIEW'
  | 'SPURS'
  | 'OSTEOPOROSIS'
  | 'FRACTURE'
  | 'SURGERY'
  | 'NUMBNESS'
  | 'POSTURE'
  | 'EXERCISE'
  | 'REHAB'
  | 'TREATMENT'
  | 'MEDS'
  | 'TRIAGE'
  | 'ACUTE'
  | 'CHRONIC'
  | 'CAREGIVER'
  | 'SPECIAL'
  | 'PERIPHERAL_NERVE'
  | 'KNEE_HIP_OA'
  | 'SHOULDER_UPPER'
  | 'ANKLE_FOOT_NEURO';
/** Course order follows the seven units in spineCareData.SPINE_UNITS. */
export const SPINE_TABS: readonly SpineTab[] = [
  'OVERVIEW',
  'SPURS',
  'NUMBNESS',
  'ACUTE',
  'TREATMENT',
  'MEDS',
  'CHRONIC',
  'OSTEOPOROSIS',
  'FRACTURE',
  'SURGERY',
  'REHAB',
  'CAREGIVER',
  'POSTURE',
  'EXERCISE',
  'SPECIAL',
  'PERIPHERAL_NERVE',
  'KNEE_HIP_OA',
  'SHOULDER_UPPER',
  'ANKLE_FOOT_NEURO',
  'TRIAGE',
];
export type GastroTab =
  | 'OVERVIEW'
  | 'GERD_ULCER'
  | 'HP_GASTRIC'
  | 'IBS_FODMAP'
  | 'IBD_CARE'
  | 'CRC_POLYPS'
  | 'MASLD_FATTY'
  | 'HEPATITIS_BC'
  | 'CIRRHOSIS_PORTAL'
  | 'GALLBLADDER_BILE'
  | 'PANCREAS_CARE'
  | 'ENDOSCOPY_TRIAGE';
export const GASTRO_TABS: readonly GastroTab[] = [
  'OVERVIEW',
  'GERD_ULCER',
  'HP_GASTRIC',
  'IBS_FODMAP',
  'IBD_CARE',
  'CRC_POLYPS',
  'MASLD_FATTY',
  'HEPATITIS_BC',
  'CIRRHOSIS_PORTAL',
  'GALLBLADDER_BILE',
  'PANCREAS_CARE',
  'ENDOSCOPY_TRIAGE',
];
export type OncologyTab =
  | 'OVERVIEW'
  | 'SCREENING_TW'
  | 'LUNG_CANCER'
  | 'COLORECTAL_CANCER'
  | 'BREAST_CANCER'
  | 'LIVER_BILIARY_PANCREAS'
  | 'GASTRIC_ESOPHAGEAL_HEADNECK'
  | 'GYN_URO_CANCERS'
  | 'THYROID_HEME_CANCERS'
  | 'PRECISION_THERAPY'
  | 'NUTRITION_SIDE_EFFECTS'
  | 'SURVIVORSHIP_PALLIATIVE';
export const ONCOLOGY_TABS: readonly OncologyTab[] = [
  'OVERVIEW',
  'SCREENING_TW',
  'LUNG_CANCER',
  'COLORECTAL_CANCER',
  'BREAST_CANCER',
  'LIVER_BILIARY_PANCREAS',
  'GASTRIC_ESOPHAGEAL_HEADNECK',
  'GYN_URO_CANCERS',
  'THYROID_HEME_CANCERS',
  'PRECISION_THERAPY',
  'NUTRITION_SIDE_EFFECTS',
  'SURVIVORSHIP_PALLIATIVE',
];
export type HepbTab = 'OVERVIEW' | 'SPREAD' | 'TESTS' | 'PHASES' | 'TREATMENT' | 'MONITOR' | 'LIFE';
export const HEPB_TABS: readonly HepbTab[] = ['OVERVIEW', 'SPREAD', 'TESTS', 'PHASES', 'TREATMENT', 'MONITOR', 'LIFE'];
export type MindbodyTab =
  | 'OVERVIEW'
  | 'SLEEP_SCIENCE'
  | 'SLEEP_PLAN'
  | 'BREATH_SCIENCE'
  | 'KAPALABHATI'
  | 'TUNA'
  | 'MINDFULNESS'
  | 'BEDTIME'
  | 'CAPD_PLAN'
  | 'SAFETY';
export const MINDBODY_TABS: readonly MindbodyTab[] = [
  'OVERVIEW',
  'SLEEP_SCIENCE',
  'SLEEP_PLAN',
  'BREATH_SCIENCE',
  'KAPALABHATI',
  'TUNA',
  'MINDFULNESS',
  'BEDTIME',
  'CAPD_PLAN',
  'SAFETY',
];
export type LtcTab =
  | 'OVERVIEW'
  | 'PREVENT'
  | 'ASSESS'
  | 'APPLY'
  | 'BENEFITS'
  | 'CHOOSE'
  | 'HOME'
  | 'COMMUNITY'
  | 'FOREIGN'
  | 'FACILITY'
  | 'SKILLS'
  | 'DEMENTIA'
  | 'CAREGIVER'
  | 'LEGAL';
/** Course order follows the five units in ltcData.LTC_UNITS. */
export const LTC_TABS: readonly LtcTab[] = [
  'OVERVIEW',
  'PREVENT',
  'ASSESS',
  'APPLY',
  'BENEFITS',
  'CHOOSE',
  'HOME',
  'COMMUNITY',
  'FOREIGN',
  'FACILITY',
  'SKILLS',
  'DEMENTIA',
  'CAREGIVER',
  'LEGAL',
];
export type SystemSection ='overview' | 'how' | 'charts' | 'conditions' | 'prevent' | 'flags';
export const SYSTEM_SECTIONS: readonly SystemSection[] = ['overview', 'how', 'charts', 'conditions', 'prevent', 'flags'];
/** 肌力訓練專區 (v6.7). Section 1 = TSCA 丙級肌力及體能教練證照研究（總覽＋五大模組）. */
export type StrengthTab = 'OVERVIEW' | 'M1_SCIENCE' | 'M2_PROGRAM' | 'M3_TECHNIQUE' | 'M4_COACHING' | 'M5_EXAM';
export const STRENGTH_TABS: readonly StrengthTab[] = ['OVERVIEW', 'M1_SCIENCE', 'M2_PROGRAM', 'M3_TECHNIQUE', 'M4_COACHING', 'M5_EXAM'];

/** 特別營養品與補給品分類深層路由 (v7.1). */
export type SupplementsTab =
  | 'wiki'
  | 'ALL'
  | 'AMINO_PROTEIN'
  | 'PERFORMANCE_ENERGY'
  | 'VITAMINS_MINERALS'
  | 'FIBER_PREBIOTICS'
  | 'CARDIOVASCULAR'
  | 'METABOLIC'
  | 'BONE_JOINT'
  | 'COGNITIVE_SLEEP'
  | 'ANTIOXIDANT_LIVER';
export const SUPPLEMENTS_TABS: readonly SupplementsTab[] = [
  'wiki',
  'ALL',
  'AMINO_PROTEIN',
  'PERFORMANCE_ENERGY',
  'VITAMINS_MINERALS',
  'FIBER_PREBIOTICS',
  'CARDIOVASCULAR',
  'METABOLIC',
  'BONE_JOINT',
  'COGNITIVE_SLEEP',
  'ANTIOXIDANT_LIVER',
];

/** 健康實作手冊 (v11.2). Kept in step with SKILLS by skills.test.ts, so routing does not load the content. */
export const SKILL_IDS: readonly SkillId[] = [
  'cpr', 'choking', 'bleeding', 'burn', 'heat', 'anaphylaxis', 'seizure',
  'teeth', 'eye', 'ear', 'skin', 'foot', 'pelvic', 'hands',
  'medicine', 'inhaler', 'glucose', 'fever', 'fitness',
];

export const PILLAR_TABS: Partial<Record<HealthPillar, readonly string[]>> = {
  ultrahealth: ULTRAHEALTH_TABS,
  obesity: OBESITY_TABS,
  longevity: LONGEVITY_TABS,
  cardiometabolic: CARDIO_TABS,
  sleep: SLEEP_TABS,
  supplements: SUPPLEMENTS_TABS,
  mental: MENTAL_TABS,
  checkup: CHECKUP_TABS,
  spine: SPINE_TABS,
  gastro: GASTRO_TABS,
  oncology: ONCOLOGY_TABS,
  hepb: HEPB_TABS,
  mindbody: MINDBODY_TABS,
  ltc: LTC_TABS,
  strength: STRENGTH_TABS,
  skills: SKILL_IDS,
};

/** Second hash segment when the current hash starts with `prefix/`, e.g. the tab id. */
export function hashSegment(prefix: string, index = 1): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const parts = window.location.hash.replace(/^#/, '').split('/');
  return parts[0] === prefix ? parts[index] : undefined;
}
