import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('.github/credible-std-import.json', root)));
test('imported snippets match the reviewed provenance manifest', () => {
  assert.match(manifest.revision, /^[0-9a-f]{40}$/);
  assert.equal(new Set(manifest.files.map(file => file.snippet)).size, manifest.files.length);
  for (const file of manifest.files) {
    const content = readFileSync(new URL(file.snippet, root));
    assert.equal(createHash('sha256').update(content).digest('hex'), file.sha256, file.snippet);
    assert.ok(file.source.startsWith(`${manifest.directory}/`));
  }
});

// Local teaching examples must match the implementation exercised by PCL.
test('Risk Signals guide matches the tested collateral clearance assertion', () => {
  const source = readFileSync(new URL('examples/docs/src/BorrowClearanceAssertion.a.sol', root), 'utf8').trimEnd();
  const guide = readFileSync(new URL('credible/integrate-risk-signals.mdx', root), 'utf8');
  assert.ok(guide.includes('```solidity\n' + source + '\n```'));
});

test('Risk Signals JSON examples match the OpenAPI contract', () => {
  const api = JSON.parse(readFileSync(new URL('openapi/risk-signals.json', root), 'utf8'));
  const reference = readFileSync(new URL('credible/risk-signals-api.mdx', root), 'utf8');
  const blocks = [...reference.matchAll(/^```json\n([\s\S]*?)^```/gm)].map(([, body]) => JSON.parse(body));
  const { SubmitBody, Receipt, StoredSignal, Problem } = api.components.schemas;
  const examples = [SubmitBody, Receipt, StoredSignal, Problem].flatMap(schema => schema.examples);
  for (const example of examples) {
    assert.ok(blocks.some(block => isDeepStrictEqual(block, example)),
      `Missing OpenAPI example in the reference: ${JSON.stringify(example)}`);
  }
});

test('anomaly example matches the compiled local fixture', () => {
  const source = readFileSync(new URL('../examples/docs/src/AnomalyLending.a.sol', import.meta.url), 'utf8').trimEnd();
  const page = readFileSync(new URL('../assertions-book/assertions/anomaly-gated-policies.mdx', import.meta.url), 'utf8');
  assert.ok(page.includes('```solidity\n' + source + '\n```'));
});

test('observation snippet matches the compiled local fixture', () => {
  const source = readFileSync(new URL('../examples/docs/src/ObservationAssertions.a.sol', import.meta.url), 'utf8').trimEnd();
  const snippet = readFileSync(new URL('../snippets/docs-observation-assertions.mdx', import.meta.url), 'utf8');
  assert.equal(snippet, `\`\`\`solidity\n${source}\n\`\`\`\n`);
});

test('case studies display the complete local Reshiram source inline', () => {
  const cases = JSON.parse(readFileSync(new URL('examples/docs/case-pages.json', root), 'utf8'));
  for (const [page, sourcePath] of Object.entries(cases)) {
    const source = readFileSync(new URL(sourcePath, root), 'utf8').trimEnd();
    const pageText = readFileSync(new URL(page, root), 'utf8');
    assert.ok(pageText.includes(`\`\`\`solidity\n${source}\n\`\`\``), page);
    assert.match(source, /registerAssertionSpec\(AssertionSpec.Reshiram\)/, sourcePath);
    assert.doesNotMatch(source, /\bph\.fork(?:Pre|Post)(?:Tx|Call)\(/, sourcePath);
  }
});
