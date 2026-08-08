# Career Portfolio V1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a four-page, privacy-safe static portfolio with three evidence-grounded case studies, a verified resume, automated checks, browser QA, and a private publication approval packet.

**Architecture:** Plain HTML and one shared CSS file are published directly from the repository root. A dependency-free Node validator checks public files for broken local links, missing page structure, missing evidence disclosures, unexpected email addresses, private paths, and credential-shaped text. Private evidence and publication review remain under ignored `.private-review/`.

**Tech Stack:** HTML5, CSS3, SVG, Node.js standard library, Node test runner, Python static server, browser accessibility and visual QA.

## Global Constraints

- No external JavaScript, fonts, analytics, trackers, forms, or runtime API calls.
- No private CRM records, prospect/client data, credentials, raw infrastructure IDs, application tracker data, private repository URLs, or local filesystem paths in public files.
- No paid-client deployment, customer ROI, revenue, adoption, or time-savings claims.
- Label every project as live internal, fictional demo, controlled test, or external result. V1 has no external result.
- Describe Justin as the system designer working hands-on with AI coding agents. Do not imply solo hand-coding.
- Use only relative internal links so GitHub Pages works under `/portfolio/`.
- Keep `.private-review/` ignored by Git.
- Do not create a remote, publish Pages, change repository visibility, buy a domain, change DNS, send messages, or alter external profiles.

---

### Task 1: Dependency-free site validator

**Files:**
- Create: `package.json`
- Create: `tests/check-site.test.mjs`
- Create: `scripts/check-site.mjs`

**Interfaces:**
- Consumes: a repository root path.
- Produces: `validateSite(rootDir)` returning `{ errors: string[], checkedFiles: string[] }` and a CLI that exits nonzero when errors exist.

- [ ] **Step 1: Create package scripts and a failing validator test**

Create `package.json` with:

```json
{
  "name": "justin-curry-portfolio",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test",
    "check": "node scripts/check-site.mjs",
    "serve": "python3 -m http.server 4173"
  }
}
```

Create a Node test that imports `validateSite`, writes a temporary valid HTML fixture, and asserts that a missing local link and a `/Users/` path are reported.

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test`

Expected: FAIL because `scripts/check-site.mjs` does not exist.

- [ ] **Step 3: Implement the minimal validator**

Implement recursive public-file discovery while excluding `.git`, `.private-review`, `node_modules`, and `docs/superpowers`. Check:

- local `href` and `src` targets;
- one `h1`, one `main`, a skip link, and a meta description per HTML page;
- nonempty `alt` text for informative images;
- no `/Users/`, `service_role`, bearer token, credential key, internal task ID, or provider project ID patterns;
- no email address except `jstncurry@gmail.com`;
- required evidence-boundary language on each case-study page.

- [ ] **Step 4: Run the test and verify GREEN**

Run: `npm test`

Expected: PASS with the temporary good and bad fixture assertions.

- [ ] **Step 5: Commit**

```bash
git add package.json tests/check-site.test.mjs scripts/check-site.mjs
git commit -m "test: add portfolio privacy validator"
```

### Task 2: Shared visual system and landing page

**Files:**
- Create: `tests/site-pages.test.mjs`
- Create: `index.html`
- Create: `assets/css/styles.css`
- Create: `assets/favicon.svg`

**Interfaces:**
- Consumes: verified contact routes and case-study slugs.
- Produces: responsive landing page and shared component styles used by every case-study page.

- [ ] **Step 1: Add failing landing-page assertions**

Test for:

- the primary heading `AI systems built around real work`;
- links to all three case-study pages;
- links to the resume, LinkedIn, GitHub, and email;
- explicit `No client outcomes claimed` wording;
- no phone number in the landing page;
- stylesheet and favicon files.

- [ ] **Step 2: Run the page test and verify RED**

Run: `node --test tests/site-pages.test.mjs`

Expected: FAIL because `index.html` is missing.

- [ ] **Step 3: Build the landing page and shared styles**

Implement:

- sticky but non-obstructive header with name, Work, Approach, Resume, and Contact links;
- editorial hero with target lanes and AI-assisted ownership statement;
- three selected-work cards with visible evidence labels;
- three-step approach: map, design, prove;
- verified commercial background callout using top-5% of approximately 400 agents and promotion to Sales Coach within six months;
- contact footer with email, LinkedIn, GitHub, and resume;
- 320px, tablet, and desktop responsive rules;
- print and reduced-motion rules.

- [ ] **Step 4: Run page tests**

Run: `npm test`

Expected: all implemented-page tests pass. The full link validator remains reserved for Task 6, after every planned page and resume target exists.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/css/styles.css assets/favicon.svg tests/site-pages.test.mjs
git commit -m "feat: build portfolio landing page"
```

