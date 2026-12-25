"""Pair the six published Analyst Agent result files. No SQL or model calls."""
import argparse
import csv
import json
import sys
from collections import Counter
from pathlib import Path


def load_runs(root, suite, mode):
    path = root / f"{suite}_{mode}.jsonl"
    rows = {}
    duplicates = Counter()
    with path.open(encoding="utf-8") as stream:
        for line in stream:
            row = json.loads(line)
            key = row["id"]
            if suite == "bird" and key == "bird_701":  # gold query timeout
                continue
            cfg = row["config"]
            if (cfg["use_docs"] is not (mode != "nodocs")
                    or cfg["use_repair"] is not (mode != "norepair")
                    or type(row["correct"]) is not bool):
                raise ValueError(f"{path}: unexpected settings or label for {key}")
            if key in rows:
                duplicates[key] += 1
                check_pair(key, rows[key], row)
                continue  # keep the first run, as in the author's analysis
            rows[key] = row
    expected = {"bird_138": 1} if suite == "bird" and mode != "norepair" else {}
    if duplicates != expected or len(rows) != (148 if suite == "bird" else 20):
        raise ValueError(f"{path}: unexpected duplicates or sample size")
    return rows


def check_pair(key, left, right):
    if any(left[k] != right[k] for k in ("question", "gold_sql")):
        raise ValueError(f"mismatched question or reference SQL for {key}")


def compare(full, ablated, mode):
    if full.keys() != ablated.keys():
        raise ValueError("the two runs have different question IDs")
    pairs = Counter()
    used = changed_when_used = 0
    for key, left in full.items():
        right = ablated[key]
        check_pair(key, left, right)
        a, b = left["correct"], right["correct"]
        pairs[a, b] += 1
        triggered = (any(call["name"] == "search_docs" for call in left["tool_calls"])
                     if mode == "nodocs" else left["repairs_used"] > 0)
        used += triggered
        changed_when_used += triggered and a != b
    return (pairs[True, True], pairs[True, False], pairs[False, True],
            pairs[False, False], used, changed_when_used)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("results", type=Path)
    args = parser.parse_args()
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(("suite", "mode", "both", "full_only", "ablated_only",
                     "neither", "used_in_full", "changed_among_used"))
    for suite in ("demo", "bird"):
        full = load_runs(args.results, suite, "full")
        for mode in ("nodocs", "norepair"):
            reduced = load_runs(args.results, suite, mode)
            writer.writerow((suite, mode, *compare(full, reduced, mode)))


if __name__ == "__main__":
    main()
