import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHash, PILLAR_TABS, SYSTEM_SECTIONS, DISCIPLINE_HASH } from '../../config/routes';
import { QUICK_TIP_SECTIONS, QUICK_TIPS_BY_KEY, ALL_QUICK_TIPS } from '../../data/learning/quickTips';
import { STARTER_WEEKS, ALL_STARTER_TASKS } from '../../data/learning/starterPlan';
import { ALL_ACTION_IDS, resolveTip } from '../../data/learning/tipIndex';
import { LEARNING_TRACKS, LEARNING_GOALS, ALL_LESSONS, getTrack } from '../../data/learning/tracks';
import { EVIDENCE_UPDATES, getUpdate } from '../../data/learning/evidenceUpdates';
import { LAB_METRICS, TAIWAN_SCREENINGS } from '../../data/learning/checkup';
import { GLOSSARY } from '../../data/learning/glossary';
import { buildSearchIndex, searchDocs } from '../../data/learning/searchIndex';
import { HUMAN_SYSTEMS } from '../../data/humanSystemsData';
import { ALL_CHAPTER_PAGES } from '../../data/chapters';
import { getDepartment } from '../../data/clinical/full';
import { SYMPTOMS } from '../../data/clinical/symptoms';
import { classifyBP, classifyBMI, classifyWHtR, classifyEGFR, classifyA1c, classifyFPG, countMetSyn } from '../../utils/labBands';
import { DISCOVERY_TOPICS, DISCOVERY_CATEGORIES, filterDiscoveryTopics } from '../../data/learning/discovery';

const PAGE_IDS = new Set(ALL_CHAPTER_PAGES.map((p) => p.id));
const SYSTEM_IDS = new Set(HUMAN_SYSTEMS.map((s) => s.id as string));

/** Resolve a hash all the way to a concrete destination, or explain why it is dead. */
function deadLinkReason(hash: string): string | null {
  const route = parseHash(hash);
  if (!route) return 'unparseable';
  switch (route.kind) {
    case 'learn': {
      if (!route.trackId) return null;
      if (route.trackId === 'mastery') {
        return route.lessonId && !['map', 'examples', 'recall', 'synthesis'].includes(route.lessonId)
          ? `unknown workshop section ${route.lessonId}` : null;
      }
      if (route.trackId === 'practice' || route.trackId === 'flashcards' || route.trackId === 'academy') {
        return route.lessonId ? `special learn view ${route.trackId} has no lesson ${route.lessonId}` : null;
      }
      const track = getTrack(route.trackId);
      if (!track) return `unknown track ${route.trackId}`;
      if (route.lessonId && !track.lessons.some((l) => l.id === route.lessonId)) return `unknown lesson ${route.lessonId}`;
      return null;
    }
    case 'chapter':
      return route.pageId && !PAGE_IDS.has(route.pageId) ? `unknown page ${route.pageId}` : null;
    case 'pillar': {
      const [a, b] = route.sub ?? [];
      if (route.pillar === 'systems') {
        if (a && !SYSTEM_IDS.has(a)) return `unknown system ${a}`;
        if (b && !(SYSTEM_SECTIONS as readonly string[]).includes(b)) return `unknown section ${b}`;
        return null;
      }
      if (route.pillar === 'updates') return a && !getUpdate(a) ? `unknown update ${a}` : null;
      if (route.pillar === 'home') return a && a !== 'plan' ? `unknown home anchor ${a}` : null;
      if (route.pillar === 'diet') return a && a !== 'patterns' ? `unknown diet view ${a}` : null;
      if (route.pillar === 'clinic') {
        if (!a) return null;
        if (a === 'by') return b === 'symptom' && route.sub?.[2] && !SYMPTOMS.some((s) => s.id === route.sub?.[2]) ? `unknown symptom ${route.sub?.[2]}` : null;
        const dept = getDepartment(a);
        if (!dept) return `unknown department ${a}`;
        return b && !dept.conditions.some((c) => c.id === b) ? `unknown condition ${a}/${b}` : null;
      }
      const tabs = PILLAR_TABS[route.pillar];
      if (a && !tabs) return `${route.pillar} has no tabs`;
      if (a && tabs && !tabs.includes(a)) return `unknown tab ${route.pillar}/${a}`;
      return null;
    }
    default:
      return null;
  }
}

