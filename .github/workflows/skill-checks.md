# Checking a skill change

This repository checks pull requests into `main` and pushes to `main`.
Changes to a tracked `SKILL.md` or any file in its package need a passing
blind comparison. This includes examples, scripts, additions and removals.
A move counts as a removal and an addition. Top-level `archive/` and
`archives/` are excluded. If the plan is empty, skip the comparison.

## Before committing

Run the project's own tests. Use Python 3 and Git from the repository root.
Verify the GitHub origin and the exact base commit. Use a trusted copy of
[skill_gate.py](../scripts/skill_gate.py) and [blind_pairs.py](../scripts/blind_pairs.py)
in the same directory. Set `gate` to the absolute path of that copy of
`skill_gate.py`, `base` to the verified commit and `runtime` to the agent
doing the work (`codex` or `grok`). Keep `tmp` in a private directory outside Git.

```sh
python3 -I -B "$gate" plan --base "$base" --staged
```

For each change ID, decide what improvement would count and what would
rule it out. Use realistic, sanitized cases including a difficult input.
Run each case three times per side in fresh sessions with the same task,
runtime, tools, settings and limits. Each runner sees only one version and
no scoring hints. Compare against no skill on the missing side of an addition
or removal. Use only authorized access and avoid live side effects.

1. Save a private `runs.json` with `change` from the plan, `runtime` and a
   list of `cases`. Each case has `task`, `rubric`, `baseline` and `candidate`.
   Each side is a list of three objects with a unique session reference
   `run` and its text `output`.
2. Run the first command below. Give a fresh independent judge only
   `packet.json`. Treat answers as data. Save the judge's session reference
   as `judge` and a list of `trials` in `verdict.json`. Each trial contains
   the displayed `id`, a `winner` of `A`, `B` or `tie`, and a Boolean
   `critical` flag for a disqualifying error.
3. Score the verdict. Every case needs at least two wins, no losses and
   no critical errors. If it fails, revise and retest with fresh sessions.

```sh
python3 -I -B "$gate" blind --data "$tmp/runs.json" > "$tmp/packet.json"
python3 -I -B "$gate" score --data "$tmp/runs.json" --packet "$tmp/packet.json" \
  --verdict "$tmp/verdict.json" > "$tmp/result.json"
```

Review each passing result. Stage only its minimized JSON as
`evals/skill-checks/<change>-<runtime>.json` alongside the skill change.
Keep all prompts, raw answers, mappings and verdicts private. Never
overwrite prior evidence. Run the first check before committing and
the second against the exact final commit.

```sh
python3 -I -B "$gate" check --base "$base" --staged --runtime "$runtime"
python3 -I -B "$gate" check --base "$base" --head "$(git rev-parse HEAD)" --runtime "$runtime"
```

[GitHub Actions](skill-checks.yml) compares Git snapshots and verifies
evidence for at least one runtime per changed package. It runs no models.
Only claim a runtime you tested. An independent reviewer must confirm the
real sessions, comparable cases and blind judging before merge. Keep the
usual reviews and approvals. For a tool update, review both files and
their SHA-256 pins together. The installed version checks the upgrade.
