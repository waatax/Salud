import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEEP_SUPPLEMENTS,
  DRUG_NUTRIENT_INTERACTIONS,
  SUPPLEMENT_PILLAR_GUIDES,
  SUPPLEMENT_GOAL_META,
} from '../../data/supplementsDeepData';
import { parseHash, SUPPLEMENTS_TABS, PILLAR_TABS } from '../../config/routes';
import { buildSearchIndex, searchDocs } from '../../data/learning/searchIndex';
import { DISCOVERY_TOPICS, filterDiscoveryTopics } from '../../data/learning/discovery';
import { SUPPLEMENT_COUNT } from '../../config/version';
import { filterNutritionWiki, NUTRITION_WIKI_ENTRIES, NUTRITION_WIKI_FEATURED } from '../../data/nutritionWiki';
import { nutritionWikiHash } from '../../data/nutritionWikiTypes';
import { WL_HEALTH_SLIDE_INDEX } from '../../data/wlHealthTopics';
import { CLAIM_SECTIONS } from '../../data/healthClaimChecks';
import { HEALTH_TAKEAWAYS } from '../../data/healthTakeaways';

test('supplements (v7.1): database covers all 4 flagship pillars with unique IDs and rigorous citations', () => {
  assert.equal(DEEP_SUPPLEMENTS.length, SUPPLEMENT_COUNT, 'SUPPLEMENT_COUNT in version.ts must equal DEEP_SUPPLEMENTS.length');
  assert.ok(DEEP_SUPPLEMENTS.length >= 30, `expected >=30 supplements, got ${DEEP_SUPPLEMENTS.length}`);
  assert.equal(new Set(DEEP_SUPPLEMENTS.map((s) => s.id)).size, DEEP_SUPPLEMENTS.length, 'supplement IDs must be unique');
  assert.equal(
    new Set(DRUG_NUTRIENT_INTERACTIONS.map((d) => d.id)).size,
    DRUG_NUTRIENT_INTERACTIONS.length,
    'interaction IDs must be unique'
  );
  assert.ok(DRUG_NUTRIENT_INTERACTIONS.length >= 9, 'expected >=9 clinical drug-nutrient interactions');

  // Required core pillars: Amino Acids/Protein, Creatine/Sport, Vitamins/Minerals, Fiber/Prebiotics
  const requiredIds = [
    'SUP-WHEY',
    'SUP-EAA',
    'SUP-PLANT-PROTEIN',
    'SUP-CREATINE',
    'SUP-CAFFEINE',
    'SUP-BETA-ALANINE',
    'SUP-D3',
    'SUP-B12-FOLATE',
    'SUP-VITC',
    'SUP-MULTIVITAMIN',
    'SUP-MAGNESIUM',
    'SUP-IRON',
    'SUP-CALCIUM',
    'SUP-PSYLLIUM',
    'SUP-BETA-GLUCAN',
    'SUP-PHGG',
    'SUP-INULIN-GOS',
    'SUP-RESISTANT-STARCH',
    'SUP-OMEGA3',
  ];
  for (const id of requiredIds) {
    const item = DEEP_SUPPLEMENTS.find((s) => s.id === id);
    assert.ok(item, `missing required evidence-based supplement ${id}`);
    assert.ok(item.effect_summary_zh && item.effect_summary_zh.length >= 15, `${id} needs effect_summary_zh`);
    assert.ok(item.citations && item.citations.length >= 1, `${id} needs >=1 peer-reviewed citation`);
    for (const cite of item.citations) {
      assert.ok(cite.journal.length > 0 && cite.year >= 2005, `${id} citation metadata`);
      assert.ok(cite.finding_zh.length >= 10, `${id} citation finding_zh`);
      if (cite.url) assert.match(cite.url, /^https:\/\//, `${id} citation URL must be https`);
    }
  }

  // Pillar guides match real categories and goals are non-empty
  assert.equal(SUPPLEMENT_PILLAR_GUIDES.length, 4);
  // v8.2: 100% of supplements carry peer-reviewed citations and mechanisms
  for (const s of DEEP_SUPPLEMENTS) {
    assert.ok(s.citations && s.citations.length >= 1, `${s.id} must have >=1 peer-reviewed citation`);
    assert.ok(s.mechanism_zh && s.mechanism_zh.length >= 15, `${s.id} must explain physiological mechanism`);
  }
  for (const g of SUPPLEMENT_PILLAR_GUIDES) {
    assert.ok(
      DEEP_SUPPLEMENTS.some((s) => s.category === g.category),
      `pillar guide ${g.id} references empty category ${g.category}`
    );
  }
  for (const goal of SUPPLEMENT_GOAL_META) {
    assert.ok(
      DEEP_SUPPLEMENTS.some((s) => s.goals?.includes(goal.id)),
      `goal ${goal.id} has no matching supplements`
    );
  }
});

test('supplements & healthy diet (v7.1): deep category routes and site search resolve cleanly', () => {
  assert.ok(PILLAR_TABS.supplements && PILLAR_TABS.supplements.length >= 10);
  for (const tab of SUPPLEMENTS_TABS) {
    assert.deepEqual(parseHash(`supplements/${tab}`), {
      kind: 'pillar',
      pillar: 'supplements',
      sub: [tab],
    });
  }

  // Homepage discovery puts Healthy Diet #1 and Special Supplements #2
  assert.equal(DISCOVERY_TOPICS[0].id, 'diet');
  assert.equal(DISCOVERY_TOPICS[1].id, 'supplements');
  assert.ok(filterDiscoveryTopics('all', false, '肌酸').topics.some((t) => t.id === 'supplements'));

  // Search resolves everyday Traditional Chinese supplement queries directly to supplements
  const docs = buildSearchIndex();
  const topTargets = (q: string) => searchDocs(docs, q, 6).map((d) => d.target).join(' | ');
  for (const q of ['乳清蛋白', '胺基酸', '肌酸', '洋車前子', '纖維素', '維生素 D3', '維他命', '特別營養品']) {
    assert.match(topTargets(q), /supplements/, `search "${q}" should resolve to supplements, got: ${topTargets(q)}`);
  }
});

test('nutrition wiki: each of the 36 source slides and every wiki link resolve', () => {
  const ids = new Set(NUTRITION_WIKI_ENTRIES.map((entry) => entry.id));
  assert.equal(ids.size, NUTRITION_WIKI_ENTRIES.length);
  for (const id of NUTRITION_WIKI_FEATURED) assert.ok(ids.has(id), id);
  for (const item of DEEP_SUPPLEMENTS) assert.ok(ids.has(item.id.slice(4).toLowerCase()), item.id);

  const coveredPages = WL_HEALTH_SLIDE_INDEX.flatMap(({ pages, id }) => {
    const entry = NUTRITION_WIKI_ENTRIES.find((item) => item.id === id);
    assert.ok(entry, id);
    const [first, last = first] = pages.split('–').map(Number);
    return Array.from({ length: last - first + 1 }, (_, index) => {
      const number = first + index;
      assert.ok(entry.slides?.includes(number), id + ' page ' + number);
      return number;
    });
  });
  assert.deepEqual(coveredPages, Array.from({ length: 36 }, (_, index) => index + 1));

  for (const entry of NUTRITION_WIKI_ENTRIES) {
    assert.deepEqual(parseHash(nutritionWikiHash(entry.id)), {
      kind: 'pillar', pillar: 'supplements', sub: ['wiki', entry.id],
    });
    for (const link of entry.related ?? []) {
      const route = parseHash(link.href);
      assert.ok(route, link.href);
      if (route.kind === 'pillar' && route.pillar === 'supplements' && route.sub?.[0] === 'wiki') {
        assert.ok(ids.has(route.sub[1]), link.href);
      }
    }
  }
});

test('nutrition wiki: ingredient aliases resolve locally and in site search', () => {
  const docs = buildSearchIndex();
  for (const [query, id] of [
    ['谷氨酰胺', 'glutamine'],
    ['水飛薊', 'milk-thistle'],
    ['康普茶', 'kombucha'],
    ['小綠人', 'health-food-label'],
    ['超慢跑', 'slow-jogging'],
  ]) {
    assert.ok(filterNutritionWiki(query, 'all').some((entry) => entry.id === id), query);
    assert.ok(searchDocs(docs, query, 8).some((doc) => doc.target === nutritionWikiHash(id)), query);
  }
  assert.deepEqual(filterNutritionWiki('水飛薊', 'performance'), []);
});

test('nutrition wiki: health claim checks share one layout, cite sources and are searchable', () => {
  const claims = NUTRITION_WIKI_ENTRIES.filter((entry) => entry.category === 'claims');
  assert.equal(claims.length, 13);
  const allowed = new Set<string>(CLAIM_SECTIONS);
  for (const entry of claims) {
    assert.match(entry.status, /^查核/, entry.id + ' status names the verdict');
    assert.ok(entry.sources.length >= 2, entry.id + ' needs >=2 sources');
    for (const source of entry.sources) {
      assert.match(source.href, /^https:\/\//, entry.id + ' ' + source.href);
      assert.doesNotMatch(source.href, /[?&]term=/, entry.id + ' cites a search page instead of a source');
    }
    if (entry.id === 'claim-check-guide') continue;
    const headings = entry.sections.map((section) => section.heading);
    assert.equal(headings[0], '轉傳說法', entry.id);
    assert.equal(headings[1], '證據怎麼說', entry.id);
    assert.ok(headings.every((heading) => allowed.has(heading)), entry.id + ' ' + headings.join('/'));
    assert.ok(entry.related?.some((link) => link.href === '#' + nutritionWikiHash('claim-check-guide')), entry.id);
  }
  const guide = claims.find((entry) => entry.id === 'claim-check-guide');
  assert.equal(guide?.table?.rows.length, 20);
  assert.ok(guide?.table?.rows.every((row) => row.length === guide.table?.columns.length));
  for (const takeaway of HEALTH_TAKEAWAYS) {
    assert.notEqual(takeaway.category, 'claims');
    assert.ok(takeaway.sources.length >= 2, takeaway.id);
    assert.ok(guide?.related?.some((link) => link.href === '#' + nutritionWikiHash(takeaway.id)), takeaway.id);
  }

  const docs = buildSearchIndex();
  for (const [query, id] of [
    ['伊維菌素', 'ivermectin-covid'],
    ['年年春', 'glyphosate'],
    ['巴拉刈', 'diquat'],
    ['紅棕櫚油', 'cooking-oils'],
    ['小腿圍', 'sarcopenia-screen'],
    ['塑膠微粒', 'microplastics'],
    ['過度醫療', 'ask-your-doctor'],
  ]) {
    assert.ok(filterNutritionWiki(query, 'all').some((entry) => entry.id === id), query);
    assert.ok(searchDocs(docs, query, 8).some((doc) => doc.target === nutritionWikiHash(id)), query);
  }
});
