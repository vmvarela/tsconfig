import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('..', import.meta.url));
const base = JSON.parse(readFileSync(resolve(dir, 'tsconfig.base.json'), 'utf8'));

test('base config targets ES2024', () => {
  assert.equal(base.compilerOptions.target, 'ES2024');
});

test('base config uses NodeNext module', () => {
  assert.equal(base.compilerOptions.module, 'NodeNext');
});

test('base config does not set rootDir or outDir', () => {
  assert.equal(base.compilerOptions.rootDir, undefined);
  assert.equal(base.compilerOptions.outDir, undefined);
});

test('base config is strict', () => {
  assert.equal(base.compilerOptions.strict, true);
});
