"""Probe one pinned scoring function with fictional, single-request traces."""
import argparse
import ast
import hashlib
from pathlib import Path
from types import SimpleNamespace

SHA256 = "5ed874921edc3681018a1d7feeffb9176dfff907ea66c2ffd69913af0ee5a8a5"
QUERY = "query_space"
POLL = "poll_response"
PREDICT = "fit_and_predict_inline"


def extract_scorer(path):
    source = path.read_bytes()
    if hashlib.sha256(source).hexdigest() != SHA256:
        raise ValueError("Expected the exact evaluate_e2e.py linked in the reproduction guide")
    module = ast.parse(source)
    fn, = (n for n in module.body if isinstance(n, ast.FunctionDef)
           and n.name == "tool_workflow")
    fn.decorator_list = []  # skip MLflow registration and all module-level code
    namespace = {"Trace": object, "Feedback": SimpleNamespace, "__builtins__": {"any": any}}
    exec(compile(ast.Module(body=[fn], type_ignores=[]), str(path), "exec"), namespace)
    return namespace["tool_workflow"]


def valid_sequence(events):
    # A minimal contract for one request. A ready first response needs no poll.
    state = "start"
    for tool, result in events:
        if (state, tool) in {("start", QUERY), ("pending", POLL)} and result in {"pending", "ready"}:
            state = result
        elif (state, tool, result) == ("ready", PREDICT, "ok"):
            state = "done"
        else:
            return False
    return state == "done"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    score = extract_scorer(parser.parse_args().source)
    ready, pending, poll, predict = (QUERY, "ready"), (QUERY, "pending"), (POLL, "ready"), (PREDICT, "ok")
    cases = [
        ("direct", [ready, predict], (True, True)),
        ("async", [pending, poll, predict], (True, True)),
        ("reversed", [predict, ready], (True, False)),
        ("still_pending", [pending, predict], (True, False)),
        ("missing", [ready], (False, False)),
    ]
    print("case,tool_workflow,sequence")
    for name, events, expected in cases:
        spans = [SimpleNamespace(name=tool) for tool, _ in events]
        trace = SimpleNamespace(search_spans=lambda: spans)
        observed = score(trace).value, valid_sequence(events)
        if observed != expected:
            raise AssertionError((name, observed, expected))
        print(name, *observed, sep=",")


if __name__ == "__main__":
    main()
