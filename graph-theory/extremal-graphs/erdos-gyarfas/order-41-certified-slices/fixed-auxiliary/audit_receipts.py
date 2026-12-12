"""Validate the public case ledger after extracting all .tar.xz files."""
from pathlib import Path
import hashlib
import json
import re

P = Path(".")
D = Path(__file__).resolve().parent
T = P / "trials"

def catalog(h, m):
    if h == 9:
        stem = f"M-catalog/n9-m{m}.json"
    elif m == 13:
        stem = "M-deficit7-h10-lifts-1615.json"
    elif m == 11:
        stem = "M-deficit9-h10-lifts-next-public.json"
    elif m == 10:
        stem = "M-deficit10-h10-lifts-next-public.json"
    else:
        stem = "M-deficit8-h10-lifts-2111.json"
    return json.loads((T / stem).read_text())["graphs"]

def edge(u, v):
    u, v = sorted((u, v))
    assert 0 <= u < v < 41
    return u * (81 - u) // 2 + v - u

def inspect(directory, h, B, m, expected, graphs):
    found = set()
    for j in sorted((P / directory).glob("M*.json")):
        a = json.loads(j.read_text())
        i = int(j.stem[1:])
        assert i not in found and 0 <= i < len(graphs)
        assert a.get("h", h) == h and a["scenario"] == i
        assert (a["volume"], a["m"], a["rc"], a["count"]) == (B, m, 20, 0)
        log = j.with_suffix(".log").read_text()
        assert re.search(r"^Result:\s*20$", log, re.M)
        assert re.search(r"^Number of graphs:\s*0$", log, re.M)
        with j.with_suffix(".cnf").open("rb") as fp:
            header = fp.readline().split()
            assert header[:2] == [b"p", b"cnf"] and int(header[2]) >= 820
            units = set()
            count = 0
            for line in fp:
                count += 1
                words = line.split()
                assert words and words[-1] == b"0"
                if len(words) == 2:
                    x = int(words[0])
                    if abs(x) <= 820:
                        units.add(x)
        assert count == int(header[3])
        # Each archived CNF explicitly pins the auxiliary type named in its receipt.
        for k, endpoints in enumerate(graphs[i]):
            assert len(endpoints) == 2
            for v in range(h):
                u = edge(h + k, v)
                assert (u if v in endpoints else -u) in units, (directory, i, v)
        found.add(i)
    assert len(found) == expected, (directory, len(found), expected)
    return found

core = json.loads((D / "coverage-core.json").read_text())
m12 = json.loads((D / "coverage-h10-B43-m12.json").read_text())
extra = json.loads((D / "coverage-h10-B41-m12.json").read_text())
extra11 = json.loads((D / "coverage-h10-B41-m11.json").read_text())
extra10 = json.loads((D / "coverage-h10-B41-m10.json").read_text())
for row in core + [m12, extra, extra11, extra10]:
    B, m = row["B"], row["m"]
    h = 9 if B == 42 else 10
    graphs = catalog(h, m)
    assert len(graphs) == row["denominator"]
    solved = set().union(*(inspect(d, h, B, m, n, graphs) for d, n in row["variants"].items()))
    if "analytical_record" in row:
        assert len(solved) == row["distinct_solver"]
        saved = json.loads((P / row["analytical_record"]).read_text())
        independently_bad = {}
        for i, g in enumerate(graphs):
            d = [sum(v in e for e in g) for v in range(h)]
            e = sum(max(0, v - 4) for v in d)
            possible = any(all(x <= 4 + (j == v) for j, x in enumerate(d)) for v in range(h))
            assert possible == (e <= B - 4*h)
            if not possible:
                independently_bad[i] = {"scenario": i, "degrees": d, "necessary_excess": e}
        assert len(saved) == row.get("analytical_count", 73) and list(independently_bad.values()) == saved
        assert len(set(independently_bad) - solved) == row["analytic_exclusive"]
        solved.update(independently_bad)
    assert len(solved) == row["distinct"]
    assert row.get("missing", sorted(set(range(len(graphs))) - solved)) == sorted(set(range(len(graphs))) - solved)
    print(f"h={h}, B={B}, m={m}: {len(solved)}/{len(graphs)} distinct verified receipts")

for B, indices in ((41, (51, 156, 185)), (43, (56, 57, 58))):
    for i in indices:
        base = T / f"M{B}m13-sorted-plain/M{i:02}.cnf"
        f = T / f"M{B}m13-pure-LRAT-2111/M{i:02}"
        a = json.loads(f.with_suffix(".json").read_text())
        for key, path in (("lrat_sha256", f.with_suffix(".lrat")), ("cnf_sha256", f.with_suffix(".cnf")), ("base_sha256", base)):
            assert hashlib.sha256(path.read_bytes()).hexdigest() == a[key]
        assert a["verified"] and a["scenario"] == i and "s VERIFIED" in f.with_suffix(".check").read_text()
print("Six standalone LRAT inputs agree with the receipt hashes.")