### Task 3: Sales Operating System case study

**Files:**
- Create: `case-studies/sales-operating-system.html`
- Create: `assets/images/sales-os-navigation.png`
- Create: `assets/images/bluebird-intake-workflow.png`
- Modify: `tests/site-pages.test.mjs`

**Interfaces:**
- Consumes: reviewed synthetic CRM screenshots and the case-study content contract.
- Produces: a case study that distinguishes the live internal CRM, archived custom system, fictional proof surface, and lack of external outcomes.

- [ ] **Step 1: Add failing CRM page assertions**

Require the page to include `Live internal`, `Fictional demo`, `Controlled test`, `current operating CRM`, `archive`, `human approval`, `AI coding agents`, and `No external customer result`.

- [ ] **Step 2: Run the page test and verify RED**

Run: `node --test tests/site-pages.test.mjs`

Expected: FAIL because the CRM page is missing.

- [ ] **Step 3: Copy reviewed public-safe assets**

Copy the synthetic CRM navigation contact sheet and Bluebird workflow diagram into `assets/images/` without metadata changes that could alter pixels. Inspect both at full resolution.

- [ ] **Step 4: Build the CRM page**

Cover Justin's role, the operating problem, system evolution, staged lead and call follow-through flow, migration controls, stack, verified internal and synthetic results, and limitations. The Bluebird diagram is supporting fictional intake proof, not a separate client project.

- [ ] **Step 5: Run page tests**

Run: `npm test`

Expected: all implemented-page tests pass.

- [ ] **Step 6: Commit**

```bash
git add case-studies/sales-operating-system.html assets/images/sales-os-navigation.png assets/images/bluebird-intake-workflow.png tests/site-pages.test.mjs
git commit -m "feat: add sales operating system case study"
```

### Task 4: AI Operator delivery-system case study

**Files:**
- Create: `case-studies/ai-operator-delivery-system.html`
- Modify: `tests/site-pages.test.mjs`

**Interfaces:**
- Consumes: reviewed fictional rehearsal evidence.
- Produces: a self-contained case study with HTML/CSS diagrams for workflow choice, release and rollback, and offboarding.

- [ ] **Step 1: Add failing delivery page assertions**

Require `Fictional demo`, `Controlled test`, `deterministic rules`, `controlled bad release`, `rollback`, `access revocation`, `owner continuity`, `zero sensitive-value violations`, and `Managed-cloud controls were not tested`.

- [ ] **Step 2: Run the page test and verify RED**

Run: `node --test tests/site-pages.test.mjs`

Expected: FAIL because the delivery page is missing.

- [ ] **Step 3: Build the delivery-system page**

Use semantic HTML/CSS diagrams for:

- `Frame → Map → Simplify → Validate → Scope → Decide`;
- signed input → validate → duplicate check → status and health;
- backup → stage → smoke and health → accept or pause → restore → retest;
- revoke → verify denial → owner check → checksum and handoff.

State that deterministic rules were deliberately chosen instead of an AI model for the fixed decision.

- [ ] **Step 4: Run page tests**

Run: `npm test`

Expected: all implemented-page tests pass.

- [ ] **Step 5: Commit**

```bash
git add case-studies/ai-operator-delivery-system.html tests/site-pages.test.mjs
git commit -m "feat: add AI operator delivery case study"
```

### Task 5: Evidence-backed Call Co-Pilot case study

**Files:**
- Create: `case-studies/call-copilot.html`
- Create: `assets/images/call-copilot.png`
- Modify: `tests/site-pages.test.mjs`

**Interfaces:**
- Consumes: sanitized replay summary, Mac MVP verification, and a local provider-free product view.
- Produces: controlled-prototype case study with a reviewed local screenshot.

- [ ] **Step 1: Add failing Call Co-Pilot assertions**

Require `Controlled test`, `36-turn sanitized fixture`, `three independent model runs`, `zero unsupported retained claims`, `exact-excerpt-backed evidence`, `211 tests`, and `not a customer deployment`.

- [ ] **Step 2: Run the page test and verify RED**

Run: `node --test tests/site-pages.test.mjs`

Expected: FAIL because the Call Co-Pilot page is missing.

- [ ] **Step 3: Capture one sanitized local product screenshot**

