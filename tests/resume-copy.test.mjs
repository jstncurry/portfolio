import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';

const root = new URL('..', import.meta.url).pathname;
const resume = join(root, 'resume/justin-curry-ai-implementation-resume.pdf');

test('resume explains AI implementation work in plain language', () => {
  const text = execFileSync('pdftotext', [resume, '-'], { encoding: 'utf8' });
  const normalizedText = text.replace(/\s+/g, ' ');

  assert.match(normalizedText, /finds workflow problems/i);
  assert.match(normalizedText, /practical AI and automation systems/i);
  assert.match(normalizedText, /ClickUp for daily CRM work/i);
  assert.match(normalizedText, /previous working version/i);
  assert.match(normalizedText, /top 5% of approximately 400 agents/i);
  assert.match(normalizedText, /Promoted to Sales Coach within six months/i);
  assert.doesNotMatch(normalizedText, /operational bottlenecks|source-of-truth routing|owner-controlled archive and rollback layer/i);
  assert.doesNotMatch(normalizedText, /\+1\s*816|\+420\s*734/);
});
