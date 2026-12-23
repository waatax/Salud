export type EvidenceGrade = 'A' | 'B' | 'C' | 'D' | 'E';

export type KPType = 
  | 'mechanism' 
  | 'number' 
  | 'comparison' 
  | 'action' 
  | 'myth' 
  | 'risk' 
  | 'context';

export type DepthLevel = 'L1' | 'L2' | 'L3';

export type SafetyFlag = 'none' | 'caution' | 'gated';

export type FigureType = 
  | 'T1' // Mechanism (機制圖)
  | 'T2' // Anatomy Schematic (生理示意)
  | 'T3' // Molecular (分子結構)
  | 'T4' // Flow / Decision (流程決策)
  | 'T5' // Scale / Spectrum (尺度圖)
  | 'T6' // Comparison (比較圖)
  | 'T7' // Data Chart (資料圖表)
  | 'T8' // Portion / Real-object (份量實物對照)
  | 'T9' // Timeline (時序圖)
  | 'T10'; // Myth Card (迷思對照卡)

export interface KnowledgePoint {
  id: string; // e.g. KP-W-011
  page_id: string;
  title: string;
  one_liner: string; // <= 40 字
  kp_type: KPType;
  depth: DepthLevel;
  statement: string;
  why_it_matters: string;
  common_misconception?: string;
  evidence_grade: EvidenceGrade;
  claim_ids: string[];
  figure_ids: string[];
  quiz_ids?: string[];
  prerequisites?: string[];
  contradicts?: string[];
  applies_population: string;
  applies_region: string;
  excludes: string[];
  safety_flag: SafetyFlag;
  sim_hook?: string;
  canonical_atom_id?: string;
  last_reviewed: string;
  reviewed_by: string[];
}

