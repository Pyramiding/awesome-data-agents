import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { generatePapers } from '../scripts/generate-papers.mjs';

const catalog = JSON.parse(fs.readFileSync(new URL('../resources.json', import.meta.url), 'utf8'));

test('the paper directory preserves historical sections and contains each research entry once', () => {
  const markdown = generatePapers(catalog);
  const sections = [...markdown.matchAll(/^#{2,3} (.+)$/gm)].map(match => match[1]);
  const expectedOrder = [
    '论文筛选与本仓实跑', '学术会议论文', 'SIGMOD VLDB 论文', 'CIDR EDBT DASFAA 论文',
    'NAACL EACL COLING 论文', 'SIGIR CIKM WSDM 论文', 'AAAI IJCAI ICDE 论文',
    'KDD NeurIPS WWW 论文', 'ICML 等会议', '附代码与数据的论文', '11 月论文补录', '其他研究资料',
  ];
  assert.deepEqual(sections.filter(section => expectedOrder.includes(section)), expectedOrder);
  const rows = markdown.split('\n').filter(line => line.startsWith('| ') && !line.startsWith('| 会议或来源 '));
  const research = catalog.resources.filter(resource => resource.section === 'research');
  assert.equal(rows.length, research.length);
  for (const resource of research) {
    const target = /[()\s]/.test(resource.url) ? `<${resource.url}>` : resource.url;
    const row = rows.filter(line => line.includes(`](${target}) |`));
    assert.equal(row.length, 1, resource.id);
    if (resource.paper?.report_url) assert.ok(row[0].includes(resource.paper.report_url));
  }
});

test('a newly named paper batch is generated from history and table delimiters are escaped', () => {
  const data = structuredClone(catalog);
  const firstPaper = data.resources.find(resource => resource.section === 'research');
  const sample = {
    ...firstPaper, id: 'test-paper', title: 'Table | Paper [Pilot]', url: 'https://example.com/paper',
    related_materials: [{ title: '作者开放稿', url: 'https://example.com/artifact' }],
    supporting_urls: ['https://example.com/sample', { title: '作者数据', url: 'https://example.com/data' }],
  };
  data.resources.push(sample);
  data.refresh_history.unshift({ id: 'test-batch', title: '新增专题', added_ids: [sample.id] });
  const markdown = generatePapers(data);
  assert.match(markdown, /## 新增专题\n/);
  assert.ok(markdown.includes('[Table \\| Paper \\[Pilot\\]](https://example.com/paper)'));
  assert.ok(markdown.includes('[作者开放稿](https://example.com/artifact)'));
  assert.ok(markdown.includes('[补充材料 1](https://example.com/sample)'));
  assert.ok(markdown.includes('[作者数据](https://example.com/data)'));
  assert.ok(markdown.includes('?batch=test-batch#library'));
});
