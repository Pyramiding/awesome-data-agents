import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { DATE_LABELS, PAPER_DATA, PAPER_RUNTIME, PAPER_VERIFICATION, TAG_LABELS, dateKey, displayDate } from '../assets/catalog.js';

const conferenceBatches = new Set([
  '2026-11-30-sigmod-vldb',
  '2026-11-30-cidr-edbt-dasfaa',
  '2026-11-30-naacl-eacl-coling',
  '2026-11-30-sigir-cikm-wsdm',
  '2026-11-30-aaai-ijcai-icde',
  '2026-11-30-kdd-neurips-www',
  '2026-11-30-academic-conference-papers',
]);
const pagesUrl = 'https://pyramiding.github.io/awesome-data-agents/';
const libraryUrl = pagesUrl + '?type=research';

function markdownText(text) {
  return String(text).replace(/\s+/g, ' ').trim()
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/[\\|`*_[\]~]/g, '\\$&');
}

function link(label, url) {
  const target = /[()\s]/.test(url) ? `<${url}>` : url;
  return `[${markdownText(label)}](${target})`;
}

function anchor(heading) {
  return '#' + heading.toLowerCase().trim().replace(/[^\p{Letter}\p{Number}\s_-]/gu, '').replace(/\s/g, '-');
}

function supportingLinks(resource) {
  const seen = new Set([resource.url]);
  const links = [];
  const add = (title, url) => {
    if (!url || seen.has(url)) return;
    links.push(link(title, url));
    seen.add(url);
  };
  for (const item of resource.reading_path ?? []) add(item.title, item.url);
  for (const item of resource.related_materials ?? []) add(item.date ? `${item.title}（${displayDate(item.date)}）` : item.title, item.url);
  add('技术材料', resource.technical_material_url);
  for (const [index, item] of (resource.supporting_urls ?? []).entries()) {
    const label = `补充材料 ${index + 1}`;
    if (typeof item === 'string') add(label, item);
    else add(item.title || label, item.url);
  }
  add('本仓实跑记录', resource.paper?.report_url);
  return links;
}

function paperRow(resource) {
  const date = `${DATE_LABELS[resource.date_basis]} ${displayDate(resource.date)}`;
  const dateLabel = resource.evidence_url && resource.evidence_url !== resource.url
    ? link(date, resource.evidence_url)
    : markdownText(date);
  const venue = `${markdownText(resource.organization)}<br>${dateLabel}`;
  const title = link(resource.title, resource.url);
  const takeaway = resource.use_case ?? resource.summary ?? resource.mechanism;
  const focus = markdownText(takeaway ?? resource.tags.map(tag => TAG_LABELS[tag] ?? tag).join(' · '));
  const materials = [supportingLinks(resource).join(' · ')];
  const paper = resource.paper;
  if (paper) {
    const conditions = [PAPER_DATA[paper.dataset], PAPER_RUNTIME[paper.runtime], PAPER_VERIFICATION[paper.verification]];
    materials.push(markdownText(conditions.join(' · ')));
  }
  const caveat = resource.caveat ?? resource.notes;
  if (caveat) materials.push(markdownText(caveat));
  return `| ${venue} | ${title} | ${focus} | ${materials.filter(Boolean).join('<br>') || '—'} |`;
}

function paperTable(records) {
  return [
    '| 会议或来源 | 论文与研究材料 | 工程阅读重点 | 代码、数据与复现条件 |',
    '|---|---|---|---|',
    ...records.map(paperRow),
  ].join('\n');
}

export function generatePapers(catalog) {
  const research = catalog.resources.filter(resource => resource.section === 'research');
  const byId = new Map(research.map(resource => [resource.id, resource]));
  const grouped = new Set();
  const batches = [];
  for (const batch of catalog.refresh_history) {
    if (!batch.title || !batch.added_ids?.length || !batch.added_ids.every(id => byId.has(id))) continue;
    const records = batch.added_ids.filter(id => !grouped.has(id)).map(id => byId.get(id));
    if (!records.length) continue;
    for (const record of records) grouped.add(record.id);
    batches.push({ batch, records });
  }
  const conferences = batches.filter(({ batch }) => conferenceBatches.has(batch.id));
  const thematic = batches.filter(({ batch }) => !conferenceBatches.has(batch.id));
  const other = research.filter(resource => !grouped.has(resource.id)).sort((a, b) => dateKey(b.date) - dateKey(a.date));
  const reports = research.filter(resource => resource.paper?.report_url);

  const lines = [
    '# 论文与评测',
    '',
    '<!-- 由 resources.json 生成。更新资料后运行 npm run papers:generate。 -->',
    '',
    `收录 **${research.length} 条研究资料**，资料截止 ${catalog.as_of}（${catalog.timezone}）。按会议和专题查找论文、预印本、演示与报告。各条目沿用原始来源和日期。`,
    '',
    `[仓库导读](README.md) · [网页版筛选论文](${libraryUrl}#library) · [更新记录](UPDATES.md)`,
    '',
    '[论文筛选与本仓实跑](#论文筛选与本仓实跑) · [学术会议论文](#学术会议论文) · ' + [
      ...thematic.map(({ batch }) => link(batch.title, anchor(batch.title))),
      '[其他研究资料](#其他研究资料)',
    ].join(' · '),
    '',
    '## 论文筛选与本仓实跑',
    '',
    `用会议、数据开放范围和运行条件缩小范围。下方列出本仓实际运行过的样例及其核验记录。 [筛选已实跑样例](${libraryUrl}&verification=sample-run#library)`,
    '',
  ];
  for (const { title, paper } of reports) lines.push(`- ${link(title, paper.report_url)} — ${markdownText(paper.report_summary)}`);
  lines.push('', '## 学术会议论文', '', conferences.map(({ batch }) => link(batch.title, anchor(batch.title))).join(' · '), '');

  for (const { batch, records } of [...conferences, ...thematic]) {
    const level = conferenceBatches.has(batch.id) ? '###' : '##';
    const batchLink = link('网页版查看此批次', `${pagesUrl}?batch=${encodeURIComponent(batch.id)}#library`);
    const updated = (batch.updated_ids ?? []).map(id => byId.get(id)).filter(Boolean);
    lines.push(
      `${level} ${markdownText(batch.title)}`,
      '',
      `收录 **${records.length} 条**。 ${batchLink} · [本批更新记录](UPDATES.md${anchor(batch.title)})`,
      '',
      paperTable(records),
      '',
    );
    if (updated.length) {
      const links = updated.map(({ title, id }) => link(title, `${libraryUrl}&resource=${encodeURIComponent(id)}#library`));
      lines.push('同批完善的已有研究资料 ' + links.join(' · '), '');
    }
  }
  lines.push('## 其他研究资料', '', paperTable(other), '');
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const check = args.length === 1 && args[0] === '--check';
  if (args.length && !check) {
    console.error('Usage: node scripts/generate-papers.mjs [--check]');
    process.exitCode = 2;
  } else {
    const catalog = JSON.parse(fs.readFileSync(new URL('../resources.json', import.meta.url), 'utf8'));
    const file = new URL('../PAPERS.md', import.meta.url);
    const generated = generatePapers(catalog);
    if (!check) {
      fs.writeFileSync(file, generated);
      console.log('Generated PAPERS.md from resources.json.');
    } else if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== generated) {
      console.error('PAPERS.md is out of date. Run npm run papers:generate and commit the result.');
      process.exitCode = 1;
    } else {
      console.log('PAPERS.md matches resources.json.');
    }
  }
}
