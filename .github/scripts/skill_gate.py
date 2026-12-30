#!/usr/bin/env python3
"""Compare Git snapshots and require blind trial evidence for changed skills.

Run from the target repo. No network, model calls, writes or checkout needed.
Use a trusted copy of this script and blind_pairs.py. See workflows/skill-checks.md.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
import blind_pairs


RECEIPTS = "evals/skill-checks/"
RUNTIMES = ("codex", "grok")


def git(*args):
    return subprocess.run(["git", *args], check=True, stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE).stdout


def repository():
    # Keep credentials, paths and other origin details out of diagnostics.
    origin = git("remote", "get-url", "origin").decode().strip()
    match = re.fullmatch(r"(?:https://github\.com/|git@github\.com:|ssh://git@github\.com/)"
                         r"([\w.-]+/[\w.-]+?)(?:\.git)?/?", origin, re.ASCII)
    if not match:
        raise ValueError("unrecognized GitHub origin")
    return match[1].lower()


def tree(ref):
    """Use tracked modes and object IDs, never follow links or read uncommitted text."""
    if ref is None:
        rows = git("ls-files", "--stage", "--full-name", "-z")
    else:
        sha = git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").strip()
        rows = git("ls-tree", "-rz", sha.decode())
    result = {}
    for entry in rows.split(b"\0"):
        if not entry:
            continue
        meta, name = entry.split(b"\t", 1)
        mode, kind, value = meta.decode().split()
        if ref is None:
            if value != "0":
                raise ValueError("unmerged index")
            value = kind
        result[name.decode()] = (mode, value)
    return result


def changes(repo, before, after):
    """Track additions, removals, moves and bundled files including nested adapters."""
    manifests = {p for p in before.keys() | after.keys()
                 if p.split("/")[-1].lower() == "skill.md"
                 and not p.startswith(("archives/", "archive/"))}
    for path in sorted(manifests):
        prefix = path[:-len("SKILL.md")]
        def bundle(snapshot):
            if path not in snapshot:
                return None
            return sorted((p, mode, oid) for p, (mode, oid) in snapshot.items()
                          if p.startswith(prefix) and not p.startswith(RECEIPTS))
        old, new = bundle(before), bundle(after)
        if old == new:
            continue
        if new and after[path][0] not in ("100644", "100755"):
            raise ValueError("skill manifest must be a regular file")
        raw = json.dumps([repo, path, old, new], separators=(",", ":")).encode()
        change = hashlib.sha256(raw).hexdigest()
        # If a change was reverted and proposed again, require a new trial.
        while any(f"{RECEIPTS}{change}-{runtime}.json" in before for runtime in RUNTIMES):
            change = hashlib.sha256(change.encode("ascii")).hexdigest()
        yield {"skill": path, "change": change}


def load_json(raw):
    def unique(pairs):
        result = dict(pairs)
        if len(result) != len(pairs):
            raise ValueError("duplicate JSON field")
        return result
    return json.loads(raw, object_pairs_hook=unique)


def read_report(name, entry, seen):
    mode, oid = entry
    if mode != "100644":
        raise ValueError("receipt must be a non-executable regular file")
    data = load_json(git("cat-file", "blob", oid))
    if not isinstance(data, dict) or set(data) != {"change", "evidence"}:
        raise ValueError("invalid receipt")
    ev = data["evidence"]
    blind_pairs.validate(ev)
    if name != RECEIPTS + str(data["change"]) + "-" + ev["runtime"] + ".json":
        raise ValueError("receipt identity mismatch")
    ids = {ev["judge"]}
    for case in ev["cases"]:
        for pair in case["trials"]:
            ids.update(pair[key]["run"] for key in ("baseline", "candidate"))
    if seen.intersection(ids):
        raise ValueError("reused session in different receipts")
    seen.update(ids)


def check(before, after, required, runtime):
    expected = {item["change"] for item in required}
    found, seen = set(), set()
    for path in sorted(before.keys() | after.keys()):
        if not path.startswith(RECEIPTS):
            continue
        match = re.fullmatch(r"([0-9a-f]{64})-(codex|grok)\.json", path[len(RECEIPTS):])
        if not match:
            raise ValueError("unexpected file in receipt directory")
        if path in before and before[path] != after.get(path):
            raise ValueError("published evidence changed")
        if path not in before and match[1] not in expected:
            raise ValueError("receipt does not match this skill change")
        read_report(path, after[path], seen)
        if path not in before and (runtime is None or runtime == match[2]):
            found.add(match[1])
    if expected - found:
        raise ValueError("missing blind evidence for " + ", ".join(sorted(expected - found)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    for name in ("plan", "check"):
        cmd = sub.add_parser(name)
        cmd.add_argument("--base", required=True)
        selector = cmd.add_mutually_exclusive_group()
        selector.add_argument("--head", default="HEAD")
        selector.add_argument("--staged", action="store_true")
        if name == "check":
            cmd.add_argument("--runtime", choices=RUNTIMES)
    for name in ("blind", "score"):
        cmd = sub.add_parser(name)
        cmd.add_argument("--data", type=Path, required=True)
        if name == "score":
            cmd.add_argument("--packet", type=Path, required=True)
            cmd.add_argument("--verdict", type=Path, required=True)
    args = parser.parse_args()
    if args.action in ("plan", "check"):
        if git("rev-parse", "--show-prefix").strip():
            raise ValueError("run from the target repository root")
        before = tree(args.base)
        after = tree(None if args.staged else args.head)
        required = list(changes(repository(), before, after))
        if args.action == "check":
            check(before, after, required, args.runtime)
        print(json.dumps({"changes": required, "action": args.action}))
        return
    data = load_json(args.data.read_bytes())
    if not isinstance(data, dict) or not re.fullmatch("[0-9a-f]{64}", str(data.get("change", ""))):
        raise ValueError("use the change ID from plan")
    change = data.pop("change")
    if args.action == "blind":
        print(json.dumps(blind_pairs.blind(data)))
    else:
        ev = blind_pairs.score(data, load_json(args.packet.read_bytes()),
                               load_json(args.verdict.read_bytes()))
        print(json.dumps({"change": change, "evidence": ev}, indent=2, sort_keys=True))


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError:
        sys.exit("skill check blocked: Git snapshot or origin unavailable")
    except (OSError, ValueError, RecursionError) as error:
        sys.exit("skill check blocked: " + str(error))