export interface QuizItem {
  id: string;
  kp_id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MythItem {
  id: string;
  kp_id: string;
  myth_claim: string;
  partial_truth: string;
  evidence_reality: string;
  action_takeaway: string;
  evidence_grade: EvidenceGrade;
  source_id: string;
}

export interface DataTable {
  title?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface FigureMeta {
  id: string; // e.g. FIG-W-01-01
  page_id: string;
  serves_kp: string[];
  type: FigureType;
  title: string;
  caption: string;
  alt_text: string;
  long_description: string;
  data_table?: DataTable;
  data_source_ids: string[];
  source_version: string;
  evidence_grade: EvidenceGrade;
  scale_disclaimer?: boolean;
  accuracy_reviewed_by: string[];
  a11y_reviewed_by: string[];
}

export interface KnowledgePage {
  id: string; // e.g. PAGE-W-03
  chapter_id: string; // e.g. 'W'
  title_zh: string;
  title_en: string;
  order_index: number;
  estimated_minutes: number;
  safety_gated: boolean;
  hook: string;
  kps: KnowledgePoint[];
  figure_ids: string[];
  taiwan_context: {
    title: string;
    description: string;
    points: string[];
  };
  myths?: MythItem[];
  do_this: {
    tier1: string; // 幾乎所有人可做且低風險
    tier2: string; // 需適度規劃與留意
    tier3: string; // 需專業指引或個別化評估
  };
  not_for_you: string[];
  red_flags: string[];
  quiz_items: QuizItem[];
  evidence_freshness: string;
  last_reviewed: string;
  next_review: string;
  reviewed_by: string[];
  prerequisites: string[];
  category?: string;
  category_zh?: string;
  tags?: string[];
  difficulty?: '入門基礎' | '核心機轉' | '臨床鑑別' | '高階安全閘';
  lead_expert_id?: string;
  clinical_pearl?: string;
  analogy_title?: string;
  plain_analogy?: string;
  life_hack?: string;
}

export interface Chapter {
  id: string; // 'W', 'O', 'A', 'E', etc.
  domain: string;
  title_zh: string;
  title_en: string;
  summary: string;
  summary_zh?: string;
  summary_en?: string;
  order_index: number;
  safety_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  owner_experts: string[];
  status: 'PUBLISHED' | 'DEVELOPMENT' | 'PLANNED';
  page_count: number;
  kp_count: number;
  figure_count: number;
  simulator_id: string;
  badge?: string;
}

export interface EdibleOil {
  id: string;
  name_zh: string;
  name_en: string;
  sfa_pct: number; // 飽和脂肪酸 %
  mufa_pct: number; // 單元不飽和脂肪酸 %
  pufa_pct: number; // 多元不飽和脂肪酸 %
  main_fa: string;
  smoke_point_c: number;
  recommended_uses: string;
  culinary_notes: string;
  is_local_tw?: boolean;
}

export interface ExpertCouncilMember {
  id: string; // EC-01 ~ EC-24
  name_en: string;
  title_zh: string;
  title_en: string;
  why_needed: string;
  why_needed_en?: string;
  core_duty: string;
  core_duty_en?: string;
  is_new_v2?: boolean;
  is_new_v3?: boolean;
}

export type SupportedLanguage = 'zh-TW' | 'en-US';

// BAC Simulation Types (Spec §10.3 & §15.2)
export type BeverageCategory = 'BEER' | 'WINE' | 'SOJU_SAKE' | 'SPIRITS';
export type StomachState = 'FASTING' | 'LIGHT_MEAL' | 'FULL_MEAL';
export type SleepImpactBand = 'MINIMAL' | 'LOW' | 'MODERATE' | 'SEVERE';

export interface BACSimInput {
  beverageCategory: BeverageCategory;
  volumeMl: number;
  abvPercentage: number;
  bodyWeightKg: number;
  biologicalSex: 'MALE' | 'FEMALE';
  stomachState: StomachState;
  withCarbonation: boolean;
  drinkingDurationHours: number;
}

export interface BACSimOutput {
  pureEthanolGrams: number;
  standardDrinks: number; // 1 drink = 10g ethanol
  peakBacBand: { low: number; high: number };
  peakWindowMinutes: { start: number; end: number };
  clearanceWindowHours: { start: number; end: number };
  sleepImpactBand: SleepImpactBand;
  sleepImpactNarrative: string;
  driving_statement: 'NEVER_ASSESSED'; // Spec §15.2: constant NEVER_ASSESSED
  precision_warning: string;
  assumptions: string[];
}

// ALDH2 Biochemical Sandbox Types (Spec §4.10 SBX-A-01)
export type ALDH2Genotype = 'NORMAL' | 'HETERO' | 'HOMO';

export interface ALDH2SandboxOutput {
  genotype: ALDH2Genotype;
  enzymeActivityPct: string;
  acetaldehydeExposureMultiplier: string;
  flushProbabilityBand: string;
  cancerRiskNarrative: string;
}

// AUDIT-C Screening Types (Spec §16.5)
export interface AuditCQuestion {
  id: number;
  question_zh: string;
  question_en: string;
  options_zh: { label: string; score: number }[];
  options_en: { label: string; score: number }[];
}

export interface AuditCTriageResult {
  totalScore: number;
  isPositive: boolean;
  band_zh: string;
  band_en: string;
  advice_zh: string;
  advice_en: string;
}

// Supplement Evaluation Types (Spec §11)
export interface SupplementEvaluation {
  id: string;
  name_zh: string;
  name_en: string;
  claimed_mechanism_zh: string;
  claimed_mechanism_en: string;
  evidence_reality_zh: string;
  evidence_reality_en: string;
  evidence_grade: EvidenceGrade;
  caution_zh: string;
  caution_en: string;
  false_sobriety_warning?: boolean;
}

// ── Health Pillars Architecture Types (v0.5 Systems Redesign) ──
export type HealthPillar =
  | 'home'
  | 'start'
  | 'learn'
  | 'updates'
  | 'checkup'
  | 'glossary'
  | 'systems'
  | 'ultrahealth'
  | 'obesity'
  | 'longevity'
  | 'cardiometabolic'
  | 'diet'
  | 'exercise'
  | 'sleep'
  | 'supplements'
  | 'mental'
  | 'spine'
  | 'gastro'
  | 'oncology'
  | 'hepb'
  | 'mindbody'
  | 'ltc'
  | 'strength'
  | 'skills'
  | 'clinic';

// ── Human Organ Systems Types (主頁人體系統總覽) ──
export type HumanSystemId =
  | 'digestive'
  | 'respiratory'
  | 'nervous'
  | 'cardiovascular'
  | 'endocrine'
  | 'immune'
  | 'musculoskeletal'
  | 'renal';

export interface SystemOrgan {
  name_zh: string;
  name_en: string;
  role_zh: string;
  clinical_note_zh: string;
}

export interface SystemPhysiologicalMechanism {
  title_zh: string;
  detail_zh: string;
  biomolecules: string[];
}

export interface SystemKnowledgePoint {
  id: string;
  title_zh: string;
  statement_zh: string;
  evidence_grade: EvidenceGrade;
  why_matters_zh: string;
}

export interface SystemPathology {
  name_zh: string;
  mechanism_zh: string;
  risk_factors_zh: string[];
  prevention_zh: string;
}

export interface SystemRedFlag {
  flag_zh: string;
  urgency: 'EMERGENT' | 'URGENT' | 'EVALUATE';
  action_zh: string;
}

export interface SystemBestPractice {
  category: 'NUTRITION' | 'EXERCISE' | 'SLEEP' | 'STRESS' | 'HABIT';
  rule_zh: string;
  mechanism_zh: string;
  practical_action_zh: string;
}

export interface SystemResearchCitation {
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi?: string;
  key_takeaway_zh: string;
}

export interface HumanSystem {
  id: HumanSystemId;
  name_zh: string;
  name_en: string;
  tagline_zh: string;
  tagline_en: string;
  description_zh: string;
  icon_name: string;
  theme_color: string;
  accent_gradient: string;
  major_organs: SystemOrgan[];
  physiological_mechanisms: SystemPhysiologicalMechanism[];
  high_yield_kps: SystemKnowledgePoint[];
  common_pathologies: SystemPathology[];
  clinical_red_flags: SystemRedFlag[];
  lifestyle_best_practices: SystemBestPractice[];
  expert_council_reviewers: string[];
  research_citations: SystemResearchCitation[];
}

// ── Dietary Nutrients Types (各式飲食重點專頁架構) ──
export type DietaryNutrientId =
  | 'carbohydrates'
  | 'fiber'
  | 'protein'
  | 'vitamins'
  | 'minerals'
  | 'fats'
  | 'hydration'
  | 'supplements'
  | 'alcohol';

export interface DietaryNutrient {
  id: DietaryNutrientId;
  order_index: number;
  name_zh: string;
  name_en: string;
  tagline_zh: string;
  category_type: 'MACRO' | 'MICRO' | 'FLUID' | 'SUPPLEMENT' | 'METABOLIC_RESTRICTED';
  badge: string;
  summary_zh: string;
  biomolecules?: string[];
  biochemical_mechanisms_zh: string[];
  daily_intake_targets: {
    target_zh: string;
    note_zh: string;
    upper_limit_zh?: string;
  };
  rich_food_sources_zh: string[];
  deficiency_and_excess_zh: {
    deficiency: string;
    excess: string;
  };
  clinical_red_flags: string[];
  common_myths_zh: {
    myth: string;
    reality: string;
  }[];
  best_practices_zh: string[];
  research_citations: SystemResearchCitation[];
  linked_chapter_or_tool?: {
    type: 'chapter' | 'hub' | 'modal';
    id: string;
    label_zh: string;
  };
}

// Pillar 1: Dietary Patterns
export type DietaryPatternId =
  | 'MEDITERRANEAN'
  | 'LOW_CARB'
  | 'KETOGENIC'
  | 'HIGH_FIBER_DASH'
  | 'VEGAN_VEGETARIAN'
  | 'MIND'
  | 'TIME_RESTRICTED';

export interface MacroRatio {
  carbs_pct: number; // e.g. 50%
  protein_pct: number; // e.g. 20%
  fat_pct: number; // e.g. 30%
}

export interface NutrientDeficiencyRisk {
  nutrient_zh: string;
  nutrient_en: string;
  risk_level: 'HIGH' | 'MODERATE' | 'LOW';
  solution_zh: string;
  solution_en: string;
}

export interface DietaryPattern {
  id: DietaryPatternId;
  name_zh: string;
  name_en: string;
  tagline_zh: string;
  tagline_en: string;
  description_zh: string;
  description_en: string;
  evidence_grade: EvidenceGrade;
  macro_distribution: MacroRatio;
  core_principles_zh: string[];
  core_principles_en: string[];
  biochemical_mechanisms_zh: string[];
  biochemical_mechanisms_en: string[];
  proven_benefits_zh: string[];
  proven_benefits_en: string[];
  precautions_and_risks_zh: string[];
  precautions_and_risks_en: string[];
  deficiency_risks: NutrientDeficiencyRisk[];
  ideal_for_zh: string;
  ideal_for_en: string;
  not_for_zh: string;
  not_for_en: string;
}

// Pillar 2: Exercise & Movement
export type ExerciseIntensityZone = 'ZONE_1' | 'ZONE_2' | 'ZONE_3' | 'ZONE_4' | 'ZONE_5';

export interface ExerciseZoneInfo {
  zone: ExerciseIntensityZone;
  name_zh: string;
  name_en: string;
  hr_range_pct: string; // e.g. 60–70% HRmax
  metabolic_fuel_zh: string;
  metabolic_fuel_en: string;
  lactate_level_zh: string;
  lactate_level_en: string;
  physiological_adaptations_zh: string;
  physiological_adaptations_en: string;
  weekly_target_minutes: number;
}

export interface ExerciseTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'CARDIO_VO2' | 'RESISTANCE_SARCOPENIA' | 'NEAT_SEDENTARY' | 'SAFETY_PRESCRIPTION' | 'LACTATE_SHUTTLE' | 'HYPERTROPHY_SIGNALING';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  key_mechanisms_zh: string[];
  key_mechanisms_en: string[];
  action_guidelines_zh: string[];
  action_guidelines_en: string[];
}

// ── Specialized Sports Science (運動科學：跑步、自行車、登山、重訓、伸展柔軟度、羽球、桌球、匹克球) ──
export type SportsDiscipline =
  | 'PHYSIOLOGY'
  | 'RUNNING'
  | 'CYCLING'
  | 'MOUNTAINEERING'
  | 'STRENGTH_TRAINING'
  | 'MOBILITY_FASCIA'
  | 'BADMINTON'
  | 'TABLE_TENNIS'
  | 'PICKLEBALL';

export interface SportInfographicMeta {
  id: string;
  discipline: SportsDiscipline;
  title_zh: string;
  title_en: string;
  subtitle_zh: string;
  subtitle_en: string;
  core_takeaways_zh: string[];
  core_takeaways_en: string[];
  metrics_badge: string;
}

export interface BadmintonTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'AERODYNAMICS_DECELERATION' | 'KINETIC_SMASH' | 'SPLIT_STEP_FOOTWORK' | 'TACTICAL_ZONES' | 'INJURY_PREVENTION';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  mechanisms_zh: string[];
  mechanisms_en: string[];
  biomechanics_zh: string[];
  biomechanics_en: string[];
  action_protocols_zh: string[];
  action_protocols_en: string[];
}

