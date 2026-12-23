import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  assessColdBp,
  COLD_CONDITIONS,
  COLD_DAY,
  COLD_MYTHS,
  COLD_SOURCES,
  OTHER_DISEASES,
  TAIWAN_FACTS,
} from '../../data/coldWeatherData';
import { CARDIO_TABS, parseHash } from '../../config/routes';
import { getDepartment } from '../../data/clinical/full';
import { buildSearchIndex, searchDocs } from '../../data/learning/searchIndex';
import { ColdWeatherGuide } from '../../components/pillars/cardiometabolic/ColdWeatherGuide';

test('cold weather: symptoms always outrank the numbers', () => {
  assert.equal(assessColdBp({ symptoms: true })?.level, 'emergency');
  assert.equal(assessColdBp({ sys: 118, dia: 72, symptoms: true })?.level, 'emergency');
});

test('cold weather: blood pressure boundaries', () => {
  const level = (sys: number, dia: number) => assessColdBp({ sys, dia, symptoms: false })?.level;
  assert.equal(level(129, 79), 'ok');
  assert.equal(level(130, 79), 'high');
  assert.equal(level(129, 80), 'high');
  assert.equal(level(179, 119), 'high');
  assert.equal(level(180, 90), 'urgent');
  assert.equal(level(150, 120), 'urgent');
  assert.equal(level(90, 60), 'ok');
  assert.equal(level(89, 60), 'low');
});

test('cold weather: incomplete or impossible readings give no advice', () => {
  assert.equal(assessColdBp({ sys: 130, symptoms: false }), null);
  assert.equal(assessColdBp({ sys: 80, dia: 130, symptoms: false }), null);
  assert.equal(assessColdBp({ sys: 13, dia: 8, symptoms: false }), null);
});

test('cold weather: every claim block cites a source and links resolve', () => {
  const blocks = [...COLD_CONDITIONS, ...COLD_DAY, ...OTHER_DISEASES, ...COLD_MYTHS];
  for (const b of blocks) assert.ok(b.sources.length > 0);
  for (const f of TAIWAN_FACTS) assert.ok(COLD_SOURCES[f.source]);
  for (const s of Object.values(COLD_SOURCES)) assert.match(s.url, /^https:\/\//);
  assert.ok(CARDIO_TABS.includes('COLD_WEATHER'));
  for (const c of COLD_CONDITIONS) {
    assert.ok(parseHash(c.more.hash), `${c.id} → ${c.more.hash}`);
    const [page, a, b] = c.more.hash.split('/');
    if (page === 'cardiometabolic') assert.ok((CARDIO_TABS as readonly string[]).includes(a), c.more.hash);
    if (page === 'clinic') assert.ok(getDepartment(a)?.conditions.some((x) => x.id === b), c.more.hash);
  }
});

test('cold weather: page renders every section and names the emergency number first', () => {
  const html = renderToStaticMarkup(React.createElement(ColdWeatherGuide));
  assert.equal((html.match(/id="sec-cold-/g) ?? []).length, 7);
  assert.ok(html.indexOf('立刻撥 119') < html.indexOf('第 1 節'));
  for (const d of COLD_DAY) assert.ok(html.includes(d.title));
});

test('search: everyday cold-weather words find the chapter', () => {
  const docs = buildSearchIndex();
  for (const q of ['天氣冷', '寒流', '冬天 高血壓', '低溫 心臟病']) {
    const top = searchDocs(docs, q).slice(0, 5).map((d) => d.target);
    assert.ok(top.includes('cardiometabolic/COLD_WEATHER'), `${q} → ${top.join(', ')}`);
  }
});
