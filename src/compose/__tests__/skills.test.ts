import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  assessChairStand, assessFever, assessGlucose, BODY_MAP, CHAIR_STAND_NORMS, SKILL_GROUPS, SKILL_SOURCES, SKILLS, weeklyListeningMinutes,
} from '../../data/skills';
import { EMERGENCY_SIGNS } from '../../data/skills/emergencySigns';
import { parseHash, PILLAR_TABS, SKILL_IDS } from '../../config/routes';
import { SYSTEM_SECTIONS } from '../../config/routes';
import { HUMAN_SYSTEMS } from '../../data/humanSystemsData';
import { findLesson } from '../../data/learning/tracks';
import { buildSearchIndex, searchDocs } from '../../data/learning/searchIndex';
import { BodyMap, SkillDrawing, SkillFigure } from '../../components/skills/SkillFigures';
import { medCardHtml, phaseAt, SkillToolView, GuidedTimer } from '../../components/skills/SkillTools';
import { SkillsHub } from '../../components/skills/SkillsHub';
import { daysSince, skillStatus } from '../../hooks/useSkillLog';

const h = React.createElement;

function linkProblem(hash: string): string | null {
  const route = parseHash(hash);
  if (!route) return 'unroutable';
  if (route.kind === 'learn') return route.lessonId && !findLesson(route.lessonId) ? 'no lesson' : null;
  if (route.kind !== 'pillar') return null;
  const [a, b] = route.sub ?? [];
  if (route.pillar === 'clinic') return null;
  if (route.pillar === 'systems') {
    if (a && !HUMAN_SYSTEMS.some((s) => s.id === a)) return 'no system';
    return b && !(SYSTEM_SECTIONS as readonly string[]).includes(b) ? 'no section' : null;
  }
  return a && !PILLAR_TABS[route.pillar]?.includes(a) ? `no tab ${a}` : null;
}