export interface TableTennisTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'MAGNUS_SPIN' | 'PERCEPTION_ACTION_TIMELINE' | 'CORE_FOREARM_WHIP' | 'RUBBER_PHYSICS' | 'LUMBAR_SHOULDER_DEFENSE';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  mechanisms_zh: string[];
  mechanisms_en: string[];
  biomechanics_zh: string[];
  biomechanics_en: string[];
  action_protocols_zh: string[];
  action_protocols_en: string[];
}

export interface PickleballTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'KITCHEN_GEOMETRY' | 'VOLLEY_REACTION' | 'PADDLE_BALL_PHYSICS' | 'LONGEVITY_PREVENTION' | 'TACTICAL_DINKING';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  mechanisms_zh: string[];
  mechanisms_en: string[];
  biomechanics_zh: string[];
  biomechanics_en: string[];
  action_protocols_zh: string[];
  action_protocols_en: string[];
}

export interface RunningTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'BIOMECHANICS_CADENCE' | 'PACING_LACTATE' | 'RUNNING_ECONOMY' | 'NUTRITION_HYDRATION' | 'INJURY_PREVENTION';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  key_principles_zh: string[];
  key_principles_en: string[];
  biomechanical_data_zh: string[];
  biomechanical_data_en: string[];
  action_protocols_zh: string[];
  action_protocols_en: string[];
}