Start the provider-free local demo, open it in the Codex browser, confirm no private transcript, environment value, provider key, account identifier, or browser profile detail is visible, and capture one desktop screenshot to `assets/images/call-copilot.png`.

- [ ] **Step 4: Build the Call Co-Pilot page**

Cover separate audio channels, completed-speech evidence extraction, private guidance surfaces, question and route guidance, proposal gates, deletion of temporary audio segments, the three sanitized model replays, recorded cost, Mac MVP verification, and the undeployed prototype boundary.

- [ ] **Step 5: Run page tests**

Run: `npm test`

Expected: all implemented-page tests pass.

- [ ] **Step 6: Commit**

```bash
git add case-studies/call-copilot.html assets/images/call-copilot.png tests/site-pages.test.mjs
git commit -m "feat: add call copilot case study"
```

### Task 6: Resume and repository instructions

**Files:**
- Create: `resume/justin-curry-ai-implementation-resume.pdf`
- Create: `README.md`
- Create: `.nojekyll`
- Modify: `tests/site-pages.test.mjs`

**Interfaces:**
- Consumes: canonical AI Implementation base resume PDF from personal Drive.
- Produces: a reviewed downloadable resume and exact local run/check instructions.

- [ ] **Step 1: Add failing resume assertions**

Require the PDF link target to exist and require README commands for `npm test`, `npm run check`, and `npm run serve`.

- [ ] **Step 2: Run the page test and verify RED**

Run: `node --test tests/site-pages.test.mjs`

Expected: FAIL because the PDF and README are missing.

- [ ] **Step 3: Download and inspect the canonical resume**

Use personal `gws` to download the current `Justin Curry - AI Implementation and Automation - RenderCV R2.pdf`. Extract text with `pdftotext` and verify name, personal email, LinkedIn route, section order, and the AI-assisted ownership wording. Do not change Drive permissions.

- [ ] **Step 4: Add README and GitHub Pages marker**

Document the no-build architecture, local commands, source layout, evidence-label policy, and publication gate. Add an empty `.nojekyll` file.

- [ ] **Step 5: Run page and global checks**

Run: `npm test && npm run check`

Expected: all tests and checks pass.

- [ ] **Step 6: Commit**

```bash
git add resume/justin-curry-ai-implementation-resume.pdf README.md .nojekyll tests/site-pages.test.mjs
git commit -m "docs: add verified resume and run instructions"
```

### Task 7: Browser, accessibility, claim, and privacy review

**Files:**
- Create: `.private-review/qa-report.md`
- Create: `.private-review/approval-packet.md`
- Modify: public files only if a failing test or browser finding requires a fix.

**Interfaces:**
- Consumes: the complete local site and private evidence inventory.
- Produces: fresh verification evidence and an exact publication decision packet.

- [ ] **Step 1: Run code-level verification**

Run:

```bash
npm test
npm run check
git diff --check
```

Expected: zero test failures, zero validator errors, and no whitespace errors.

- [ ] **Step 2: Run local browser verification**

Serve at `http://127.0.0.1:4173`. Visit all four pages at desktop and mobile widths. Verify internal navigation, resume download, external routes, skip links, keyboard focus, 200% zoom, image captions, console output, and no horizontal overflow.

- [ ] **Step 3: Run accessibility review**

Use an automated accessibility scan plus manual landmark, heading, focus, image-text, and color-contrast review. Record all findings and fixes.

- [ ] **Step 4: Run claim and privacy review**

Compare each public claim to `.private-review/evidence-inventory.md`. Inspect images at full resolution. Confirm public source has no local paths, raw IDs, real records, unexpected emails, credentials, client outcomes, or misleading evidence labels.

- [ ] **Step 5: Write the QA report and approval packet**

The approval packet must list:

- every file that would become public;
- the exact reviewed commit;
- proposed repository `jstncurry/portfolio`;
- local-only visibility until approval, then public visibility if approved;
- proposed URL `https://jstncurry.github.io/portfolio/`;
- no custom domain for V1;
- exact actions that remain blocked until Justin approves.

- [ ] **Step 6: Re-run final verification and commit any public fixes**

Run:

```bash
npm test
npm run check
git diff --check
git status --short
```

Expected: tests and checks pass; only ignored `.private-review/` is absent from Git status; no uncommitted public file remains.

If a public fix was required, commit it with:

```bash
git add index.html case-studies assets resume README.md .nojekyll tests scripts package.json
git commit -m "fix: resolve portfolio QA findings"
```

Do not add `.private-review/` and do not publish.
