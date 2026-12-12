import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseMarketIndex, marketInstallTarget } from '@deepseek-ai/dsh-plugin-market-index';

const url = 'https://raw.githubusercontent.com/X1039538408/dsh-plugins/main/market.json';
const raw = JSON.parse(readFileSync('market.json', 'utf8'));
const { plugins } = parseMarketIndex(raw, url);
assert.equal(plugins.length, raw.plugins.length);
for (const p of plugins) {
  const original = raw.plugins.find(x => x.name === p.name);
  assert.equal(p.versions.length, original.versions.length);
  for (const v of p.versions) {
    const { source } = original.versions.find(x => x.version === v.version);
    const target = marketInstallTarget(p.name, v);
    assert.equal(target.spec, `git+${original.repository.url}.git#${source.commit}`);
    console.log(p.name, v.version, target.spec);
  }
}