export interface AltitudeProfile {
  altitude_m: number;
  landmark_zh: string;
  landmark_en: string;
  barometric_pressure_kpa: number; // e.g. 101.3 at sea level
  effective_oxygen_pct: number; // percentage of sea-level oxygen
  ams_risk_level: 'MINIMAL' | 'MODERATE' | 'HIGH' | 'EXTREME';
  physiological_response_zh: string;
  physiological_response_en: string;
}

export interface MountaineeringTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'HYPOXIA_PHYSIOLOGY' | 'AMS_HAPE_HACE' | 'PREVENTIVE_MEDS' | 'LOAD_BIOMECHANICS' | 'HYPOTHERMIA_ENERGETICS';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  pathophysiology_zh: string[];
  pathophysiology_en: string[];
  clinical_criteria_zh: string[];
  clinical_criteria_en: string[];
  survival_protocols_zh: string[];
  survival_protocols_en: string[];
}

export interface CyclingTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'CADENCE_PEDALING' | 'FTP_POWER_ZONES' | 'AERODYNAMICS_CDA' | 'BIKE_FITTING' | 'CLIMBING_NUTRITION';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  principles_zh: string[];
  principles_en: string[];
  biomechanical_data_zh: string[];
  biomechanical_data_en: string[];
  action_guidelines_zh: string[];
  action_guidelines_en: string[];
}

export interface StrengthTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'HYPERTROPHY_MECHANISMS' | 'PROGRESSIVE_OVERLOAD' | 'MOVEMENT_PATTERNS' | 'NEURAL_ADAPTATION' | 'SARCOPENIA_MYOKINES';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  mechanisms_zh: string[];
  mechanisms_en: string[];
  movement_analysis_zh: string[];
  movement_analysis_en: string[];
  action_protocols_zh: string[];
  action_protocols_en: string[];
}

export interface MobilityTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'NEURO_STRETCHING' | 'FASCIA_TENSEGRITY' | 'ACTIVE_MOBILITY_CARS' | 'PELVIC_POSTURE' | 'JOINT_DEGENERATION';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  neuro_mechanisms_zh: string[];
  neuro_mechanisms_en: string[];
  biomechanical_alignment_zh: string[];
  biomechanical_alignment_en: string[];
  action_routines_zh: string[];
  action_routines_en: string[];
}

