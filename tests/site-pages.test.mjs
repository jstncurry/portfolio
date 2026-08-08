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
  assert.match(html, /I find slow, confusing work/i);
  assert.match(html, /How to read the examples/i);
  assert.match(html, /Used at Scalegrity/);
  assert.match(html, /Fictional example/);
  assert.match(html, /Tested prototype/);
  assert.match(html, /keeps companies, conversations, opportunities, and next steps/i);
  assert.match(html, /make sure the owner can still run it after the builder leaves/i);
  assert.match(html, /ties its notes to the speaker's actual words/i);
  assert.match(html, /These examples do not claim customer results/i);
  assert.doesNotMatch(html, /bounded test|synthetic inputs|deterministic rules|proposal readiness|revocation/i);
  assert.doesNotMatch(html, /\+1\s*816|\+420\s*734/);

  const styles = readPublicFile('assets/css/styles.css');
  assert.match(styles, /a\[href\$="#approach"\]/);
  assert.match(styles, /a\[href\$="justin-curry-ai-implementation-resume\.pdf"\]/);
  assert.match(styles, /\.media-section\s*\{[^}]*margin-inline:\s*0;/s);
  assert.match(styles, /\.section-dark \.media-section figcaption\s*\{/);
  readPublicFile('assets/favicon.svg');
});

test('sales operating system page keeps internal, fictional, and tested proof separate', () => {
  const html = readPublicFile('case-studies/sales-operating-system.html');

  assert.match(html, /Used at Scalegrity/);
  assert.match(html, /Fictional example/);
  assert.match(html, /Tested prototype/);
  assert.match(html, /important sales information and next steps can become scattered/i);
  assert.match(html, /ClickUp for daily CRM work/i);
  assert.match(html, /Drive for long-term files/i);
  assert.match(html, /Supabase as a backup and historical archive/i);
  assert.match(html, /Tools used/i);
  assert.match(html, /AI coding agents/i);
  assert.match(html, /No customer result is being claimed/i);
  assert.doesNotMatch(html, /controlled migration|synthetic demo|proof surface|source-of-truth clarity|replay safety/i);

  readPublicFile('assets/images/sales-os-navigation.png');
  readPublicFile('assets/images/bluebird-intake-workflow.png');
});

test('AI operator page presents the controlled delivery rehearsal and its limits', () => {
  const html = readPublicFile('case-studies/ai-operator-delivery-system.html');

  assert.match(html, /Fictional example/);
  assert.match(html, /Tested prototype/);
  assert.match(html, /An AI agent is not always the right answer/i);
  assert.match(html, /fixed rules/i);
  assert.match(html, /restore the previous working version/i);
  assert.match(html, /remove the builder's access/i);
  assert.match(html, /owner could still use the system/i);
  assert.match(html, /Tools used/i);
  assert.match(html, /cloud account access, backup ownership, billing transfer, and service uptime/i);
  assert.match(html, /No customer result is being claimed/i);
  assert.doesNotMatch(html, /signed fixtures|isolated cell|deterministic rules|controlled bad release|access revocation|owner continuity|checksummed|provider IAM/i);
});

test('Call Co-Pilot page limits its claims to the controlled prototype evidence', () => {
  const html = readPublicFile('case-studies/call-copilot.html');

  assert.match(html, /Tested prototype/);
  assert.match(html, /notes linked to the speaker's exact words/i);
  assert.match(html, /same fictional 36-turn call three times/i);
  assert.match(html, /every saved claim was supported by the call/i);
  assert.match(html, /108 AI service requests/i);
  assert.match(html, /211 tests/i);
  assert.match(html, /Tools used/i);
  assert.match(html, /not a customer deployment/i);
  assert.match(html, /What is real and what is not/i);
  assert.match(html, /Pre-call setup state/i);
  assert.doesNotMatch(html, /bounded transcript|sanitized fixture|exact-excerpt-backed|provider calls|acceptance package|transcript array|phase-aware guidance/i);

  const screenshot = readFileSync(join(root, 'assets/images/call-copilot.png'));
  assert.equal(screenshot.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
});

test('repository includes the verified resume and local build instructions', () => {
  readPublicFile('resume/justin-curry-ai-implementation-resume.pdf');

  const readme = readPublicFile('README.md');
  assert.match(readme, /npm run serve/);
  assert.match(readme, /npm run check/);
  assert.match(readme, /Publication gate/i);

  readPublicFile('.nojekyll');
});
