"""Exact Heilbronn certificate and optional baseline subset checks."""
import sys
import json
from pathlib import Path
from fractions import Fraction
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / "disk-94"))
import verify_cert as old

for n, b in ((93, "0.00068068765"), (94, "0.00067885914"), (95, "0.00067838803"), (96, "0.00067656520"), (97, "0.00067601871"), (98, "0.00067567370")):
    d = json.loads((here / f"cert_circle_{n}.json").read_text())
    q = d["denominator"]
    pts = list(map(tuple, d["points"]))
    assert len(pts) == n and q > 0
    assert all(len(p) == 2 and all(type(x) is int for x in p) for p in pts)
    a, _, triple = old.ranked(pts, q)[0]
    raw = Fraction(a, 2 * q * q)
    assert raw == Fraction(d["exact_minimum_in_frame"])
    assert raw / old.pi_interval()[1] >= Fraction(b)
    if "--compare" in sys.argv:
        for i in range(n, 101):
            assert not old.has_strictly_better_subset(here / "baseline" / f"circle_{i}.json", n, raw)
    print(n, b, triple)