// Pillar 3: Sleep & Recovery
export interface SleepStageInfo {
  stage: 'NREM_1' | 'NREM_2' | 'NREM_3_SWS' | 'REM';
  name_zh: string;
  name_en: string;
  pct_of_night: string; // e.g. 15–20%
  physiological_function_zh: string;
  physiological_function_en: string;
  brain_wave_pattern: string;
  clinical_significance_zh: string;
  clinical_significance_en: string;
}

export interface SleepTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'ARCHITECTURE' | 'GLYMPHATIC_DETOX' | 'CIRCADIAN_BIOLOGY' | 'CBTI_BEHAVIOR';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  mechanisms_zh: string[];
  mechanisms_en: string[];
  actionable_rules_zh: string[];
  actionable_rules_en: string[];
}

// Pillar 4: Deep Supplements & Nutraceuticals
export type SupplementCategory =
  | 'AMINO_PROTEIN'
  | 'PERFORMANCE_ENERGY'
  | 'VITAMINS_MINERALS'
  | 'FIBER_PREBIOTICS'
  | 'CARDIOVASCULAR'
  | 'METABOLIC'
  | 'BONE_JOINT'
  | 'COGNITIVE_SLEEP'
  | 'ANTIOXIDANT_LIVER';

export type SupplementGoal =
  | 'MUSCLE_SPORT'
  | 'GUT_FIBER'
  | 'CARDIO_METABOLIC'
  | 'BRAIN_SLEEP'
  | 'BONE_IMMUNE'
  | 'DEFICIENCY_GAP';

export interface SupplementStudyCitation {
  study: string;
  journal: string;
  year: number;
  finding_zh: string;
  doi?: string;
  url?: string;
}

export interface DeepSupplementItem {
  id: string;
  name_zh: string;
  name_en: string;
  category: SupplementCategory;
  evidence_grade: EvidenceGrade;
  goals?: SupplementGoal[];
  primary_claim_zh: string;
  primary_claim_en: string;
  effect_summary_zh?: string;
  scientific_reality_zh: string;
  scientific_reality_en: string;
  mechanism_zh?: string;
  optimal_form_zh: string; // e.g. 甘胺酸鎂而非氧化鎂、rTG魚油
  optimal_form_en: string;
  therapeutic_dosage_zh: string;
  therapeutic_dosage_en: string;
  timing_protocol_zh?: string;
  who_benefits_zh?: string;
  food_first_zh?: string;
  caution_and_risks_zh: string;
  caution_and_risks_en: string;
  common_myths_zh: string;
  common_myths_en: string;
  citations?: SupplementStudyCitation[];
}

export interface DrugNutrientInteraction {
  id: string;
  drug_class_zh: string;
  drug_class_en: string;
  example_drugs: string;
  supplement_name_zh: string;
  supplement_name_en: string;
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE';
  mechanism_zh: string;
  mechanism_en: string;
  clinical_hazard_zh: string;
  clinical_hazard_en: string;
  guidance_zh: string;
  guidance_en: string;
}

// ── Personal Ultra-Health Project (個人超健康 Project) Types ──
export interface ExpertRound {
  round: number;
  title_zh: string;
  title_en: string;
  theme_zh: string;
  lead_experts: string[];
  core_debates_zh: string[];
  breakthrough_consensus_zh: string[];
  methodology_outputs_zh: string[];
}

export interface DailyProtocolSlot {
  id: string;
  time_range: string;
  period_label: 'MORNING' | 'NOON' | 'AFTERNOON' | 'EVENING' | 'BEDTIME';
  title_zh: string;
  title_en: string;
  target_systems: string[];
  physiological_mechanism_zh: string;
  action_checklist_zh: string[];
  expert_advice_zh: string;
  contraindication_warning_zh?: string;
  icon_name: string;
}

export interface UltraHealthAtomicHabit {
  id: string;
  title_zh: string;
  title_en: string;
  pillar: 'hydration' | 'diet' | 'exercise' | 'sleep' | 'mind';
  anchor_moment_zh: string; // 行為觸發錨點
  micro_action_zh: string;   // 2分鐘以內微行動
  dopamine_reward_zh: string;// 即時多巴胺獎勵
  duration_minutes: number;
  difficulty: 'EASY' | 'MEDIUM' | 'ADVANCED';
  evidence_grade: EvidenceGrade;
  why_it_works_zh: string;
}

export interface PhysioExercise {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'DESK_RESCUE' | 'MOBILITY_RESTORE' | 'RESISTANCE_CORE' | 'POSTURE_RESET';
  target_area_zh: string;
  why_physio_recommends_zh: string;
  step_by_step_zh: string[];
  common_compensations_zh: string[]; // 避免代償
  reps_and_sets_zh: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
}

