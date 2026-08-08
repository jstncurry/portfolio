import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const excludedDirectories = new Set(['.git', '.private-review', 'node_modules', 'scripts', 'superpowers', 'tests']);
const textExtensions = new Set(['.css', '.html', '.js', '.json', '.md', '.mjs', '.svg', '.txt', '.xml']);
const publicEmailAllowlist = new Set(['jstncurry@gmail.com']);

const bannedPatterns = [
  { label: 'private filesystem path', pattern: /\/Users\//i },
  { label: 'service-role credential language', pattern: /service[_ -]?role/i },
  { label: 'bearer token', pattern: /bearer\s+[a-z0-9._~-]{12,}/i },
  { label: 'credential assignment', pattern: /\b(?:api[_-]?key|client[_-]?secret|password|access[_-]?token|refresh[_-]?token)\s*=\s*[^\s<]{4,}/i },
  { label: 'raw provider-style identifier', pattern: /\b(?:agent|call|workflow|execution|project|task)_[a-z0-9-]{8,}\b/i },
  { label: 'raw UUID', pattern: /\b[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/i },
  { label: 'raw ClickUp-style task identifier', pattern: /\b86e[a-z0-9]{6,}\b/i },
];

function walk(rootDir, currentDir = rootDir, files = []) {
  for (const entry of readdirSync(currentDir, { withFileTypes: true })) {
    if (entry.isDirectory() && excludedDirectories.has(entry.name)) continue;
    const absolutePath = join(currentDir, entry.name);
    if (entry.isDirectory()) walk(rootDir, absolutePath, files);
    else files.push(absolutePath);
  }
  return files;
}

function stripQueryAndHash(value) {
  return value.split('#')[0].split('?')[0];
}

function isExternalReference(value) {
  return /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value) || value.startsWith('#');
}

function resolveLocalReference(rootDir, sourcePath, value) {
  const cleanValue = decodeURIComponent(stripQueryAndHash(value));
  if (!cleanValue) return null;
  const candidate = cleanValue.startsWith('/')
    ? join(rootDir, cleanValue.slice(1))
    : resolve(dirname(sourcePath), cleanValue);
  if (existsSync(candidate) && statSync(candidate).isDirectory()) return join(candidate, 'index.html');
  return candidate;
}

function countMatches(text, pattern) {
  return [...text.matchAll(pattern)].length;
}

function validateHtml(rootDir, filePath, text, errors) {
  const displayPath = relative(rootDir, filePath);
  if (!/<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(text)) {
    errors.push(`${displayPath}: missing meta description`);
  }
  if (!/<main\b/i.test(text)) errors.push(`${displayPath}: missing main landmark`);
  if (countMatches(text, /<h1\b/gi) !== 1) errors.push(`${displayPath}: expected exactly one h1`);
  if (!/<a\b[^>]*href=["']#(?:main|content)["'][^>]*>[^<]*skip/i.test(text)) {
    errors.push(`${displayPath}: missing skip link`);
  }

  for (const imageMatch of text.matchAll(/<img\b[^>]*>/gi)) {
    const tag = imageMatch[0];
    if (!/\balt=["'][^"']+["']/i.test(tag)) errors.push(`${displayPath}: image missing nonempty alt text`);
  }

  for (const referenceMatch of text.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const reference = referenceMatch[1];
    if (isExternalReference(reference)) continue;
    const target = resolveLocalReference(rootDir, filePath, reference);
    if (target && !existsSync(target)) errors.push(`${displayPath}: broken local reference ${reference}`);
  }

  if (displayPath.startsWith(`case-studies/`)) {
    const hasBoundaryHeading = /Evidence boundary|What is real and what is not/i.test(text);
    const hasNoExternalResult = /No external customer result|No customer result is being claimed|not a customer deployment/i.test(text);
    if (!hasBoundaryHeading || !hasNoExternalResult) {
      errors.push(`${displayPath}: missing explicit evidence boundary`);
    }
  }
}

function validateText(rootDir, filePath, text, errors) {
  const displayPath = relative(rootDir, filePath);
  for (const { label, pattern } of bannedPatterns) {
    if (pattern.test(text)) errors.push(`${displayPath}: contains ${label}`);
  }

  const emails = text.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi) ?? [];
  for (const email of new Set(emails.map((value) => value.toLowerCase()))) {
    if (!publicEmailAllowlist.has(email)) errors.push(`${displayPath}: unexpected public email ${email}`);
  }
}

export function validateSite(rootDir = process.cwd()) {
  const absoluteRoot = resolve(rootDir);
  const files = walk(absoluteRoot).filter((filePath) => {
    const displayPath = relative(absoluteRoot, filePath);
    return !displayPath.startsWith(`docs/superpowers/`);
  });
  const errors = [];

  for (const filePath of files) {
    const extension = extname(filePath).toLowerCase();
    if (!textExtensions.has(extension)) continue;
    const text = readFileSync(filePath, 'utf8');
    validateText(absoluteRoot, filePath, text, errors);
    if (extension === '.html') validateHtml(absoluteRoot, filePath, text, errors);
  }

  return {
    checkedFiles: files.map((filePath) => relative(absoluteRoot, filePath)).sort(),
    errors,
  };
}

const isCli = process.argv[1] && pathToFileURL(fileURLToPath(import.meta.url)).href === pathToFileURL(resolve(process.argv[1])).href;
if (isCli) {
  const result = validateSite(process.cwd());
  if (result.errors.length > 0) {
    for (const error of result.errors) process.stderr.write(`${error}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write(`Checked ${result.checkedFiles.length} public files with no validator errors.\n`);
  }
}
