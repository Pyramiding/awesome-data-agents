"""Recount the published BIRD memory-transfer pairs. Requires only Python 3.10+."""

import argparse
import csv
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path


def read_arm(folder, arm, seed):
    path = folder / f"{arm}_s{seed}.jsonl"
    records = {}
    for line_no, line in enumerate(path.read_text(encoding="utf8").splitlines(), 1):
        row = json.loads(line)
        key = (row["db"], row["query_id"])
        if key in records or row["seed"] != seed:
            raise ValueError(f"{path}:{line_no}: duplicate key or wrong seed")
        if not isinstance(row["evaluable"], bool) or not isinstance(row["exact"], bool):
            raise ValueError(f"{path}:{line_no}: expected boolean labels")
        records[key] = row["exact"] if row["evaluable"] else None
    return records


def compare(folder):
    by_db = defaultdict(Counter)
    unique = set()
    for seed in (42, 7, 13):
        baseline = read_arm(folder, "none", seed)
        memory = read_arm(folder, "w0", seed)
        if baseline.keys() != memory.keys() or len(baseline) != 461:
            raise ValueError(f"seed {seed}: expected 461 matching pairs in the pinned snapshot")
        for key, before in baseline.items():
            after = memory[key]
            if (before is None) != (after is None):
                raise ValueError(f"seed {seed}: inconsistent evaluability for {key}")
            if before is None:
                continue
            unique.add(key)
            by_db[key[0]][before, after] += 1
    if not unique:
        raise ValueError("no evaluable pairs")
    return by_db, len(unique)


def report(name, counts):
    n = counts.total()
    gain = counts[False, True]
    loss = counts[True, False]
    return [name, n, counts[True, True], gain, loss, counts[False, False],
            f"{100 * (gain - loss) / n:+.2f}"]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paired", type=Path, help="Author's results/paired directory")
    groups, questions = compare(parser.parse_args().paired)
    print(f"databases={len(groups)} unique_questions={questions}", file=sys.stderr)
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(["database", "pairs", "both_correct", "gain", "loss", "both_wrong", "delta_pp"])
    for name, counts in sorted(groups.items()):
        writer.writerow(report(name, counts))
    writer.writerow(report("all", sum(groups.values(), Counter())))
