import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { validateSite } from '../scripts/check-site.mjs';

const validPage = ({ body = '', title = 'Fixture' } = {}) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="description" content="A fixture used by the portfolio validator.">
    <title>${title}</title>
  </head>
  <body>
    <a href="#main">Skip to content</a>
    <main id="main"><h1>${title}</h1>${body}</main>
  </body>
</html>`;

test('reports a broken local link and a private local path', () => {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-check-bad-'));
  writeFileSync(
    join(root, 'index.html'),
    validPage({ body: '<a href="missing.html">Missing</a><p>/Users/example/private</p>' }),
  );

  const result = validateSite(root);

  assert.ok(result.errors.some((error) => error.includes('missing.html')));
  assert.ok(result.errors.some((error) => error.includes('private filesystem path')));
});

test('accepts a small valid site with local assets', () => {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-check-good-'));
  mkdirSync(join(root, 'assets'));
  writeFileSync(join(root, 'assets', 'proof.svg'), '<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  writeFileSync(join(root, 'about.html'), validPage({ title: 'About' }));
  writeFileSync(
    join(root, 'index.html'),
    validPage({
      body: '<a href="about.html">About</a><img src="assets/proof.svg" alt="Proof diagram">',
    }),
  );

  const result = validateSite(root);

  assert.deepEqual(result.errors, []);
  assert.equal(result.checkedFiles.length, 3);
});

test('ignores validator source and test fixtures that contain banned-pattern examples', () => {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-check-tooling-'));
  mkdirSync(join(root, 'scripts'));
  mkdirSync(join(root, 'tests'));
  writeFileSync(join(root, 'index.html'), validPage());
  writeFileSync(join(root, 'scripts', 'check-site.mjs'), "const pattern = '/Users/';");
  writeFileSync(join(root, 'tests', 'check-site.test.mjs'), "const pattern = 'service_role';");

  const result = validateSite(root);

  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.checkedFiles, ['index.html']);
});

test('accepts a plain-language case-study boundary', () => {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-check-boundary-'));
  mkdirSync(join(root, 'case-studies'));
  writeFileSync(
    join(root, 'case-studies', 'example.html'),
    validPage({
      title: 'Example',
      body: [
        '<section><h2>What is real and what is not</h2>',
        '<p>No customer result is being claimed.</p></section>',
      ].join(''),
    }),
  );

  const result = validateSite(root);

  assert.deepEqual(result.errors, []);
});