test('routes: parseHash covers home, aliases, chapters and tabs', () => {
  assert.deepEqual(parseHash(''), { kind: 'pillar', pillar: 'home', sub: undefined });
  assert.deepEqual(parseHash('#running'), { kind: 'exercise', discipline: 'RUNNING' });
  assert.deepEqual(parseHash('exercise/table-tennis'), { kind: 'exercise', discipline: 'TABLE_TENNIS' });
  assert.deepEqual(parseHash('W/PAGE-W-03'), { kind: 'chapter', chapterId: 'W', pageId: 'PAGE-W-03' });
  assert.deepEqual(parseHash('about'), { kind: 'meta', view: 'about' });
  assert.deepEqual(parseHash('obesity/PHARMACOTHERAPY'), { kind: 'pillar', pillar: 'obesity', sub: ['PHARMACOTHERAPY'] });
  assert.deepEqual(parseHash('learn/mastery/recall'), { kind: 'learn', trackId: 'mastery', lessonId: 'recall' });
  assert.deepEqual(parseHash('learn/eat/L-EAT-02'), { kind: 'learn', trackId: 'eat', lessonId: 'L-EAT-02' });
  assert.equal(parseHash('no-such-page'), null);
});

test('learning: ids are unique across lessons, updates, labs and screenings', () => {
  const ids = [
    ...LEARNING_TRACKS.map((t) => t.id),
    ...ALL_LESSONS.map((l) => l.id),
    ...EVIDENCE_UPDATES.map((u) => u.id),
    ...LAB_METRICS.map((m) => m.id),
    ...TAIWAN_SCREENINGS.map((s) => s.id),
  ];
  assert.equal(new Set(ids).size, ids.length);
});

test('learning: every lesson is complete and its quiz is answerable', () => {
  for (const l of ALL_LESSONS) {
    assert.ok(l.key_points_zh.length >= 4, `${l.id} needs ≥4 knowledge points`);
    assert.ok(l.do_today_zh.length >= 1, `${l.id} needs an action`);
    assert.ok(l.deep_links.length >= 1, `${l.id} needs a deep link`);
    assert.ok(l.minutes > 0 && l.minutes <= 10, `${l.id} should be a short lesson`);
    if (l.quiz) {
      assert.ok(l.quiz.options_zh.length >= 3, `${l.id} quiz needs ≥3 options`);
      assert.ok(l.quiz.answer >= 0 && l.quiz.answer < l.quiz.options_zh.length, `${l.id} quiz answer out of range`);
    }
  }
});

