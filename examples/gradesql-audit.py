"""Audit the two public GradeSQL BIRD training variants without executing any SQL."""

import argparse
import json
from collections import Counter, defaultdict
from hashlib import file_digest, sha256
from pathlib import Path

import pyarrow.parquet as pq


FILES = {
    "balanced": "1c1a251f06ee2682cfc46ccb17989f72b934e2654b84ec536cced3e8beda5268",
    "unbalanced": "32e02f3bd620fce7e20538a4f41d884e84cf10592e87efeba2d82df52773de25",
}


def summarize(path, expected):
    with path.open("rb") as stream:
        if file_digest(stream, "sha256").hexdigest() != expected:
            raise ValueError(f"{path}: unexpected file, check dataset revision")

    rows = defaultdict(Counter)
    candidates = defaultdict(dict)
    columns = ["schema", "question", "sql", "label"]
    for batch in pq.ParquetFile(path).iter_batches(batch_size=512, columns=columns):
        for record in batch.to_pylist():
            schema, question, sql, label = (record[name] for name in columns)
            if not all(isinstance(v, str) and v.strip() for v in (schema, question, sql)):
                raise ValueError(f"{path}: missing schema, question or SQL")
            if type(label) is not int or label not in (0, 1):
                raise ValueError(f"{path}: unexpected label")
            key = (sha256(schema.encode()).digest(), question)
            rows[key][label] += 1
            if candidates[key].setdefault(sql, label) != label:
                raise ValueError(f"{path}: conflicting labels for the same SQL in a group")

    unique = [Counter(group.values()) for group in candidates.values()]
    for unit, groups in [("rows", rows.values()), ("unique_sql", unique)]:
        totals = Counter()
        for counts in groups:
            totals.update(counts)
        print(json.dumps(dict(
            file=path.stem, unit=unit, n=totals.total(), zero=totals[0], one=totals[1],
            groups=len(rows), mixed=sum(min(c[0], c[1]) > 0 for c in groups),
            balanced=sum(c[0] == c[1] for c in groups),
            opposite_label_pairs=sum(c[0] * c[1] for c in groups),
        )))
    return set(rows)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, help="Contains balanced.parquet and unbalanced.parquet")
    folder = parser.parse_args().folder
    a, b = (summarize(folder / f"{k}.parquet", digest) for k, digest in FILES.items())
    print(json.dumps(dict(shared=len(a & b), balanced_only=len(a - b), unbalanced_only=len(b - a))))