export interface MasterySkillTreeNode {
  id: string;
  code: string;
  title_zh: string;
  title_en: string;
  branch: 'WATER' | 'OIL_METABOLISM' | 'ALCOHOL_TOXICOLOGY' | 'EXERCISE_PHYSIO' | 'SLEEP_CIRCADIAN' | 'MENTAL_BREATHWORK';
  level: 'L1' | 'L2' | 'L3' | 'SAFETY';
  prerequisites: string[];
  summary_zh: string;
  plain_english_analogy_zh: string;
  quiz: {
    question_zh: string;
    options_zh: string[];
    correct_index: number;
    explanation_zh: string;
  };
}

// ── Mental Health & Respiration Types (心理健康與實證呼吸調控) ──
export type BreathworkPatternId =
  | 'PHYSIOLOGICAL_SIGH'
  | 'BOX_BREATHING'
  | 'BREATH_478'
  | 'RESONANCE_COHERENCE'
  | 'DIAPHRAGMATIC_BELLY';

export interface BreathworkProtocol {
  id: BreathworkPatternId;
  name_zh: string;
  name_en: string;
  tagline_zh: string;
  tagline_en: string;
  category: 'ACUTE_ANXIETY_RELIEF' | 'OPERATIONAL_FOCUS' | 'SLEEP_INDUCTION' | 'HRV_VAGAL_TONE' | 'DAILY_BASE_RELAX';
  evidence_grade: EvidenceGrade;
  timing_sec: {
    inhale_1: number;
    inhale_2?: number; // for physiological sigh top-up
    hold_inhale?: number;
    exhale: number;
    hold_exhale?: number;
  };
  total_cycle_sec: number;
  recommended_cycles: number;
  daily_dosage_minutes: number;
  primary_mechanism_zh: string;
  primary_mechanism_en: string;
  biochemical_targets: string[];
  clinical_indications_zh: string[];
  contraindications_zh: string[];
  clinical_pearl_zh: string;
  research_citation: {
    lead_author: string;
    year: number;
    journal: string;
    title: string;
    doi?: string;
  };
}

export interface MentalTopic {
  id: string;
  title_zh: string;
  title_en: string;
  category: 'NEUROBIOLOGY_HPA' | 'VAGAL_BRAKE_HRV' | 'BOHR_CAPNOMETRY' | 'AMYGDALA_DOWNREG' | 'PANIC_TRIAGE';
  one_liner_zh: string;
  one_liner_en: string;
  evidence_grade: EvidenceGrade;
  key_mechanisms_zh: string[];
  key_mechanisms_en: string[];
  actionable_rules_zh: string[];
  actionable_rules_en: string[];
  red_flags_zh?: string[];
}

// ── KP Info Graph Architecture (1 KP : 1 Info Graph Engine) ──
export type KpGraphType =
  | 'CASCADE'
  | 'METABOLIC_PATHWAY'
  | 'DECISION_TREE'
  | 'SPECTRUM'
  | 'COMPARISON'
  | 'TRIAGE'
  | 'ANATOMY';

export interface KpInfoGraphStep {
  label: string;
  detail: string;
  type: 'trigger' | 'process' | 'biomarker' | 'outcome' | 'warning';
  value_badge?: string;
}

export interface KpInfoGraph {
  kp_id: string;
  title_zh: string;
  title_en: string;
  graph_type: KpGraphType;
  prompt_blueprint: {
    medical_context: string;
    visual_metaphor: string;
    cognitive_target: string;
    wcag_contrast_spec: string;
  };
  ai_expert_review: {
    reviewed_by: string;
    clinical_fidelity_score: number;
    safety_check: 'PASSED' | 'SAFE_WITH_CAUTION';
    optimization_notes: string;
  };
  key_takeaway: string;
  steps: KpInfoGraphStep[];
}

// ── Hypertrophy & Fat Loss Types (增肌減脂與體組成專區) ──
export type ObesitySubTab = 
  | 'OVERVIEW' 
  | 'TIRZEPATIDE_PROTOCOL'
  | 'HYPERTROPHY'
  | 'FAT_LOSS'
  | 'RECOMP'
  | 'PATHOPHYSIOLOGY' 
  | 'PHARMACOTHERAPY' 
  | 'DIETARY_REGIMENS' 
  | 'SURGERY_AND_SIM'
  | 'BEHAVIOR_AND_QUIZ';

export interface HypertrophyMechanism {
  id: string;
  name_zh: string;
  name_en: string;
  badge: string;
  molecular_pathway: string;
  mechanism_detail_zh: string;
  practical_execution_zh: string;
  clinical_pearl_zh: string;
  key_molecules: string[];
}

