import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';

// Mintlify requires .jsx snippets; this model contains plain JavaScript only.
const source = readFileSync(new URL('../snippets/interactive/models.jsx', import.meta.url), 'utf8');
const { evaluateOwnership, evaluateOutflow, learningPaths, agentTasks, buildAgentPrompt } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);

test('ownership equality rejects approved transfers as well as other owner changes', () => {
  assert.equal(evaluateOwnership('unchanged').allowed, true);
  assert.equal(evaluateOwnership('changed').allowed, false);
  assert.equal(evaluateOwnership('governance').allowed, false);
  assert.throws(() => evaluateOwnership('missing'));
});

test('outflow boundaries use the total and include equality', () => {
  assert.deepEqual(evaluateOutflow('400', '99', '500'), { total: 499, allowed: true, remaining: 1 });
  assert.deepEqual(evaluateOutflow('400', '100', '500'), { total: 500, allowed: true, remaining: 0 });
  assert.deepEqual(evaluateOutflow('400', '101', '500'), { total: 501, allowed: false, remaining: 0 });
  assert.equal(evaluateOutflow('0', '0', '0').allowed, true);
  assert.equal(evaluateOutflow('501', '0', '500').allowed, false);
  assert.equal(evaluateOutflow('1000000', '1000000', '1000000').total, 2000000);
});

test('invalid input never produces an allowed decision', () => {
  for (const invalid of ['', ' ', '-1', '1.5', 'Infinity', 'NaN', '1e3', '1000001', '9007199254740993']) {
    for (const position of [0, 1, 2]) {
      const args = ['0', '0', '500'];
      args[position] = invalid;
      const result = evaluateOutflow(...args);
      assert.ok(result.error, `${invalid} at position ${position}`);
      assert.equal(result.allowed, undefined);
    }
  }
});

test('guided paths point to authored pages', () => {
  for (const path of Object.values(learningPaths)) {
    for (const [, href] of path.steps) {
      assert.ok(existsSync(new URL(`../credible/${href}.mdx`, import.meta.url)), href);
    }
  }
});

test('agent tasks retain bounded scope and point to real source pages', () => {
  for (const [key, task] of Object.entries(agentTasks)) {
    const prompt = buildAgentPrompt(key);
    assert.match(prompt, /llms\.txt/);
    assert.match(prompt, /Never request private keys/);
    assert.match(prompt, /installed pcl version/);
    assert.match(prompt, /Make no changes|do not create platform resources|Do not sign/);
    for (const page of task.pages) {
      assert.ok(existsSync(new URL(`../credible/${page}.mdx`, import.meta.url)), page);
      assert.ok(prompt.includes(`/credible/${page}.md`));
    }
  }
});

test('interactive pages retain meaningful static equivalents for Markdown readers', () => {
  const playground = readFileSync(new URL('../credible/policy-playground.mdx', import.meta.url), 'utf8');
  assert.match(playground, /Approved governance transfer.*Rejected/);
  assert.match(playground, /\| 400 \| 100 \| 500 \| 500 \| Within budget/);
  assert.match(playground, /\| 400 \| 101 \| 500 \| 501 \| Exceeds budget/);
  assert.match(playground, /does not advance buckets/);
  const agentGuide = readFileSync(new URL('../credible/docs-for-agents.mdx', import.meta.url), 'utf8');
  for (const task of Object.values(agentTasks)) assert.ok(agentGuide.includes(task.label));
  assert.match(agentGuide, /```text[\s\S]*Task: <one bounded outcome>/);
});
