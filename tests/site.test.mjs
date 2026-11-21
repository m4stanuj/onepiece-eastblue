import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('the page loads its local assets in order and allows zoom', () => {
  const html = source('index.html');
  const scripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map(result => result[1]);
  assert.deepEqual(scripts, ['data.js', 'app.js']);
  assert.match(html, /rel="stylesheet" href="styles\.css"/);
  assert.ok(source('styles.css').length);
  assert.doesNotMatch(html, /user-scalable=no|maximum-scale=1\b/i);
});

test('data and app parse in the same classic-script scope', () => {
  assert.doesNotThrow(() => new vm.Script(`${source('data.js')}\n${source('app.js')}`));
});