export interface MuscleGroupVolumeItem {
  muscle_group_zh: string;
  muscle_group_en: string;
  weekly_mrv_sets: string; // 10-20
  frequency_per_week: string; // 2-3x
  stretch_loaded_exercise: string;
  rep_range: string;
  rir_recommendation: string;
  biomechanical_note: string;
}

export interface FatLossMetabolismStep {
  step_number: number;
  stage_name_zh: string;
  stage_name_en: string;
  biochemical_enzymes: string[];
  endocrine_regulators: string;
  detailed_process_zh: string;
  inhibition_factors_zh: string;
  actionable_strategy_zh: string;
}

export interface BodyRecompCandidate {
  phenotype_zh: string;
  phenotype_en: string;
  physiological_basis_zh: string;
  calorie_strategy_zh: string;
  protein_requirement_zh: string;
  training_focus_zh: string;
  expected_timeline_zh: string;
}

export interface ObesityDrugReview {
  id: string;
  generic_name_zh: string;
  generic_name_en: string;
  brand_names: string[];
  drug_class: string;
  target_receptors: string[];
  administration: string; // e.g. 每週皮下注射一次 / 每日口服二次
  typical_dose: string;
  mechanism_detail_zh: string;
  primary_trial_name: string;
  primary_trial_duration: string;
  avg_weight_loss_pct: number; // e.g. 14.9
  placebo_weight_loss_pct: number; // e.g. 2.4
  trial_citation: string;
  fda_approval_year: number;
  tfda_approved: boolean;
  tfda_status_note: string;
  evidence_grade: EvidenceGrade;
  cardiovascular_benefit_zh?: string;
  common_adverse_effects: string[];
  serious_warnings: string[];
  contraindications: string[];
  muscle_loss_mitigation_zh: string;
  cessation_rebound_data_zh: string;
  approx_monthly_cost_twd: string;
  expert_review_summary: string;
  lead_reviewer_id: string;
}

export interface DietRegimenEvaluation {
  id: string;
  name_zh: string;
  name_en: string;
  alias?: string;
  macro_distribution: {
    carbs_pct: string;
    protein_pct: string;
    fat_pct: string;
  };
  evidence_grade: EvidenceGrade;
  radar_scores: {
    weight_loss_speed: number;    // 1-10
    muscle_preservation: number;   // 1-10
    cardio_metabolic: number;      // 1-10
    adherence_feasibility: number; // 1-10
    micronutrient_safety: number;  // 1-10
  };
  biochemical_mechanism_zh: string;
  clinical_benefits: string[];
  risks_and_pitfalls: string[];
  suitable_populations: string[];
  contraindicated_populations: string[];
  expert_verdict_zh: string;
  lead_reviewer_id: string;
}

export interface ObesityMechanismTopic {
  id: string;
  title_zh: string;
  title_en: string;
  badge: string;
  lead_reviewer_id: string;
  evidence_grade: EvidenceGrade;
  one_liner: string;
  physiological_mechanism_zh: string;
  clinical_relevance_zh: string;
  common_misconception_zh: string;
  molecular_targets: string[];
}

export interface BariatricSurgeryOption {
  id: string;
  name_zh: string;
  name_en: string;
  procedure_type: 'RESTRICTIVE' | 'MALABSORPTIVE' | 'COMBINED';
  anatomical_mechanism_zh: string;
  neuroendocrine_impact_zh: string;
  avg_excess_weight_loss_pct: string;
  t2d_remission_rate_pct: string;
  nih_indication_zh: string;
  perioperative_risks: string[];
  long_term_nutritional_deficits: string[];
  revisional_surgery_rate: string;
  expert_verdict: string;
}

export interface ObesityMythItem {
  id: string;
  myth_claim: string;
  scientific_reality: string;
  biochemical_why: string;
  actionable_correction: string;
  danger_level: 'LOW' | 'MEDIUM' | 'HIGH';
  evidence_grade: EvidenceGrade;
}

export interface EossStage {
  stage: number; // 0, 1, 2, 3, 4
  title_zh: string;
  medical_definition_zh: string;
  mental_functional_status_zh: string;
  recommended_clinical_action_zh: string;
  intensity_badge: string;
}

// ── Longevity & Geroscience Hub Types (抗老化與長壽醫學專區) ──
export type LongevitySubTab =
  | 'OVERVIEW'
  | 'HALLMARKS'
  | 'EPIGENETIC_CLOCKS'
  | 'PHARMACOTHERAPY'
  | 'HORMESIS'
  | 'SIMULATOR'
  | 'BEHAVIOR_AND_QUIZ'
  | 'ATLAS';

