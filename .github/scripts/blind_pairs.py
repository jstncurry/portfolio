"""Blind comparison for sanitized cases. Give the independent judge ONLY the packet.

Packet:  {"trials": [{"id": "...", "task": "...", "rubric": "...", "A": "...", "B": "..."}]}
Verdict: {"judge": "fresh run ref", "trials": [{"id": "...", "winner": "A", "critical": false}]}
The judge copies every ID and chooses A, B or tie. Any critical issue blocks.
The caller supplies safe, unlabeled text and checks run provenance across reports.
"""

import hashlib
import json
import re
import secrets


def _require(condition, message):
    if not condition:
        raise ValueError(message)


def _fields(record, *keys):
    _require(isinstance(record, dict) and record.keys() == set(keys),
             "expected exactly " + ", ".join(keys))


def _rows(rows, count=None):
    _require(isinstance(rows, list) and rows, "expected a nonempty list")
    _require(count is None or len(rows) == count, f"expected {count} entries")
    return rows


def _text(value):
    _require(isinstance(value, str) and value.strip(), "expected nonblank text")
    return value


def _hash(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def _digest(value):
    _require(isinstance(value, str) and re.fullmatch("[0-9a-f]{64}", value),
             "expected a lowercase SHA-256 digest")
    return value


def _unique(seen, value):
    _require(value not in seen, "duplicate task, trial or run reference")
    seen.add(value)


def _cases(data):
    _fields(data, "runtime", "cases")
    _require(data["runtime"] in ("codex", "grok"), "unknown runtime")
    tasks, runs = set(), set()
    for case in _rows(data["cases"]):
        _fields(case, "task", "rubric", "baseline", "candidate")
        _unique(tasks, _text(case["task"]).strip())
        _text(case["rubric"])
        for side in ("baseline", "candidate"):
            for row in _rows(case[side], 3):
                _fields(row, "run", "output")
                _unique(runs, _text(row["run"]).strip())
                _text(row["output"])
    return data["cases"]


def _trial_id(nonce, index, trial):
    # Bind the ID to the shown order, never to the hidden version labels.
    shown = [nonce, index, trial["task"], trial["rubric"], trial["A"], trial["B"]]
    return nonce + _hash(json.dumps(shown))[:16]


def blind(data: dict) -> dict:
    """Pair corresponding runs and randomize which output the judge sees first."""
    trials = []
    for case in _cases(data):
        order = [secrets.randbits(1) for _ in range(3)]
        if len(set(order)) == 1:
            order[secrets.randbelow(3)] ^= 1
        for swap, old, new in zip(order, case["baseline"], case["candidate"]):
            a, b = old["output"], new["output"]
            if swap:
                a, b = b, a
            trial = {"task": case["task"], "rubric": case["rubric"], "A": a, "B": b}
            trial["id"] = _trial_id(secrets.token_hex(8), len(trials), trial)
            trials.append(trial)
    return {"trials": trials}


def score(data: dict, packet: dict, verdict: dict) -> dict:
    """Recover winners from the original pairs. Only passing reports are returned."""
    cases = _cases(data)
    _fields(packet, "trials")
    _fields(verdict, "judge", "trials")
    judge = _hash(_text(verdict["judge"]).strip())
    evidence = {"runtime": data["runtime"], "judge": judge, "cases": []}
    trials = _rows(packet["trials"], len(cases) * 3)
    votes = {}
    for vote in _rows(verdict["trials"], len(trials)):
        _fields(vote, "id", "winner", "critical")
        _require(isinstance(vote["id"], str) and vote["id"] not in votes, "bad or repeated verdict ID")
        _require(vote["winner"] in ("A", "B", "tie"), "invalid winner")
        votes[vote["id"]] = vote

    for i, case in enumerate(cases):
        report = {"task": _hash(case["task"]), "rubric": _hash(case["rubric"]), "trials": []}
        for j in range(3):
            index = i * 3 + j
            trial = trials[index]
            _fields(trial, "id", "task", "rubric", "A", "B")
            key = trial["id"]
            _require(isinstance(key, str) and re.fullmatch("[0-9a-f]{32}", key)
                     and key in votes, "missing or repeated trial ID")
            vote = votes.pop(key)
            old, new = case["baseline"][j], case["candidate"][j]
            outputs = (old["output"], new["output"])
            _require(trial["task"] == case["task"] and trial["rubric"] == case["rubric"]
                     and (trial["A"], trial["B"]) in (outputs, outputs[::-1])
                     and key == _trial_id(key[:16], index, trial), "packet changed")
            winner = vote["winner"]
            outcome = "tie"
            if winner != "tie":
                outcome = "win" if trial[winner] == new["output"] else "loss"
            result = {"outcome": outcome, "critical": vote["critical"]}
            for side, row in (("baseline", old), ("candidate", new)):
                result[side] = {"run": _hash(row["run"].strip()), "output": _hash(row["output"])}
            report["trials"].append(result)
        evidence["cases"].append(report)
    validate(evidence)
    return evidence


def validate(evidence: dict) -> None:
    """Recheck minimized evidence without trusting a supplied pass flag or tally."""
    _fields(evidence, "runtime", "judge", "cases")
    _require(evidence["runtime"] in ("codex", "grok"), "unknown runtime")
    runs, tasks = {_digest(evidence["judge"])}, set()
    for case in _rows(evidence["cases"]):
        _fields(case, "task", "rubric", "trials")
        _unique(tasks, _digest(case["task"]))
        _digest(case["rubric"])
        wins = 0
        for trial in _rows(case["trials"], 3):
            _fields(trial, "baseline", "candidate", "outcome", "critical")
            for side in ("baseline", "candidate"):
                row = trial[side]
                _fields(row, "run", "output")
                _unique(runs, _digest(row["run"]))
                _digest(row["output"])
            _require(trial["critical"] is False, "critical issue or invalid flag")
            _require(trial["outcome"] in ("win", "tie"), "candidate lost or invalid outcome")
            if trial["outcome"] == "win":
                _require(trial["baseline"]["output"] != trial["candidate"]["output"],
                         "identical outputs can only tie")
                wins += 1
        _require(wins >= 2, "candidate needs two wins per case")
