import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const data = JSON.parse(fs.readFileSync(new URL('../../resources.json', import.meta.url), 'utf8'));
const total = data.resources.length;
const cards = page => page.locator('.resource-card');
async function load(page, query = '') {
  await page.goto('./' + query);
  await expect(page.locator('#stat-total')).toHaveText(String(total));
}

async function applyFacets(page, facets) {
  const mobile = await page.locator('#filters-open').isVisible();
  if (mobile) {
    await page.locator('#filters-open').click();
    const ids = { section: 'mobile-section', topic: 'mobile-topic', lang: 'mobile-language', status: 'mobile-status', tag: 'mobile-tag', sort: 'mobile-sort' };
    for (const [key, value] of Object.entries(facets)) await page.locator('#' + ids[key]).selectOption(value);
    await page.locator('#filters-apply').click();
  } else {
    for (const [key, value] of Object.entries(facets)) {
      if (key === 'section') await page.locator('button.category-button[data-section="' + value + '"]').click();
      else if (key === 'topic') await page.locator('button[data-topic="' + value + '"]').click();
      else await page.locator('#' + ({ lang: 'language', tag: 'tag-filter' }[key] || key)).selectOption(value);
    }
  }
}

test.beforeEach(async ({ page }) => {
  page.on('pageerror', error => { throw error; });
});

test('coordination guide preserves tool filters and opens both offline checks', async ({ page }) => {
  await load(page);
  await page.getByRole('link', { name: '多智能体协作、任务规划与工具调用' }).click();
  const guide = page.locator('#coordination-guide');
  await expect(guide).toBeVisible();
  await expect(page.locator('#training-guide')).toBeHidden();
  await expect(guide.getByRole('link', { name: '专题导读' })).toHaveAttribute('href', /AGENT_COORDINATION\.md$/);
  await expect(guide.getByRole('link', { name: '工具消融与顺序实测' })).toHaveAttribute('href', /agent-coordination\.md$/);
  for (const [name, tag] of [['多智能体', 'multi-agent'], ['任务规划', 'task-planning'], ['工具调用', 'tool-use']]) {
    await guide.getByRole('button', { name }).click();
    expect(new URL(page.url()).searchParams.get('tag')).toBe(tag);
    const count = data.resources.filter(r => r.tags.includes(tag)).length;
    await expect(page.locator('#results-heading strong')).toHaveText(String(count));
  }
  for (const [type, id] of [['evaluation', 'analyst-agent-tool-ablations'], ['architecture', 'databricks-genie-tabpfn-workflow']]) {
    await load(page, '?batch=2026-12-25-agent-coordination&topic=coordination&tag=tool-use&type=' + type + '#library');
    await page.reload();
    await expect(guide.getByRole('button', { name: '工具调用' })).toHaveAttribute('aria-pressed', 'true');
    await page.locator('.resource-card[data-id="' + id + '"] .resource-title').click();
    await expect(page.locator('#detail-body a[href$="reproductions/agent-coordination.md"]').first()).toBeVisible();
    await page.locator('#close-dialog').click();
  }
  await page.locator('#clear-filters').click();
  await expect(guide).toBeHidden();
});

test('training filters distinguish reward models, rules and the scored example', async ({ page }) => {
  await load(page);
  await page.getByRole('link', { name: '强化学习、轨迹优化与奖励模型' }).click();
  const guide = page.locator('#training-guide');
  await expect(guide).toBeVisible();
  await expect(page.locator('#learning-guide')).toBeHidden();
  await expect(guide.getByRole('link', { name: '专题导读' })).toHaveAttribute('href', /AGENT_TRAINING\.md$/);
  await expect(guide.getByRole('link', { name: '数据与评分实测' })).toHaveAttribute('href', /agent-rewards\.md$/);
  const group = ['reinforcement-learning', 'trajectory-optimization', 'reward-model', 'verifiable-reward'];
  for (const tag of [...group, '']) {
    const button = guide.locator('[data-mechanism="' + tag + '"]');
    await button.click();
    const expected = data.resources.filter(r => tag ? r.tags.includes(tag) : r.tags.some(t => group.includes(t)));
    await expect(page.locator('#results-heading strong')).toHaveText(String(expected.length));
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(new URL(page.url()).searchParams.get('tag') || '').toBe(tag);
  }
  await load(page, '?topic=training&type=research&tag=reward-model&verification=partial-run#library');
  await page.reload();
  await expect(guide.getByRole('button', { name: '奖励模型' })).toHaveAttribute('aria-pressed', 'true');
  const example = page.locator('.resource-card[data-id="emnlp-2026-v-tabler1-pgpo"]');
  await example.locator('.resource-title').click();
  await expect(page.locator('#detail-body a[href$="reproductions/agent-rewards.md"]').first()).toBeVisible();
  await page.locator('#close-dialog').click();
  await page.locator('#clear-filters').click();
  await expect(guide).toBeHidden();
});

