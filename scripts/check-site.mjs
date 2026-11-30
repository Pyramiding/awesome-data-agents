import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML IDs');
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const link = match[1];
  if (/^https?:\/\//.test(link)) continue;
  if (link.startsWith('#')) { assert(ids.includes(link.slice(1)), 'Missing anchor ' + link); continue; }
  assert(fs.existsSync(path.resolve(root, link.split(/[?#]/)[0])), 'Missing asset ' + link);
}
for (const file of ['assets/catalog.js', 'assets/app.js', 'assets/theme.js']) {
  const checked = spawnSync(process.execPath, ['--check', path.join(root, file)], { encoding: 'utf8' });
  assert.equal(checked.status, 0, checked.stderr);
}
const app = fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8');
const versions = [...html.matchAll(/(?:href|src)="\.\/assets\/[^"?]+\?v=([^"&]+)"/g)].map(m => m[1]);
const moduleVersion = app.match(/from '\.\/catalog\.js\?v=([^']+)'/)?.[1];
assert(versions.length >= 3 && new Set([...versions, moduleVersion]).size === 1, 'Entry assets and module imports must share one cache version');
for (const match of app.matchAll(/\$\('([^']+)'\)/g)) assert(ids.includes(match[1]), 'Missing application element ' + match[1]);
assert(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'Keep executable scripts in local files');
assert(html.includes('script-src \'self\''), 'Missing script policy');
assert(fs.existsSync(path.join(root, '.nojekyll')), 'Missing static Pages marker');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'resources.json'), 'utf8'));
for (const { id, paper } of catalog.resources) {
  if (!paper?.report_url) continue;
  const report = /^https:\/\/github\.com\/Pyramiding\/awesome-data-agents\/blob\/main\/(reproductions\/[a-z0-9-]+\.md)$/.exec(paper.report_url)?.[1];
  assert(report && fs.existsSync(path.join(root, report)), 'Missing local run report for ' + id);
}
console.log('Site checks passed: assets, anchors, unique IDs, module syntax and static Pages entry.');
