# Career Portfolio V1 Design

## Objective

Build a review-ready personal portfolio for AI Implementation and Automation, FDE and AI Solutions Engineering, and adjacent AI operations roles. The same public pages should work as sanitized proof for Scalegrity prospects without exposing private owner or operating data.

## Product decision

Use a small static website with one landing page and three case-study pages. Keep all public source dependency-free and compatible with GitHub Pages. Keep private evidence review, claim notes, and the publication approval packet in a local ignored directory.

The third case study is Call Co-Pilot. It has stronger controlled engineering evidence than the available Voice AI proof and gives the portfolio a distinct product story. Voice AI remains supporting evidence inside the fictional CRM and intake proof.

## Audience and job to be done

Primary readers are hiring managers and technical interviewers evaluating whether Justin can:

- discover a real workflow and frame the business problem;
- design a bounded system with controls and honest limitations;
- work hands-on with AI coding agents and integration tools;
- test failure cases and verify results;
- explain technical decisions in clear business language.

Secondary readers are Scalegrity prospects who need sanitized proof of delivery judgment rather than access to private repositories or live records.

## Information architecture

1. `index.html`
   - concise positioning and role fit;
   - selected work with evidence labels;
   - operating approach and verified commercial background;
   - resume, LinkedIn, GitHub, and email routes.
2. `case-studies/sales-operating-system.html`
   - live internal CRM evolution plus a fictional recording-safe proof surface;
   - lead staging, duplicate review, approval, linked records, follow-through, and safe migration;
   - clear separation between current ClickUp operations, archived custom CRM, and synthetic screenshots.
3. `case-studies/ai-operator-delivery-system.html`
   - fictional delivery-system rehearsal;
   - normal and exception mapping, deterministic solution choice, isolated client cell, recovery, rollback, revocation, and handoff;
   - local proof only, with managed-cloud and client outcomes listed as unproved.
4. `case-studies/call-copilot.html`
   - controlled local prototype for evidence-backed live-call guidance;
   - separate operator and participant audio, exact-excerpt evidence, question guidance, proposal gates, and privacy controls;
   - sanitized fixture and synthetic audio acceptance only, with no customer deployment claim.
5. `resume/justin-curry-ai-implementation-resume.pdf`
   - current AI Implementation and Automation base resume from the canonical personal Career and Profile Drive workspace.

## Case-study content contract

Every case study includes:

- evidence status and boundary;
- Justin's role and AI-assisted ownership statement;
- business problem and constraints;
- solution and system diagram;
- selected screenshots or sanitized visual proof;
- stack and interfaces;
- testing and controls;
- verified results;
- honest limitations;
- the capabilities demonstrated for the target roles.

No page may imply paid-client deployment, external ROI, revenue, adoption, conventional software-engineering tenure, or solo hand-coding.

## Evidence language

Use four explicit evidence labels:

- `Live internal`: a system used in Scalegrity's own operations.
- `Fictional demo`: synthetic records or scenarios created for safe demonstration.
- `Controlled test`: behavior verified in a bounded test or rehearsal.
- `External result`: reserved for a verified external customer outcome. V1 has none.

The site should say this plainly instead of asking the reader to infer the distinction.

## Visual direction

Use an editorial technical-report style rather than a personal-brand redesign.

- Warm off-white page background, deep navy text, teal functional accent, and amber evidence-boundary accent.
- System font stack only. No remote fonts or trackers.
- Strong typographic hierarchy, generous whitespace, thin rules, restrained cards, and compact evidence labels.
- Monogram favicon instead of a headshot.
- Screenshots shown as evidence plates with visible captions and boundaries.
- Architecture diagrams built with semantic HTML and CSS so they remain readable on mobile and without scripts.
- No decorative charts, skill bars, testimonials, fake client logos, autoplay media, or animation that carries meaning.

## Technical architecture

Use plain HTML and CSS with no runtime framework and no external dependency. Each page is directly publishable from the repository root. Relative links preserve GitHub Pages project-path compatibility.

Shared files:

- `assets/css/styles.css`: layout, typography, responsive behavior, evidence labels, diagrams, and print rules.
- `assets/favicon.svg`: simple `JC` monogram.
- `assets/images/`: reviewed, sanitized screenshots and diagrams only.
- `scripts/check-site.mjs`: local link, asset, structure, claim, and privacy checks using Node's standard library.

JavaScript is not required for the public experience. The only JavaScript file is the local validation script.

## Accessibility and responsive requirements

- Semantic landmarks and one `h1` per page.
- Skip link on every page.
- Keyboard-visible focus styles.
- Useful image `alt` text and nearby captions.
- Color is never the only evidence-status signal.
- Minimum 44px tap targets for primary links.
- No horizontal page scroll at 320px.
- Content remains readable at 200% zoom.
- Reduced-motion users receive no unnecessary transitions.
- Print styles preserve case-study structure and remove navigation-only elements.

## Privacy and claim controls

Public source must not contain:

- real CRM records, prospect or client details, application tracker data, call transcripts, credentials, raw infrastructure IDs, local filesystem paths, internal task IDs, or private repository URLs;
- authenticated screenshots, browser chrome with account details, terminal output, `.env` values, provider secrets, or private Drive links;
- customer results, ROI, revenue, adoption, or time-savings claims;
- wording that turns fictional companies into clients or internal proof into enterprise production history.

The validation script scans public files for common secret and private-path patterns. Human review remains required because automated scanning cannot validate every inference or screenshot.

## Verification plan

1. Run the local validator for links, local assets, headings, image text alternatives, expected disclosures, public-contact allowlisting, and banned private patterns.
2. Serve the site locally and inspect landing plus all three case studies on desktop and mobile widths.
3. Run browser accessibility checks, keyboard navigation, console review, and internal-link traversal.
4. Inspect each copied screenshot at full resolution for private data and correct fictional labeling.
5. Compare every claim against the private evidence inventory and the live Career Evidence Profile.
6. Build a publication approval packet listing the exact public files, proposed repository visibility, GitHub Pages URL, and domain decision.
7. Stop before creating a remote, public repository, Pages site, or external profile change.

## Publication proposal

- Local repository: dedicated career portfolio repository, separate from Justin OS and Scalegrity repositories.
- Proposed GitHub repository: `jstncurry/portfolio`
- Visibility during review: local only, with no remote.
- Proposed visibility at launch: public, only after Justin approves the exact reviewed commit.
- Proposed GitHub Pages URL: `https://jstncurry.github.io/portfolio/`
- Custom domain: none for V1.
- Private-source alternative: if Justin does not want public source, keep the repository private and choose a separately approved hosting path instead of GitHub Pages.

## Success criteria

- A reviewer can understand Justin's role, the problem, the system, the evidence, and the limitation of each project without opening a private repository.
- Internal, fictional, tested, and external evidence are never mixed.
- The site works at desktop and mobile widths, passes the defined link and privacy checks, and has no critical accessibility issue found in the final browser pass.
- The exact public payload is inspectable before any publication action.