test('learning: no dead links from lessons, goals, updates, labs, glossary or search', () => {
  const dead: string[] = [];
  const check = (from: string, hash: string) => {
    const why = deadLinkReason(hash);
    if (why) dead.push(`${from} → #${hash} (${why})`);
  };
  for (const l of ALL_LESSONS) {
    for (const source of l.sources ?? []) {
      assert.match(source.url, /^https:\/\//, `${l.id} reference URL`);
      assert.ok(source.title.trim().length > 0, `${l.id} reference title`);
    }
    l.deep_links.forEach((d) => check(l.id, d.hash));
    (l.update_ids ?? []).forEach((u) => assert.ok(getUpdate(u), `${l.id} cites missing update ${u}`));
  }
  for (const g of LEARNING_GOALS) check(g.id, `learn/${g.track_id}${g.lesson_id ? `/${g.lesson_id}` : ''}`);
  for (const topic of DISCOVERY_TOPICS) check(`home topic ${topic.id}`, topic.hash);
  for (const u of EVIDENCE_UPDATES) if (u.related_hash) check(u.id, u.related_hash);
  for (const m of LAB_METRICS) if (m.related_hash) check(m.id, m.related_hash);
  for (const g of GLOSSARY) if (g.related_hash) check(g.term, g.related_hash);
  for (const d of buildSearchIndex()) if (!d.target.startsWith('modal:')) check(d.id, d.target);
  assert.deepEqual(dead, []);
});

test('home discovery: every topic remains reachable through category filters and expansion', () => {
  assert.equal(new Set(DISCOVERY_TOPICS.map(t => t.id)).size, DISCOVERY_TOPICS.length);
  const seen = new Set<string>();
  for (const category of DISCOVERY_CATEGORIES.filter(c => c.id !== 'all')) {
    const result = filterDiscoveryTopics(category.id, true);
    assert.ok(result.topics.length > 0, category.label);
    assert.ok(result.topics.every(t => t.category === category.id), category.label);
    result.topics.forEach(t => seen.add(t.id));
  }
  assert.equal(seen.size, DISCOVERY_TOPICS.length);
  assert.equal(filterDiscoveryTopics('all', true).topics.length, DISCOVERY_TOPICS.length);
});

test('learning: evidence updates carry a source and a plain-language meaning', () => {
  for (const u of EVIDENCE_UPDATES) {
    assert.match(u.date, /^20\d\d-(0[1-9]|1[0-2])$/, `${u.id} date`);
    assert.match(u.url, /^https:\/\//, `${u.id} url`);
    assert.ok(u.what_it_means_zh.length > 20, `${u.id} needs a real "what it means"`);
  }
});

test('search: finds the obvious destination for common lay queries', () => {
  const docs = buildSearchIndex();
  const top = (q: string) => searchDocs(docs, q, 5).map((d) => d.title).join(' | ');
  assert.match(top('LDL'), /LDL/);
  assert.match(top('失眠'), /失眠/);
  assert.match(top('糖化血色素'), /糖化血色素/);
  assert.equal(searchDocs(docs, '   ').length, 0);
});

test('labBands: blood pressure uses the higher category of the two numbers', () => {
  assert.equal(classifyBP(118, 76)?.label_zh, '正常');
  assert.equal(classifyBP(124, 78)?.label_zh, '血壓偏高');
  assert.equal(classifyBP(128, 84)?.label_zh, '第 1 期高血壓範圍');
  assert.equal(classifyBP(142, 70)?.label_zh, '第 2 期高血壓範圍');
  assert.equal(classifyBP(182, 100)?.tone, 'bad');
  assert.equal(classifyBP(0, 80), null);
});

test('labBands: glucose, BMI rounding, WHtR, eGFR and metabolic syndrome', () => {
  assert.equal(classifyFPG(99)?.label_zh, '正常');
  assert.equal(classifyFPG(100)?.label_zh, '糖尿病前期範圍');
  assert.equal(classifyA1c(6.5)?.label_zh, '糖尿病範圍');
  // 78 kg / 1.70 m = 26.99 → displayed 27.0 → must be 肥胖, not 過重
  const bmi = classifyBMI(78, 170);
  assert.equal(bmi?.value, 27);
  assert.equal(bmi?.label_zh, '肥胖');
  assert.equal(classifyWHtR(85, 170)?.label_zh, '風險上升');
  assert.equal(classifyWHtR(84, 170)?.label_zh, '理想');
  assert.equal(classifyEGFR(59)?.label_zh, 'G3a 輕中度下降');
  assert.deepEqual(countMetSyn({ sex: 'F', waistCm: 82, sys: 128, dia: 86, fpg: 95 }), { met: 2, known: 3 });
  assert.deepEqual(countMetSyn({ sex: 'M', hdl: 42, tg: 160 }), { met: 1, known: 2 });
});

test('search: a title match outranks keyword-only matches', () => {
  const docs = buildSearchIndex();
  const [first] = searchDocs(docs, '脫水', 5);
  assert.match(first.title, /脫水/);
});

test('tips: every section is actionable, with at least one move and one eat tip', () => {
  for (const sec of QUICK_TIP_SECTIONS) {
    assert.ok(sec.tips.length >= 4 && sec.tips.length <= 5, `${sec.key} should have 4–5 tips`);
    assert.ok(sec.tips.some((t) => t.kind === 'move'), `${sec.key} needs a move tip`);
    assert.ok(sec.tips.some((t) => t.kind === 'eat'), `${sec.key} needs an eat tip`);
    for (const t of sec.tips) {
      assert.ok(t.how_zh.length >= 10 && t.why_zh.length >= 10, `${t.id} needs a concrete how and why`);
    }
    assert.equal(deadLinkReason(sec.hash), null, `${sec.key} hash #${sec.hash} is dead`);
  }
});

test('tips: every section the UI can request exists', () => {
  const required = [
    'home',
    'checkup',
    'updates',
    'diet',
    'diet:W',
    'diet:O',
    'diet:A',
    'supplements',
    'sleep',
    'mental',
    'cardiometabolic',
    'obesity',
    'longevity',
    'ultrahealth',
    'start',
    'glossary',
    ...LEARNING_TRACKS.map((t) => `learn:${t.id}`),
    ...HUMAN_SYSTEMS.map((s) => `systems:${s.id}`),
    ...Object.keys(DISCIPLINE_HASH).map((d) => `exercise:${d}`),
  ];
  for (const key of required) assert.ok(QUICK_TIPS_BY_KEY[key], `missing tip section ${key}`);
});

test('action plan: ids never collide across tips, starter tasks and lesson actions', () => {
  const lessonActions = ALL_LESSONS.reduce((n, l) => n + l.do_today_zh.length, 0);
  const expected = ALL_QUICK_TIPS.length + ALL_STARTER_TASKS.length + lessonActions;
  assert.equal(new Set(ALL_QUICK_TIPS.map((t) => t.id)).size, ALL_QUICK_TIPS.length);
  assert.equal(ALL_ACTION_IDS().length, expected);
  assert.ok(resolveTip('START-W1-1'));
  assert.ok(resolveTip('L-EAT-01#0'));
  assert.equal(STARTER_WEEKS.length, 4);
  assert.deepEqual(parseHash('start'), { kind: 'pillar', pillar: 'start', sub: undefined });
  assert.deepEqual(parseHash('home/plan'), { kind: 'pillar', pillar: 'home', sub: ['plan'] });
});

// ── v6.4 & v6.5: plain-language hub openings, sport primers, page titles, lesson ↔ table pairing ──
import { HUB_PRIMERS } from '../../data/hubPrimers';
import { SPORT_PRIMERS, SPORT_GOALS } from '../../data/sportPrimers';
import { PILLAR_NAV as PILLAR_NAV_FOR_TITLES } from '../../config/navigation';
import { pageTitle, SITE_TITLE } from '../../config/pageTitle';
import { LESSON_TABLE_KEY } from '../../components/learn/LessonReferenceTable';
import { STRENGTH_TOPICS } from '../../data/strengthData';
import {
  LEARNER_RANKS,
  TOTAL_KNOWLEDGE_POINTS,
  calculateLearnerGrowth,
  MEDICAL_DISCIPLINES,
  PRACTICE_SCENARIOS,
  MYTH_BLITZ_DECK,
  buildFeynmanShareText,
} from '../../data/learning/masteryAcademy';
import { SKILL_TREE_NODES } from '../../data/ultraHealthData';

test('hub primers: all 10 hubs have three takeaways each, and every starter link resolves', () => {
  assert.equal(Object.keys(HUB_PRIMERS).length, 10);
  for (const [key, primer] of Object.entries(HUB_PRIMERS)) {
    assert.equal(primer.takeaways.length, 3, key);
    for (const t of primer.takeaways) assert.ok(t.length >= 12 && t.length <= 90, `${key}: takeaway length (${t.length})`);
    assert.ok(primer.lead.length <= 110, `${key}: lead is one short paragraph`);
    for (const text of [primer.title, primer.lead, ...primer.takeaways]) {
      assert.ok(!/旗艦|總樞紐|最強|100%|！/.test(text), `${key}: hype wording in "${text}"`);
    }
    if (!primer.starter) continue;
    const route = parseHash(primer.starter.hash);
    assert.ok(route, `${key}: starter hash ${primer.starter.hash}`);
    if (route.kind === 'learn') {
      const lesson = ALL_LESSONS.find((l) => l.id === route.lessonId);
      assert.ok(lesson && lesson.track_id === route.trackId, `${key}: starter lesson exists in its track`);
      assert.equal(primer.starter.label, lesson.title_zh, `${key}: starter label matches the lesson title`);
    }
  }
});

test('sport primers: all 9 exercise disciplines have plain-language primers, beginner steps, safety tips and valid starter lessons', () => {
  const disciplines = Object.keys(DISCIPLINE_HASH);
  assert.equal(Object.keys(SPORT_PRIMERS).length, disciplines.length);
  for (const d of disciplines) {
    const primer = SPORT_PRIMERS[d as keyof typeof SPORT_PRIMERS];
    assert.ok(primer, `missing sport primer for ${d}`);
    assert.equal(primer.benefits_zh.length, 3, `${d}: needs 3 benefits`);
    assert.ok(primer.beginner_step_zh.length >= 15, `${d}: needs beginner step`);
    assert.ok(primer.injury_tip_zh.length >= 15, `${d}: needs injury tip`);
    const route = parseHash(primer.starter_lesson.hash);
    assert.ok(route && route.kind === 'learn', `${d}: starter lesson hash resolves`);
    const lesson = ALL_LESSONS.find((l) => l.id === route.lessonId);
    assert.ok(lesson, `${d}: starter lesson exists`);
    assert.equal(primer.starter_lesson.label, lesson.title_zh, `${d}: starter label matches lesson title`);
  }
  assert.ok(SPORT_GOALS.length >= 5);
  for (const g of SPORT_GOALS) {
    assert.equal(g.recommended.length, 3, g.id);
    for (const rec of g.recommended) {
      assert.ok(SPORT_PRIMERS[rec], `${g.id} recommends valid discipline ${rec}`);
    }
  }
  assert.deepEqual(parseHash('exercise/strength-training'), { kind: 'exercise', discipline: 'STRENGTH_TRAINING' });
  assert.deepEqual(parseHash('exercise/mobility-fascia'), { kind: 'exercise', discipline: 'MOBILITY_FASCIA' });
  assert.deepEqual(parseHash('ultrahealth/HABITS'), { kind: 'pillar', pillar: 'ultrahealth', sub: ['HABITS'] });
});

test('page titles name the page on screen', () => {
  assert.equal(pageTitle({ activePillar: 'home' }), SITE_TITLE);
  assert.ok(pageTitle({ activePillar: 'sleep' }).startsWith('睡眠｜'));
  assert.ok(pageTitle({ activePillar: 'learn', learnTrackId: 'eat', learnLessonId: 'L-EAT-02' }).startsWith('蛋白質'));
  assert.ok(pageTitle({ activePillar: 'exercise', exerciseSubTab: 'RUNNING' }).startsWith('跑步・運動'));
  assert.ok(pageTitle({ activePillar: 'exercise', exerciseSubTab: 'PHYSIOLOGY' }).startsWith('運動｜'));
  assert.ok(pageTitle({ activePillar: 'home', metaView: 'about' }).startsWith('關於 Salud'));
  for (const p of PILLAR_NAV_FOR_TITLES) assert.notEqual(pageTitle({ activePillar: p.id }), '', p.id);
});

test('lesson tables: remapped lessons point at an existing table, never at themselves', () => {
  const ids = new Set(ALL_LESSONS.map((l) => l.id));
  for (const [lessonId, key] of Object.entries(LESSON_TABLE_KEY)) {
    assert.ok(ids.has(lessonId), `${lessonId} is a real lesson`);
    assert.notEqual(key, lessonId);
  }
});

test('muscular endurance & max strength: L-MOVE-08, STR-08/09/10/11, glossary and search queries resolve', () => {
  const lesson = ALL_LESSONS.find((l) => l.id === 'L-MOVE-08');
  assert.ok(lesson, 'L-MOVE-08 exists');
  assert.match(lesson.title_zh, /最大肌力.*肌耐力/);
  assert.ok(lesson.sources?.some((s) => s.url.includes('monstertraining.com.tw')), 'L-MOVE-08 cites monstertraining.com.tw');

  const str08 = STRENGTH_TOPICS.find((t) => t.id === 'STR-08');
  const str09 = STRENGTH_TOPICS.find((t) => t.id === 'STR-09');
  const str10 = STRENGTH_TOPICS.find((t) => t.id === 'STR-10');
  const str11 = STRENGTH_TOPICS.find((t) => t.id === 'STR-11');
  assert.ok(str08 && str08.title_zh.includes('肌耐力'), 'STR-08 covers muscular endurance');
  assert.ok(str09 && str09.title_zh.includes('人體自然動作'), 'STR-09 covers natural movement & energy systems');
  assert.ok(str10 && str10.title_zh.includes('徒手肌耐力訓練力學'), 'STR-10 covers calisthenics progression ladder');
  assert.ok(str11 && str11.title_zh.includes('肌耐力臨床醫學效益'), 'STR-11 covers medical adaptations & recovery');

  assert.ok(GLOSSARY.some((g) => g.term === '肌耐力'), 'Glossary contains 肌耐力');
  assert.ok(GLOSSARY.some((g) => g.term === '最大肌力'), 'Glossary contains 最大肌力');
  assert.ok(GLOSSARY.some((g) => g.term === '橫紋肌溶解症'), 'Glossary contains 橫紋肌溶解症');
  assert.ok(GLOSSARY.some((g) => g.term === '徒手訓練'), 'Glossary contains 徒手訓練');
  assert.ok(GLOSSARY.some((g) => g.term === '肌激素'), 'Glossary contains 肌激素');

  const docs = buildSearchIndex();
  const topTargets = (q: string) => searchDocs(docs, q, 6).map((d) => d.target).join(' | ');
  assert.match(topTargets('肌耐力'), /learn\/move\/L-MOVE-08|exercise\/strength/);
  assert.match(topTargets('最大肌力'), /learn\/move\/L-MOVE-08|exercise\/strength/);
  assert.match(topTargets('怪獸訓練'), /exercise\/strength|learn\/move\/L-MOVE-08/);
  assert.match(topTargets('何立安'), /exercise\/strength|learn\/move\/L-MOVE-08/);
  assert.match(topTargets('徒手訓練'), /exercise\/strength/);
  assert.match(topTargets('橫紋肌溶解'), /exercise\/strength/);
});

test('masteryAcademy (v6.8): learner growth progression, 8 medical disciplines, 12 practice scenarios, 16 myth cards and 13 skill tree nodes', () => {
  // 1. Learner ranks & progression calculation
  assert.equal(LEARNER_RANKS.length, 5);
  assert.ok(TOTAL_KNOWLEDGE_POINTS >= 300, `expected >=300 knowledge points across 65 lessons, got ${TOTAL_KNOWLEDGE_POINTS}`);

  const novice = calculateLearnerGrowth(
    {
      completed: [],
      quiz: {},
      masteredPoints: [],
      completedScenarios: [],
      completedMyths: [],
      likedDisciplines: [],
    },
    0
  );
  assert.equal(novice.currentRank.level, 1);
  assert.equal(novice.xp, 0);
  assert.equal(novice.nextRank?.level, 2);

  const practitioner = calculateLearnerGrowth(
    {
      completed: ALL_LESSONS.slice(0, 35).map((l) => l.id),
      quiz: Object.fromEntries(ALL_LESSONS.slice(0, 25).map((l) => [l.id, true])),
      masteredPoints: Array.from({ length: 180 }, (_, i) => `pt-${i}`),
      completedScenarios: PRACTICE_SCENARIOS.map((s) => s.id),
      completedMyths: MYTH_BLITZ_DECK.map((m) => m.id),
      likedDisciplines: MEDICAL_DISCIPLINES.map((d) => d.id),
    },
    10
  );
  assert.equal(practitioner.currentRank.level, 5);
  assert.equal(practitioner.nextRank, null);
  assert.equal(practitioner.progressToNextPct, 100);

  // 2. 8 Medical Disciplines
  assert.equal(MEDICAL_DISCIPLINES.length, 8);
  assert.equal(new Set(MEDICAL_DISCIPLINES.map((d) => d.id)).size, 8);
  for (const d of MEDICAL_DISCIPLINES) {
    assert.equal(d.core_concepts_zh.length, 3, `${d.id} needs 3 core concepts`);
    assert.ok(d.starter_lessons.length >= 2, `${d.id} needs >=2 starter lessons`);
    for (const lessonId of d.starter_lessons) {
      assert.ok(ALL_LESSONS.some((l) => l.id === lessonId), `${d.id} starter lesson ${lessonId} is missing`);
    }
    assert.equal(deadLinkReason(d.lab_link.hash), null, `${d.id} lab_link ${d.lab_link.hash} is dead`);
  }

  // 3. 12 Practice Scenarios across all 8 tracks
  assert.equal(PRACTICE_SCENARIOS.length, 12);
  assert.equal(new Set(PRACTICE_SCENARIOS.map((s) => s.id)).size, 12);
  const scenarioTracks = new Set(PRACTICE_SCENARIOS.map((s) => s.track_id));
  for (const t of LEARNING_TRACKS) {
    assert.ok(scenarioTracks.has(t.id), `track ${t.id} should have at least one practice scenario`);
  }
  for (const sc of PRACTICE_SCENARIOS) {
    assert.equal(sc.choices.length, 3, `${sc.id} needs 3 choices`);
    assert.ok(sc.choices.some((c) => c.is_best), `${sc.id} needs a best choice`);
    assert.ok(ALL_LESSONS.some((l) => l.id === sc.lesson_id), `${sc.id} references valid lesson ${sc.lesson_id}`);
    assert.equal(deadLinkReason(sc.deep_hash), null, `${sc.id} deep_hash ${sc.deep_hash} is dead`);
  }

  // 4. 16 Myth Blitz cards & Feynman share card generator
  assert.equal(MYTH_BLITZ_DECK.length, 16);
  for (const m of MYTH_BLITZ_DECK) {
    assert.ok(ALL_LESSONS.some((l) => l.id === m.lesson_id), `${m.id} references valid lesson ${m.lesson_id}`);
    assert.ok(m.explain_zh.length >= 15, `${m.id} needs explanation`);
  }
  const feynman = buildFeynmanShareText('L-EAT-01');
  assert.ok(feynman, 'feynman share text exists for L-EAT-01');
  assert.match(feynman.full_copy_text, /一句話健康分享/);
  assert.match(feynman.full_copy_text, /我的餐盤/);

  // 5. Expanded Skill Tree (13 nodes) & page titles for practice/academy
  assert.equal(SKILL_TREE_NODES.length, 13);
  assert.ok(pageTitle({ activePillar: 'learn', learnTrackId: 'practice' }).startsWith('情境實戰與知識閃卡'));
  assert.ok(pageTitle({ activePillar: 'learn', learnTrackId: 'academy' }).startsWith('8 大醫學學科博覽館'));

  // 6. Search queries resolve to new practice & discipline views
  const docs = buildSearchIndex();
  const topTargets = (q: string) => searchDocs(docs, q, 6).map((d) => d.target).join(' | ');
  assert.match(topTargets('情境實戰'), /learn\/practice/);
  assert.match(topTargets('知識閃卡'), /learn\/flashcards/);
  assert.match(topTargets('醫學學科'), /learn\/academy/);
});

// ── v8.0 & v8.2: every home-page destination resolves, each shortcut finds something ──
import {
  HOME_FEATURED_LESSON_ID, HOME_INTENTS, HOME_MYTH_CARDS, HOME_PILLARS, HOME_QUICK_QUESTIONS, HOME_STARTERS,
} from '../../data/learning/homeGuide';

test('home guide: every pillar, goal step, starter, myth card and extra link resolves to a real page', () => {
  const dead: string[] = [];
  const check = (from: string, hash: string) => {
    const why = deadLinkReason(hash);
    if (why) dead.push(`${from} → #${hash} (${why})`);
  };
  for (const p of HOME_PILLARS) {
    check(`pillar ${p.id}`, p.hash);
    p.links.forEach((l) => check(`pillar ${p.id} · ${l.label}`, l.hash));
  }
  for (const intent of HOME_INTENTS) {
    intent.steps.forEach((s, i) => check(`goal ${intent.id} step ${i + 1}`, s.hash));
    intent.more.forEach((l) => check(`goal ${intent.id} · ${l.label}`, l.hash));
  }
  HOME_STARTERS.forEach((s) => check(`starter ${s.label}`, s.hash));
  HOME_MYTH_CARDS.forEach((m) => check(`myth ${m.id}`, m.hash));
  assert.deepEqual(dead, []);
});

test('home guide: healthy diet leads, ids are unique, myth deck is balanced and each goal has three steps', () => {
  assert.equal(HOME_PILLARS[0].id, 'diet', 'healthy diet is the first pillar');
  assert.equal(HOME_INTENTS[0].id, 'diet', 'healthy diet is the first goal');
  assert.ok(ALL_LESSONS.some((l) => l.id === HOME_FEATURED_LESSON_ID), 'featured lesson exists');
  assert.equal(new Set(HOME_PILLARS.map((p) => p.id)).size, HOME_PILLARS.length);
  assert.equal(new Set(HOME_INTENTS.map((i) => i.id)).size, HOME_INTENTS.length);
  assert.equal(HOME_MYTH_CARDS.length, 8);
  assert.equal(new Set(HOME_MYTH_CARDS.map((m) => m.id)).size, HOME_MYTH_CARDS.length);
  assert.ok(HOME_MYTH_CARDS.some((m) => m.isTrue) && HOME_MYTH_CARDS.some((m) => !m.isTrue), 'myth deck mixes true & false');
  for (const intent of HOME_INTENTS) {
    assert.equal(intent.steps.length, 3, intent.id);
    assert.ok(intent.tip.length >= 20 && intent.summary.length >= 20, `${intent.id} needs a real summary and tip`);
    // A goal's three steps should lead to three different places.
    assert.equal(new Set(intent.steps.map((s) => s.hash)).size, 3, `${intent.id} repeats a step`);
  }
  for (const p of HOME_PILLARS) assert.equal(new Set(p.links.map((l) => l.hash + l.label)).size, p.links.length, p.id);
});

test('home guide: every quick question returns search results', () => {
  const docs = buildSearchIndex();
  for (const q of HOME_QUICK_QUESTIONS) {
    assert.ok(searchDocs(docs, q.query, 6).length > 0, `quick question "${q.label}" (${q.query}) finds nothing`);
  }
});

test('v8.2 content prune & replenish: upgraded bottom-10% lessons, tips, glossary terms and landmark evidence updates', () => {
  const upgradedLessonIds = ['L-MOVE-04', 'L-MOVE-05', 'L-MOVE-06', 'L-REST-03', 'L-REST-05', 'L-EAT-07', 'L-BODY-06'];
  for (const id of upgradedLessonIds) {
    const lesson = ALL_LESSONS.find((l) => l.id === id);
    assert.ok(lesson, `missing upgraded lesson ${id}`);
    assert.ok(lesson.analogy_zh && lesson.analogy_zh.length >= 25, `${id} needs life analogy`);
    assert.ok(lesson.myth_zh && lesson.myth_zh.truth.length >= 30, `${id} needs myth buster`);
    assert.ok(lesson.see_doctor_zh && lesson.see_doctor_zh.length >= 2, `${id} needs clinical red flags`);
    assert.ok(lesson.sources && lesson.sources.length >= 2, `${id} needs >=2 verified sources`);
  }

  const upgradedTipIds = [
    'TIP-NER-3', 'TIP-REN-1', 'TIP-IMM-1', 'TIP-IMM-2', 'TIP-DIET-4', 'TIP-A-1',
    'TIP-EX-1', 'TIP-EX-4', 'TIP-RUN-2', 'TIP-RUN-3', 'TIP-CYC-3', 'TIP-CYC-4',
    'TIP-STR-3', 'TIP-MOB-1', 'TIP-MOB-3', 'TIP-MOB-4', 'TIP-TT-1', 'TIP-TT-3',
    'TIP-TT-4', 'TIP-PB-1', 'TIP-PB-2', 'TIP-PB-4', 'TIP-UH-1', 'TIP-UH-4',
  ];
  for (const id of upgradedTipIds) {
    const tip = ALL_QUICK_TIPS.find((x) => x.id === id);
    assert.ok(tip, `missing tip ${id}`);
    assert.ok(tip.how_zh.length + tip.why_zh.length >= 80, `${id} should be deeply enriched (${tip.how_zh.length + tip.why_zh.length} chars)`);
  }

  for (const updId of ['UPD-2024-COSMOS-COG', 'UPD-2024-RS-GUT', 'UPD-2024-CREATINE-COG']) {
    const upd = EVIDENCE_UPDATES.find((u) => u.id === updId);
    assert.ok(upd, `missing landmark update ${updId}`);
    assert.match(upd.url, /^https:\/\//);
    assert.ok((upd.numbers?.length ?? 0) >= 2, `${updId} needs concrete study metrics`);
  }

  const newGlossaryTerms = [
    '鐵蛋白 (Ferritin)', '胱抑素 C', '一水肌酸', '必需胺基酸 (EAA)',
    '短鏈脂肪酸 (SCFA)', '升糖負荷 (GL)', '低 FODMAP', '肌肽 (Carnosine)',
  ];
  for (const term of newGlossaryTerms) {
    const entry = GLOSSARY.find((g) => g.term === term);
    assert.ok(entry, `missing glossary term ${term}`);
    assert.ok(entry.related_hash, `${term} needs related_hash`);
    assert.equal(deadLinkReason(entry.related_hash), null, `${term} related_hash ${entry.related_hash} is dead`);
  }
});
