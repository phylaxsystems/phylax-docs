import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
const root = new URL('../', import.meta.url);
const load = async path => import('data:text/javascript;base64,' + Buffer.from(readFileSync(new URL(path, root))).toString('base64'));
const { directoryPages: pages } = await load('snippets/interactive/directory-data.jsx');
const { filterPages, buildSourcePack } = await load('snippets/interactive/directory-models.jsx');

test('the directory covers every authored MDX page and outputs are current', () => {
  const authored = ['credible', 'assertions-book'].flatMap(dir => readdirSync(new URL(dir + '/', root), {recursive:true}).filter(p => p.endsWith('.mdx')).map(p => dir + '/' + p.slice(0,-4)));
  assert.deepEqual(pages.map(p => p.route).sort(), authored.sort());
  assert.equal(new Set(pages.map(p => p.route)).size, pages.length);
  execFileSync(process.execPath, ['scripts/build-docs-directory.mjs', '--check'], {cwd:root});
});
test('search combines terms and independent filters without losing source pages', () => {
  assert.equal(filterPages(pages, '').length, pages.length);
  assert.ok(filterPages(pages, '  OWNERSHIP   policy ').some(p => p.route.endsWith('run-an-example')));
  assert.ok(filterPages(pages, '', 'Use Cases Book').length > 0);
  assert.ok(filterPages(pages, '', 'Use Cases Book').every(p => p.section.startsWith('Use Cases Book')));
  assert.ok(filterPages(pages, '', '', 'Tutorial').length > 0);
  assert.ok(filterPages(pages, '', '', 'Tutorial').every(p => p.type === 'Tutorial'));
  assert.deepEqual(filterPages(pages, 'no-such-doc-xyz'), []);
  assert.deepEqual(filterPages(pages, 'ownership', 'Credible Layer', 'Tutorial'), filterPages(pages, 'ownership').filter(p => p.type === 'Tutorial' && p.section.startsWith('Credible Layer')));
});
test('source packs deduplicate known pages, bound context, and use the selected site', () => {
  assert.equal(buildSourcePack(pages, []), '');
  assert.equal(buildSourcePack(pages, ['unknown']), '');
  const selected=pages.slice(0,10).map(p=>p.route);
  const pack=buildSourcePack(pages,[selected[0],...selected],'https://preview.example');
  assert.equal((pack.match(/https:\/\/preview.example/g)||[]).length,6);
  assert.ok(pack.includes('Do not sign, deploy, or change live configuration.'));
  assert.ok(pack.includes('Report exact commands and observed results'));
  assert.ok(pack.includes('Alerting, and Production enforcement'));
  for(const route of selected.slice(0,6))assert.ok(pack.includes(route+'.md'));
});
test('every interactive directory entry has a static summary and Markdown link', () => {
  const md=readFileSync(new URL('credible/docs-directory.mdx',root),'utf8');
  for(const page of pages){assert.ok(md.includes(page.description));assert.ok(md.includes(page.route.split('/').at(-1)+'.md)'));}
  assert.match(md,/does not certify its examples for deployment/);
});
