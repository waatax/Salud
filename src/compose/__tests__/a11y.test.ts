import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'fs';
import * as path from 'path';
import { pressable } from '../../utils/pressable';

function key(k: string, nested = false) {
  const self = {};
  let prevented = false;
  return {
    event: { key: k, target: nested ? {} : self, currentTarget: self, preventDefault: () => { prevented = true; } },
    wasPrevented: () => prevented,
  };
}

test('pressable: Enter and Space activate, other keys and nested controls do not', () => {
  let presses = 0;
  const props = pressable(() => { presses += 1; }, true);
  assert.equal(props.role, 'button');
  assert.equal(props.tabIndex, 0);
  assert.equal(props['aria-pressed'], true);

  for (const k of ['Enter', ' ']) {
    const e = key(k);
    props.onKeyDown(e.event as never);
    assert.ok(e.wasPrevented(), `${JSON.stringify(k)} should not scroll the page`);
  }
  assert.equal(presses, 2);

  props.onKeyDown(key('a').event as never);
  props.onKeyDown(key('Enter', true).event as never);
  assert.equal(presses, 2, 'letters and keys inside a nested control are ignored');
});

function collect(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? collect(file) : file.endsWith('.tsx') ? [file] : [];
  });
}

test('a11y: no click-only <div> — cards use <button>, <a> or pressable()', () => {
  // A <div> whose first props are (key and) onClick, with no role: unreachable by keyboard.
  const clickOnlyDiv = /<div\s+(key=\{[^}]*\}\s+)?onClick=/g;
  const offenders: string[] = [];
  for (const file of collect(path.resolve('src/components'))) {
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.matchAll(clickOnlyDiv)) {
      const line = text.slice(0, match.index).split('\n').length;
      const tag = text.slice(match.index, text.indexOf('>', match.index));
      // Backdrops close a dialog that already has a keyboard path (Escape / close button).
      if (/inset-0|backdrop|role=/.test(tag)) continue;
      offenders.push(`${path.relative(process.cwd(), file).replace(/\\/g, '/')}:${line}`);
    }
  }
  assert.deepEqual(offenders, []);
});
