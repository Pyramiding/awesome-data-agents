"""Test a pinned V-tableR1 reward function with synthetic inputs and no model calls."""

import argparse
import csv
import sys
from hashlib import sha256
from pathlib import Path


def run(root):
    module_dir = root / "recipe" / "v_table_r1"
    # Use a fresh directory with just these two files from the pinned revision.
    for name, digest in {
        "prompts.py": "b0a3e2c15fe4a97eae29e827f6141fb44fd1c71db834474252564005c41c8342",
        "reward.py": "9d51d9c43c58648d2f5a547b7d25c3f0a384c13152f3cc6f67a0c7562a01d2c3",
    }.items():
        if sha256((module_dir / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"unexpected {name}, check revision or line endings")
    sys.path.insert(0, str(root.resolve()))
    from recipe.v_table_r1.reward import compute_score

    out = csv.writer(sys.stdout, lineterminator="\n")
    out.writerow(["process_score", "correct", "incorrect", "correct_without_anchor"])
    for score, expected in [(0.49, 1.2), (0.50, 2.0), (0.79, 2.0), (0.80, 2.5)]:
        results = []
        for value, anchor in [(7, True), (8, True), (7, False)]:
            marker = "<cell: Row 1, Col 1>" if anchor else "unanchored"
            sample = f'<think>{marker}</think><answer>{{"answer": {value}}}</answer>'
            result = compute_score("fixture", sample, 7, extra_info={"process_score": score})
            results.append(result["score"])
        if [round(x, 6) for x in results] != [expected, 1.0, round(expected - 1, 6)]:
            raise ValueError(f"unexpected reward at {score}: {results}")
        out.writerow([score, *[round(x, 6) for x in results]])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path, help="Directory containing recipe/v_table_r1")
    run(parser.parse_args().root)