export interface AgingHallmark {
  id: string;
  number: number;
  title_zh: string;
  title_en: string;
  category: 'PRIMARY' | 'ANTAGONISTIC' | 'INTEGRATIVE';
  summary_zh: string;
  molecular_cascade_zh: string;
  hallmark_markers: string[];
  interventions_zh: string[];
  evidence_grade: EvidenceGrade;
  lead_reviewer_id: string;
}

export interface EpigeneticClockModel {
  id: string;
  name_zh: string;
  generation: '1ST_GEN' | '2ND_GEN' | '3RD_GEN';
  developer: string;
  year: number;
  training_target: string;
  cpg_sites_count: number;
  clinical_utility_zh: string;
  key_biomarkers: string[];
  evidence_grade: EvidenceGrade;
}

export interface LongevityCompound {
  id: string;
  name_zh: string;
  name_en: string;
  compound_class: string;
  primary_mechanism_zh: string;
  itp_max_lifespan_extension_pct: string;
  human_clinical_stage: string;
  evidence_grade: EvidenceGrade;
  radar_scores: {
    human_evidence: number;      // 1-10
    lifespan_potential: number;  // 1-10
    safety_profile: number;      // 1-10
    accessibility: number;       // 1-10
    biomarker_impact: number;    // 1-10
  };
  optimal_dosing_protocol: string;
  contraindications_and_risks: string[];
  lead_reviewer_id: string;
}

export interface HormesisProtocol {
  id: string;
  modality_zh: string;
  modality_en: string;
  biological_target: string;
  effective_dose: string;
  frequency_per_week: string;
  clinical_evidence_summary: string;
  cellular_mechanism_zh: string;
  contraindications: string[];
  biomarker_endpoints: string[];
  lead_reviewer_id: string;
}

export interface LongevityQuizItem {
  id: string;
  question_zh: string;
  options_zh: string[];
  correct_index: number;
  clinical_pearl_zh: string;
  remedy_tab: LongevitySubTab;
}

// ── Cardiometabolic Medicine Types (心血代謝專科總樞紐) ──
export type CardiometabolicSubTab =
  | 'OVERVIEW'
  | 'THREE_HIGHS'
  | 'LIPIDS_APOB'
  | 'BP_722'
  | 'COLD_WEATHER'
  | 'ATHERO_CAC'
  | 'METSYN_CKM'
  | 'CALCULATORS';

export interface AtherosclerosisStage {
  stage_number: number;
  name_zh: string;
  name_en: string;
  pathophysiological_mechanism_zh: string;
  clinical_manifestation_zh: string;
  biomarkers_zh: string[];
  imaging_features: string;
  oxford_level_1a_interventions_zh: string[];
}

export interface LipidBiomarkerProfile {
  id: string;
  name_zh: string;
  name_en: string;
  optimal_target_zh: string;
  high_risk_threshold_zh: string;
  unit: string;
  atherogenic_role_zh: string;
  clinical_superiority_zh: string;
  evidence_grade: EvidenceGrade;
}

export interface CacStratification {
  agatston_score_range: string;
  risk_category_zh: string;
  ten_year_ascvd_risk_zh: string;
  statin_recommendation_zh: string;
  lifestyle_and_followup_zh: string;
  clinical_pearl_zh: string;
}

export interface CkmStageInfo {
  stage: 0 | 1 | 2 | 3 | 4;
  title_zh: string;
  subtitle_zh: string;
  criteria_zh: string[];
  primary_goals_zh: string[];
  pharmacological_options_zh: string[];
}

// ── Advanced Sleep Medicine Types (睡眠修復總樞紐) ──
export type SleepSubTab =
  | 'OVERVIEW'
  | 'GLYMPHATIC'
  | 'CAFFEINE_SIM'
  | 'CBTI_CALC'
  | 'OSA_SCREEN'
  | 'CIRCADIAN'
  | 'ATLAS';

export interface CaffeineMetabolismOutput {
  initialDoseMg: number;
  hoursElapsed: number;
  residualCaffeineMg: number;
  adenosineReceptorOccupancyPct: number;
  slowWaveSleepDeficitMinutes: number;
  sleepLatencyDelayMinutes: number;
  cyp1a2Speed: 'FAST' | 'AVERAGE' | 'SLOW';
  clinicalRecommendation: string;
}

export interface CbtiCalculationResult {
  timeInBedMinutes: number;
  totalSleepTimeMinutes: number;
  sleepEfficiencyPct: number;
  clinicalCategory: 'POOR' | 'SUBOPTIMAL' | 'OPTIMAL';
  recommendedWindowAdjustmentMinutes: number;
  cbtiActionDirective: string;
}

export interface StopBangQuestion {
  id: string;
  letter: string;
  title_zh: string;
  description_zh: string;
  risk_weight: number;
}

