import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const root = new URL('..', import.meta.url).pathname;

function readPublicFile(path) {
  const absolutePath = join(root, path);
  assert.ok(existsSync(absolutePath), `${path} should exist`);
  return readFileSync(absolutePath, 'utf8');
}

test('landing page presents the selected work and verified public routes', () => {
  const html = readPublicFile('index.html');

  assert.match(html, /AI systems built around real work/i);
  assert.match(html, /case-studies\/sales-operating-system\.html/);
  assert.match(html, /case-studies\/ai-operator-delivery-system\.html/);
  assert.match(html, /case-studies\/call-copilot\.html/);
  assert.match(html, /resume\/justin-curry-ai-implementation-resume\.pdf/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/thejustincurry\//);
  assert.match(html, /https:\/\/github\.com\/jstncurry/);
  assert.match(html, /mailto:jstncurry@gmail\.com/);
  assert.match(html, /No client outcomes claimed/i);
  assert.doesNotMatch(html, /\+1\s*816|\+420\s*734/);

  readPublicFile('assets/css/styles.css');
  readPublicFile('assets/favicon.svg');
});

test('sales operating system page keeps internal, fictional, and tested proof separate', () => {
  const html = readPublicFile('case-studies/sales-operating-system.html');

  assert.match(html, /Live internal/);
  assert.match(html, /Fictional demo/);
  assert.match(html, /Controlled test/);
  assert.match(html, /current operating CRM/i);
  assert.match(html, /archive/i);
  assert.match(html, /human approval/i);
  assert.match(html, /AI coding agents/i);
  assert.match(html, /No external customer result/i);

  readPublicFile('assets/images/sales-os-navigation.png');
  readPublicFile('assets/images/bluebird-intake-workflow.png');
});

test('AI operator page presents the controlled delivery rehearsal and its limits', () => {
  const html = readPublicFile('case-studies/ai-operator-delivery-system.html');

  assert.match(html, /Fictional demo/);
  assert.match(html, /Controlled test/);
  assert.match(html, /deterministic rules/i);
  assert.match(html, /controlled bad release/i);
  assert.match(html, /rollback/i);
  assert.match(html, /access revocation/i);
  assert.match(html, /owner continuity/i);
  assert.match(html, /zero sensitive-value violations/i);
  assert.match(html, /Managed-cloud controls were not tested/i);
  assert.match(html, /No external customer result/i);
});

test('Call Co-Pilot page limits its claims to the controlled prototype evidence', () => {
  const html = readPublicFile('case-studies/call-copilot.html');

  assert.match(html, /Controlled test/);
  assert.match(html, /36-turn sanitized fixture/i);
  assert.match(html, /three independent model runs/i);
  assert.match(html, /zero unsupported retained claims/i);
  assert.match(html, /exact-excerpt-backed evidence/i);
  assert.match(html, /211 tests/i);
  assert.match(html, /not a customer deployment/i);
  assert.match(html, /Evidence boundary/i);

  readPublicFile('assets/images/call-copilot.png');
});

test('repository includes the verified resume and local build instructions', () => {
  readPublicFile('resume/justin-curry-ai-implementation-resume.pdf');

  const readme = readPublicFile('README.md');
  assert.match(readme, /npm run serve/);
  assert.match(readme, /npm run check/);
  assert.match(readme, /Publication gate/i);

  readPublicFile('.nojekyll');
});