test('learning guide shares mechanism, type and batch filters', async ({ page }) => {
  await load(page);
  const guide = page.locator('#learning-guide');
  await expect(guide).toBeHidden();
  await page.getByRole('link', { name: '自我进化、记忆与错误修复' }).click();
  await expect(guide).toBeVisible();
  await expect(guide.getByRole('link', { name: '专题导读' })).toHaveAttribute('href', /AGENT_LEARNING\.md$/);
  await expect(guide.getByRole('link', { name: /复算/ })).toHaveAttribute('href', /reproductions\/memory-transfer\.md$/);
  const batch = data.refresh_history.find(entry => entry.id === '2026-12-25-memory-and-repair');
  const ids = new Set([...batch.added_ids, ...batch.updated_ids]);
  const papers = data.resources.filter(item => ids.has(item.id) && item.section === 'research');
  await load(page, '?batch=' + batch.id + '&type=research&topic=learning#library');
  const mechanism = tag => guide.locator('[data-mechanism="' + tag + '"]');
  for (const tag of ['self-evolution', 'memory', 'error-repair']) {
    await mechanism(tag).click();
    await expect(mechanism(tag)).toHaveAttribute('aria-pressed', 'true');
    const params = new URL(page.url()).searchParams;
    expect([params.get('batch'), params.get('type'), params.get('tag')]).toEqual([batch.id, 'research', tag]);
    await expect(page.locator('#results-heading strong')).toHaveText(String(papers.filter(r => r.tags.includes(tag)).length));
  }
  await page.goBack();
  await expect(mechanism('memory')).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(mechanism('memory')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#tag-filter')).toHaveValue('memory');
  await expect(page.locator('#mobile-tag')).toHaveValue('memory');
  await mechanism('').click();
  await expect(page.locator('#results-heading strong')).toHaveText(String(papers.length));
  await page.locator('#clear-filters').click();
  await expect(guide).toBeHidden();
});

test('paper filters share desktop and mobile state and author and DOI resolve in search', async ({ page }) => {
  await load(page, '?type=research&venue=VLDB&edition=2026&dataset=public&runtime=local');
  const result = id => page.locator('.resource-card[data-id="' + id + '"]');
  await expect(result('vldb-2026-prepbench')).toBeVisible();
  await expect(result('vldb-2026-quwarts')).toBeVisible();
  await expect(result('vldb-2026-elt-bench')).toHaveCount(0);
  const mobile = await page.locator('#filters-open').isVisible();
  if (mobile) await page.locator('#filters-open').click();
  const fields = page.locator(mobile ? '#mobile-paper-fields' : '#paper-fields');
  await expect(fields.getByLabel('会议', { exact: true })).toHaveValue('VLDB');
  await fields.getByLabel('会议', { exact: true }).selectOption('SIGMOD');
  await fields.getByLabel('数据开放范围').selectOption('sample');
  if (mobile) await page.locator('#filters-apply').click();
  await expect(result('sigmod-2026-autoddg')).toBeVisible();
  await expect(result('vldb-2026-quwarts')).toHaveCount(0);
  await page.reload();
  await expect.poll(() => new URL(page.url()).searchParams.get('dataset')).toBe('sample');
  await result('sigmod-2026-autoddg').locator('.resource-title').click();
  await expect(page.locator('#detail-body')).toContainText('Haoxiang Zhang');
  await expect(page.locator('#detail-body').getByRole('link', { name: '10.1145/3786626', exact: true })).toHaveAttribute('href', 'https://doi.org/10.1145/3786626');
  await page.locator('#close-dialog').click();
  await page.locator('#clear-filters').click();
  for (const query of ['Haoxiang Zhang', '10.1145/3786626']) {
    await page.locator('#search').fill(query);
    await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe(query);
    await expect(result('sigmod-2026-autoddg')).toBeVisible();
  }
  await load(page, '?type=research&verification=sample-run');
  await expect(result('vldb-2026-elt-bench')).toHaveCount(0);
  const prepBench = result('vldb-2026-prepbench');
  await expect(prepBench).toContainText('本仓已实跑样例');
  await prepBench.locator('.resource-title').click();
  await expect(page.locator('#detail-body').getByRole('link', { name: '查看本仓实跑记录' }))
    .toHaveAttribute('href', /\/reproductions\/prepbench\.md$/);
});

test('catalog loads, pagination repeats safely and source links remain usable', async ({ page }) => {
  await load(page);
  await expect(page.locator('#results-heading strong')).toHaveText(String(total));
  await expect(cards(page)).toHaveCount(24);
  await page.locator('#load-more').click();
  await expect(cards(page)).toHaveCount(48);
  await page.locator('#load-more').click();
  await expect(cards(page)).toHaveCount(72);
  const ids = await cards(page).evaluateAll(nodes => nodes.map(n => n.dataset.id));
  expect(new Set(ids).size).toBe(ids.length);
  const link = cards(page).first().locator('.card-source');
  await expect(link).toHaveAttribute('href', /^https?:\/\//);
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

test('search and crossed filters survive reload, then recover from zero results', async ({ page }) => {
  await load(page);
  await page.locator('#search').fill('WrenAI Canner');
  await applyFacets(page, { section: 'open-source', lang: 'en', status: 'active-project', sort: 'name' });
  await expect(cards(page)).toHaveCount(1);
  await expect(cards(page).first()).toHaveAttribute('data-id', 'wrenai');
  await expect(page).toHaveURL(/q=WrenAI\+Canner.*type=open-source.*lang=en.*status=active-project.*sort=name/);
  await page.reload();
  await expect(cards(page)).toHaveCount(1);
  await expect(page.locator('#search')).toHaveValue('WrenAI Canner');
  await applyFacets(page, { lang: 'zh' });
  await expect(page.locator('.empty-state')).toContainText('还没有匹配的资料');
  await page.locator('.empty-state button').click();
  await expect(page.locator('#results-heading strong')).toHaveText(String(total));
  await expect(page.locator('#search')).toHaveValue('');
});

test('topic/type intersection and latest-added batch have working clear controls', async ({ page }) => {
  await load(page);
  await applyFacets(page, { topic: 'integration', section: 'open-source' });
  await expect(page).toHaveURL(/type=open-source.*topic=integration/);
  expect(await cards(page).count()).toBeGreaterThan(0);
  const visibleIds = await cards(page).evaluateAll(nodes => nodes.map(n => n.dataset.id));
  expect(visibleIds.every(id => data.resources.find(r => r.id === id).section === 'open-source')).toBe(true);
  await page.locator('#clear-filters').click();
  const latest = data.refresh_history.find(h => h.added_ids?.length)?.added_ids || [];
  if (latest.length) {
    await page.locator('#latest-toggle').click();
    await expect(page.locator('#results-heading strong')).toHaveText(String(latest.length));
    const ids = await cards(page).evaluateAll(nodes => nodes.map(n => n.dataset.id));
    expect(ids.every(id => latest.includes(id))).toBe(true);
    await page.locator('#latest-toggle').click();
    await expect(page.locator('#results-heading strong')).toHaveText(String(total));
  }
});

test('permanent history links restore desktop and mobile batch state and combine filters', async ({ page }) => {
  const evidence = data.refresh_history.find(review => review.id === '2026-11-30-sigmod-vldb-paper-reproduction');
  const earliest = data.refresh_history.at(-1);
  const updated = new Set(evidence.updated_ids);
  await load(page, '?batch=' + evidence.id + '&type=research&venue=VLDB#library');
  const chooser = page.getByLabel('历史批次', { exact: true });
  const expected = data.resources.filter(resource => updated.has(resource.id) && resource.paper?.venue === 'VLDB');
  await expect(chooser.locator('option')).toHaveCount(data.refresh_history.length + 1);
  await expect(chooser).toHaveValue(evidence.id);
  await expect(page.locator('#batch-summary')).toContainText('新增 0');
  await expect(cards(page)).toHaveCount(expected.length);
  expect((await cards(page).evaluateAll(nodes => nodes.map(node => node.dataset.id))).sort()).toEqual(expected.map(resource => resource.id).sort());
  await expect(page.locator('.batch-changes').first()).toHaveText('更新');
  await page.reload();
  await expect(chooser).toHaveValue(evidence.id);
  await expect(cards(page)).toHaveCount(expected.length);
  await chooser.focus();
  await chooser.selectOption(earliest.id);
  await expect(chooser).toBeFocused();
  await expect.poll(() => new URL(page.url()).searchParams.get('batch')).toBe(earliest.id);
  await expect(page).toHaveURL(/venue=VLDB#library$/);
  await page.goBack();
  await expect(chooser).toHaveValue(evidence.id);
  await expect(cards(page)).toHaveCount(expected.length);
  await page.goForward();
  await expect(chooser).toHaveValue(earliest.id);
  await page.getByRole('button', { name: '移除筛选：' + earliest.title, exact: true }).click();
  await expect(chooser).toHaveValue('');
  await expect.poll(() => new URL(page.url()).searchParams.has('batch')).toBe(false);
});

test('historical batches show all change types and copy an unfiltered permanent link', async ({ page, context }) => {
  const batch = data.refresh_history.at(-1);
  const affected = new Set([...batch.added_ids, ...batch.updated_ids, ...(batch.corrected_ids || []), ...(batch.agenda_reviewed_ids || [])]);
  await load(page, '?batch=' + batch.id + '#library');
  await expect(page.locator('#results-heading strong')).toHaveText(String(affected.size));
  while (await page.locator('#load-more').isVisible()) await page.locator('#load-more').click();
  const rendered = await cards(page).evaluateAll(nodes => nodes.map(node => node.dataset.id));
  expect(rendered.sort()).toEqual([...affected].sort());
  await expect(page.locator('.batch-changes').filter({ hasText: '议程复核' }).first()).toBeVisible();
  await expect(page.locator('.batch-changes').filter({ hasText: '新增' }).first()).toBeVisible();
  await applyFacets(page, { lang: 'en' });
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByLabel('历史批次', { exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '复制批次链接' })).toBeFocused();
  await page.keyboard.press('Enter');
  const shared = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  expect(shared.search).toBe('?batch=' + batch.id);
  expect(shared.hash).toBe('#library');
  await page.goto(shared.href);
  await expect(page.locator('#results-heading strong')).toHaveText(String(affected.size));
  await load(page, '?batch=unknown-batch#library');
  await expect(page.locator('#batch-summary')).toContainText('未找到此更新批次');
  await expect(page.locator('#results-heading strong')).toHaveText('0');
});

test('quick view changes and IME composition do not erase an in-flight search', async ({ page }) => {
  await load(page);
  await page.locator('#search').fill('WrenAI');
  await page.locator('button[data-view="list"]').click();
  await expect(cards(page).first()).toHaveAttribute('data-id', 'wrenai');
  await expect(page.locator('.resource-card[data-id="iceberg-analytics-mem0"]')).toBeVisible();
  await expect(page.locator('#search')).toHaveValue('WrenAI');
  await page.locator('#search').dispatchEvent('compositionstart');
  await page.locator('#search').fill('语义');
  await page.locator('button[data-view="grid"]').click();
  await expect(page.locator('#search')).toHaveValue('语义');
  await page.locator('#search').dispatchEvent('compositionend');
  await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe('语义');
  expect(await cards(page).count()).toBeGreaterThan(0);
});

test('reader next/previous, close, Back and Forward preserve filters and focus', async ({ page }) => {
  await load(page, '?type=open-source');
  const first = cards(page).first();
  const firstId = await first.getAttribute('data-id');
  await first.locator('.resource-title').click();
  await expect(page.locator('#resource-dialog')).toBeVisible();
  await expect(page.locator('#reader-prev')).toBeDisabled();
  await page.locator('#reader-next').click();
  await expect.poll(() => new URL(page.url()).searchParams.get('resource')).not.toBe(firstId);
  await page.locator('#reader-prev').click();
  await expect.poll(() => new URL(page.url()).searchParams.get('resource')).toBe(firstId);
  await page.goBack();
  await expect(page.locator('#resource-dialog')).not.toBeVisible();
  await expect(page.locator('body')).not.toHaveClass(/dialog-open/);
  await expect(page).toHaveURL(/\?type=open-source$/);
  await page.goForward();
  await expect(page.locator('#resource-dialog')).toBeVisible();
  await page.locator('#close-dialog').click();
  await expect(page.locator('#resource-dialog')).not.toBeVisible();
  await expect(page).toHaveURL(/\?type=open-source$/);
  await expect(page.locator('.resource-card[data-id="' + firstId + '"] .resource-title')).toBeFocused();
  // Reopen and dismiss again to catch stale close events and history state.
  await cards(page).first().locator('.resource-title').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#resource-dialog')).not.toBeVisible();
  await expect(page).toHaveURL(/\?type=open-source$/);
});

test('a shared detail outside the filters opens, reloads, and closes to the original query', async ({ page }) => {
  await load(page, '?q=not-a-real-resource&resource=wrenai');
  await expect(page.locator('#detail-title')).toContainText('WrenAI');
  await expect(page.locator('#reader-position')).toContainText('全部资料');
  await expect(page.locator('#detail-body')).toContainText('许可证与范围');
  await expect(page.locator('#detail-body')).toContainText('本仓核验日期');
  await page.reload();
  await expect(page.locator('#resource-dialog')).toBeVisible();
  await page.locator('#close-dialog').click();
  await expect(page.locator('.empty-state')).toContainText('还没有匹配的资料');
  await expect(page.locator('#search')).toHaveValue('not-a-real-resource');
  await expect(page).toHaveURL(/\?q=not-a-real-resource$/);
});

test('favorites, theme and list preference survive reload and unsaving updates the view', async ({ page }) => {
  await load(page, '?q=WrenAI');
  await cards(page).first().locator('.save-button').click();
  await expect(page.locator('#saved-count')).toHaveText('1');
  await page.locator('button[data-view="list"]').click();
  await page.locator('#theme-toggle').click();
  const theme = await page.locator('html').getAttribute('data-theme');
  await page.locator('#saved-view').click();
  await page.reload();
  await expect(cards(page)).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
  await expect(page.locator('#resource-grid')).toHaveAttribute('data-view', 'list');
  await cards(page).first().locator('.resource-title').click();
  await page.locator('#detail-save').click();
  await expect(page.locator('#detail-save')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#close-dialog').click();
  await expect(page.locator('#saved-count')).toHaveText('0');
  await expect(page.locator('.empty-state')).toContainText('留住值得再读的资料');
});

test('blocked browser storage leaves search and session favorites usable', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new DOMException('Blocked', 'SecurityError'); };
    Storage.prototype.setItem = () => { throw new DOMException('Blocked', 'SecurityError'); };
  });
  await load(page, '?q=WrenAI');
  await expect(cards(page).first()).toHaveAttribute('data-id', 'wrenai');
  await cards(page).first().locator('.save-button').click();
  await expect(page.locator('#toast')).toContainText('本次浏览仍可使用');
  await page.locator('#saved-view').click();
  await expect(cards(page)).toHaveCount(1);
});

test('failed index load offers a working retry', async ({ page }) => {
  let failed = false;
  await page.route('**/resources.json', async route => {
    if (!failed) { failed = true; await route.fulfill({ status: 503, body: 'Unavailable' }); }
    else await route.continue();
  });
  await page.goto('./');
  await expect(page.locator('.empty-state')).toContainText('资料库暂时未能加载');
  await page.getByRole('button', { name: '重新加载', exact: true }).click();
  await expect(page.locator('#stat-total')).toHaveText(String(total));
  await expect(cards(page)).toHaveCount(24);
});

test('indexed notes need no README request and markup-like search stays inert', async ({ page }) => {
  let readmeRequests = 0;
  await page.route('**/README.md', route => {
    readmeRequests += 1;
    return route.fulfill({ status: 503, body: '' });
  });
  await load(page, '?resource=aws-sagemaker-context');
  const record = data.resources.find(resource => resource.id === 'aws-sagemaker-context');
  await expect(page.locator('#detail-body .detail-overview p')).toHaveText(record.summary);
  expect(readmeRequests).toBe(0);
  await page.locator('#close-dialog').click();
  await expect(cards(page)).toHaveCount(24);
  await page.locator('#search').fill('<img src=x onerror=alert(1)>');
  await expect(page.locator('.empty-state')).toBeVisible();
  await expect(page.locator('#active-filters img')).toHaveCount(0);
  await expect(page.locator('#active-filters')).toContainText('<img src=x onerror=alert(1)>');
});

test('layout and reader fit the viewport, including long metadata and keyboard dismissal', async ({ page }) => {
  await load(page, '?resource=wrenai');
  await expect(page.locator('#resource-dialog')).toBeVisible();
  const widths = await page.evaluate(() => ({ viewport: innerWidth, page: document.documentElement.scrollWidth, dialog: document.querySelector('#resource-dialog').getBoundingClientRect().width }));
  expect(widths.page).toBeLessThanOrEqual(widths.viewport + 1);
  expect(widths.dialog).toBeLessThanOrEqual(widths.viewport);
  await page.keyboard.press('Escape');
  await expect(page.locator('#resource-dialog')).not.toBeVisible();
  await expect.poll(() => new URL(page.url()).searchParams.has('resource')).toBe(false);
  await page.keyboard.press('/');
  await expect(page.locator('#search')).toBeFocused();
});

test('global command search crosses filters and keeps the original collection on close', async ({ page }) => {
  await load(page, '?type=research');
  await page.keyboard.press('Control+k');
  await expect(page.locator('#command-search')).toBeFocused();
  await page.locator('#command-search').fill('WrenAI');
  await expect(page.locator('.command-result strong').first()).toHaveText('WrenAI');
  await page.locator('#command-search').press('Enter');
  await expect(page.locator('#command-dialog')).not.toBeVisible();
  await expect(page.locator('#detail-title')).toHaveText('WrenAI');
  await expect(page.locator('#reader-position')).toContainText('全部资料');
  await page.locator('#close-dialog').click();
  await expect(page).toHaveURL(/\?type=research$/);
  await expect(page.locator('body')).not.toHaveClass(/dialog-open/);
});

test('command results support arrow selection, empty states and viewing all matches', async ({ page }) => {
  await load(page);
  await page.locator('#command-trigger').click();
  await page.locator('#command-search').fill('MCP');
  await expect(page.locator('.command-result')).toHaveCount(8);
  const secondTitle = await page.locator('.command-result strong').nth(1).innerText();
  await page.locator('#command-search').press('ArrowDown');
  await expect(page.locator('.command-result').nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.locator('#command-search').press('Enter');
  await expect(page.locator('#detail-title')).toHaveText(secondTitle);
  await page.locator('#close-dialog').click();
  await page.locator('#command-trigger').click();
  await page.locator('#command-search').fill('<img src=x onerror=alert(1)>');
  await expect(page.locator('#command-empty')).toBeVisible();
  await expect(page.locator('#command-results img')).toHaveCount(0);
  await page.locator('#command-search').fill('MCP');
  await page.locator('#command-all').click();
  await expect(page.locator('#command-dialog')).not.toBeVisible();
  await expect(page.locator('#search')).toHaveValue('MCP');
  await expect(page).toHaveURL(/q=MCP/);
  expect(await cards(page).count()).toBeGreaterThan(0);
});

test('recent browsing, reader size and related resources continue the reading journey', async ({ page }) => {
  await load(page, '?q=WrenAI');
  await cards(page).first().locator('.resource-title').click();
  await page.locator('#reader-size').click();
  await expect(page.locator('#resource-dialog')).toHaveAttribute('data-reading-size', 'large');
  await expect(page.locator('.related-resource')).toHaveCount(3);
  const relatedTitle = await page.locator('.related-resource > span').first().innerText();
  await page.locator('.related-resource').first().click();
  await expect(page.locator('#detail-title')).toHaveText(relatedTitle);
  await page.locator('#close-dialog').click();
  await expect(page.locator('#recent-count')).toHaveText('2');
  await page.locator('#clear-filters').click();
  await page.locator('#recent-view').click();
  await expect(cards(page)).toHaveCount(2);
  await page.reload();
  await expect(cards(page)).toHaveCount(2);
  await cards(page).first().locator('.resource-title').click();
  await expect(page.locator('#resource-dialog')).toHaveAttribute('data-reading-size', 'large');
});

test('tag facets and the mobile filter sheet preserve their values and fit the screen', async ({ page }) => {
  await load(page, '?q=WrenAI');
  await applyFacets(page, { section: 'open-source', topic: 'context', lang: 'en', status: 'active-project', tag: 'semantic-layer' });
  await expect(page.locator('.resource-card[data-id="iceberg-analytics-mem0"]')).toBeVisible();
  await expect(cards(page).first()).toHaveAttribute('data-id', 'wrenai');
  await expect(page).toHaveURL(/tag=semantic-layer/);
  if (await page.locator('#filters-open').isVisible()) {
    await page.locator('#filters-open').click();
    await expect(page.locator('#mobile-section')).toHaveValue('open-source');
    await expect(page.locator('#mobile-topic')).toHaveValue('context');
    const widths = await page.evaluate(() => ({ viewport: innerWidth, width: document.querySelector('#filter-dialog').getBoundingClientRect().width }));
    expect(widths.width).toBeLessThanOrEqual(widths.viewport);
    await page.locator('#filters-reset').click();
    await expect(page.locator('#mobile-tag')).toHaveValue('');
    await page.locator('#filters-apply').click();
    await expect(page.locator('#search')).toHaveValue('WrenAI');
  } else await expect(page.locator('#tag-filter')).toHaveValue('semantic-layer');
});
