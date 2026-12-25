// Offline recount of the published Cohort VII labels. No SQL or model calls.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const input = readFileSync(0);
assert.equal(createHash('sha256').update(input).digest('hex'),
  'b733561b4019eedda3554d0312db4fff7df2a307a8afc90b6f5a1accc5b0defe',
  'Expected the pinned Cohort VII JSONL on stdin. See reproductions/intentguard.md.');

const rows = input.toString('utf8').trim().split('\n').map(line => JSON.parse(line));
const models = [...new Set(rows.map(row => row.model))];
const ids = new Set(rows.map(row => row.id));
assert.equal(models.length, 2);
assert.equal(ids.size, 48);
assert.equal(rows.length, models.length * ids.size);
assert.equal(new Set(rows.map(row => JSON.stringify([row.model, row.id]))).size, rows.length);

function verdict(arm) {
  if (arm.outcome === 'CLARIFY_ABSTAIN') return 'abstain';
  assert.equal(arm.outcome, 'DELIVERED');
  assert.equal(arm.silent_wrong, !arm.exact_4inst);
  return arm.exact_4inst ? 'correct' : 'wrong';
}

function summarize(group) {
  const transitions = {};
  const calls = { PromptOnly: 0, HardGate_v5: 0 };
  for (const { arms } of group) {
    const pair = verdict(arms.PromptOnly) + ' -> ' + verdict(arms.HardGate_v5);
    transitions[pair] = (transitions[pair] ?? 0) + 1;
    for (const name of Object.keys(calls)) calls[name] += arms[name].calls;
  }
  return { pairs: group.length, transitions, calls };
}

for (const model of models) console.log(model, summarize(rows.filter(row => row.model === model)));
console.log('all', summarize(rows));