test('skills: every skill is complete, sourced and routable', () => {
  assert.deepEqual(SKILLS.map((s) => s.id), [...SKILL_IDS]);
  for (const s of SKILLS) {
    assert.equal(s.parts.length, 5, `${s.id} parts`);
    assert.ok(s.steps.length >= 5, `${s.id} steps`);
    assert.ok(s.mistakes.length >= 4, `${s.id} mistakes`);
    assert.ok(s.flags.length >= 3, `${s.id} flags`);
    assert.ok(s.sources.length > 0 && s.caveat, `${s.id} sources`);
    assert.ok(s.quiz.answer >= 0 && s.quiz.answer < s.quiz.options.length, `${s.id} quiz`);
    for (const row of s.table.rows) assert.equal(row.length, s.table.head.length, `${s.id} table row ${row[0]}`);
    for (const list of [s.steps.map((x) => x.title), s.mistakes.map((x) => x.wrong), s.flags, s.parts.map((x) => x.name)]) {
      assert.equal(new Set(list).size, list.length, `${s.id} has duplicate keys`);
    }
    for (const r of s.related) assert.equal(linkProblem(r.hash), null, `${s.id} → ${r.hash}`);
    if (s.timer) for (const p of s.timer.phases) assert.ok(p.seconds > 0);
    assert.ok(SKILL_GROUPS.some((g) => g.id === s.group));
  }
  assert.ok(SKILLS.filter((s) => s.group === 'emergency').every((s) => s.emergency?.includes('119')));
  const used = new Set(SKILLS.flatMap((s) => s.sources));
  for (const [id, src] of Object.entries(SKILL_SOURCES)) {
    assert.match(src.url, /^https:\/\//);
    assert.ok(used.has(id as keyof typeof SKILL_SOURCES), `${id} is listed but never cited`);
  }
});

test('skills: figures draw five markers inside the frame', () => {
  for (const s of SKILLS) {
    const svg = renderToStaticMarkup(h(SkillDrawing, { id: s.id }));
    const marks = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"/g)];
    assert.equal(marks.length, 5, s.id);
    for (const [, x, y] of marks) assert.ok(Number(x) >= 12 && Number(x) <= 348 && Number(y) >= 12 && Number(y) <= 278, `${s.id} marker ${x},${y}`);
    assert.ok(!/NaN|undefined/.test(svg), s.id);
    const html = renderToStaticMarkup(h(SkillFigure, { skill: s }));
    for (const p of s.parts) assert.ok(html.includes(p.name), `${s.id} legend ${p.name}`);
  }
  const map = renderToStaticMarkup(h(BodyMap));
  for (const m of BODY_MAP) assert.ok(map.includes(`href="#skills/${m.skill}"`));
});

test('skills: every page renders, and first aid shows 119 before the steps', () => {
  const g = globalThis as { window?: unknown };
  const before = g.window;
  try {
    for (const s of SKILLS) {
      g.window = { location: { hash: `#skills/${s.id}` } };
      const html = renderToStaticMarkup(h(SkillsHub));
      assert.ok(html.includes(s.title) && html.includes('證據來源與限制'), s.id);
      if (s.emergency) assert.ok(html.indexOf('tel:119') > 0 && html.indexOf('tel:119') < html.indexOf('sec-sk-steps'), s.id);
      if (s.tool) assert.ok(renderToStaticMarkup(h(SkillToolView, { tool: s.tool })).length > 100);
      if (s.timer) assert.ok(renderToStaticMarkup(h(GuidedTimer, { timer: s.timer })).includes(s.timer.phases[0].label));
    }
    g.window = { location: { hash: '#skills' } };
    const landing = renderToStaticMarkup(h(SkillsHub));
    for (const s of SKILLS) assert.ok(landing.includes(`href="#skills/${s.id}"`), s.id);
  } finally {
    if (before === undefined) delete g.window; else g.window = before;
  }
});

test('skills: chair stand follows the CDC table and never guesses outside it', () => {
  for (const r of CHAIR_STAND_NORMS) {
    for (const sex of ['male', 'female'] as const) {
      assert.equal(assessChairStand(r.from, sex, r[sex] - 1)?.tone, 'warn');
      assert.equal(assessChairStand(r.to, sex, r[sex])?.tone, 'tip');
    }
  }
  assert.equal(assessChairStand(40, 'male', 20)?.tone, 'info');
  assert.equal(assessChairStand(undefined, 'male', 20), null);
  // The page table and the calculator must agree.
  const rows = SKILLS.find((s) => s.id === 'fitness')!.table.rows;
  rows.forEach((row, i) => assert.deepEqual([parseInt(row[1]), parseInt(row[2])], [CHAIR_STAND_NORMS[i].male, CHAIR_STAND_NORMS[i].female]));
});

test('skills: glucose and fever tools put danger first', () => {
  assert.equal(assessGlucose(undefined, false)?.tone, 'danger');
  assert.equal(assessGlucose(100, false)?.tone, 'danger');
  assert.equal(assessGlucose(53, true)?.tone, 'danger');
  assert.equal(assessGlucose(54, true)?.tone, 'warn');
  assert.equal(assessGlucose(69, true)?.tone, 'warn');
  assert.equal(assessGlucose(70, true)?.tone, 'info');
  assert.equal(assessGlucose(undefined, true), null);
  assert.equal(assessFever('adult', undefined, true)?.tone, 'danger');
  assert.equal(assessFever('u3m', 38, false)?.tone, 'danger');
  assert.equal(assessFever('u3m', 37.9, false)?.tone, 'tip');
  assert.equal(assessFever('m3to6', 38.9, false)?.tone, 'info');
  assert.equal(assessFever('m3to6', 39, false)?.tone, 'danger');
  assert.equal(assessFever('adult', 34.5, false)?.tone, 'warn');
  assert.equal(assessFever('child', 385, false), null);
});

test('skills: listening limit matches the WHO examples', () => {
  assert.equal(weeklyListeningMinutes(80), 2400);
  assert.ok(Math.abs(weeklyListeningMinutes(85) - 750) < 15);
  assert.ok(Math.abs(weeklyListeningMinutes(90) - 240) < 5);
  assert.ok(Math.abs(weeklyListeningMinutes(100) - 20) < 5);
});

test('skills: timer phases, practice reminders and printed card', () => {
  const phases = [{ label: 'a', seconds: 5 }, { label: 'b', seconds: 10 }];
  assert.deepEqual(phaseAt(phases, 0), { index: 0, left: 5 });
  assert.deepEqual(phaseAt(phases, 5), { index: 1, left: 10 });
  assert.deepEqual(phaseAt(phases, 15), { index: 2, left: 0 });
  assert.equal(daysSince('2026-12-31', '2027-01-02'), 2);
  assert.equal(skillStatus(undefined, 30), 'new');
  assert.equal(skillStatus('2026-12-01', 30, '2026-12-30'), 'fresh');
  assert.equal(skillStatus('2026-12-01', 30, '2026-12-31'), 'due');
  const card = medCardHtml({ meds: '<img src=x onerror=alert(1)>' }, '2026/12/23');
  assert.ok(!card.includes('<img') && card.includes('&lt;img'));
});

test('emergency dialog: the commonest threats come first and links resolve', () => {
  assert.match(EMERGENCY_SIGNS[0].sign, /沒有正常呼吸/);
  assert.ok(EMERGENCY_SIGNS.some((s) => /臉歪/.test(s.sign)) && EMERGENCY_SIGNS.some((s) => /胸口/.test(s.sign)));
  for (const s of EMERGENCY_SIGNS) if (s.hash) assert.equal(linkProblem(s.hash), null, s.hash);
});

test('search: everyday words find the right skill', () => {
  const docs = buildSearchIndex();
  const cases: [string, string][] = [
    ['CPR', 'cpr'], ['噎到', 'choking'], ['流鼻血', 'bleeding'], ['燙傷', 'burn'], ['中暑', 'heat'], ['抽搐', 'seizure'], ['牙線', 'teeth'],
    ['阿姆斯勒', 'eye'], ['耳垢', 'ear'], ['黑色素瘤', 'skin'], ['漏尿', 'pelvic'], ['洗手', 'hands'], ['過期藥', 'medicine'], ['吸入器', 'inhaler'], ['低血糖', 'glucose'], ['單腳站', 'fitness'],
  ];
  for (const [q, id] of cases) {
    const top = searchDocs(docs, q).slice(0, 8).map((d) => d.target);
    assert.ok(top.includes(`skills/${id}`), `${q} → ${top.join(', ')}`);
  }
});
