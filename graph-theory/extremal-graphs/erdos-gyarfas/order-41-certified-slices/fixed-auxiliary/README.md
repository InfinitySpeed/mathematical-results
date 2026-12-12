# Fixed auxiliary graphs at order 41

This is a continuation of the [order-41 ledger](../README.md). It
**does not establish the Erdős–Gyárfás conjecture at order 41**. The
unrestricted published verification remains through 40 vertices
([Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594)).

Write H for the vertices of degree at least four, h for their count,
B for the sum of their degrees, and m for the number of edges in
the simple auxiliary graph on H formed by replacing each cubic
vertex with two high neighbors by an edge between those neighbors.

| Fixed case | Result |
| --- | --- |
| h=10, B=41, m=13 | All 264 auxiliary types excluded. |
| h=10, B=41, m=12 | All 800 auxiliary types excluded, including the analytical degree exclusions. |
| h=10, B=43, m=13 | All 264 auxiliary types excluded. |
| h=10, B=43, m=12 | All 800 auxiliary types excluded. Together with the already excluded m=14 case, this closes B=43 at h=10. |
| h=9, B=42, m=11,12 | All 159 and 33 types respectively excluded. |
| h=9, B=42, m=10 | 119/273 types excluded; not closed. |

At h=10, the remaining B=41 cases have m=10,11.
The prior B=45 case was already closed. Neither h=10 nor the
unrestricted order is claimed closed.

### What can be replayed

- The archives contain the actual native or no-symmetry input CNFs,
  zero-result logs and per-case receipts. A receipt is not a standalone
  SAT proof. Only the six named LRAT archives add standalone proofs for
  the particular fixed-type inputs.
- The [path-component rule](path-component-rule.md) justifies the extra
  constraints in the P4 variant. It does not prune the six standalone
  LRAT inputs. Unfinished runs or timeouts are not counted.
- The 800-type catalogue is obtained from the complete nine-vertex
  catalogues at 10, 11 and 12 edges by reversing deletion of a vertex
  of degree at most two. The independent catalogue audit tests actual
  short cycles and uses a separate backtracking isomorphism checker.
- The isolated one-defect-order21 archive records a native exclusion
  under its one-defect degree pattern, not a standalone proof. The
  reduction of a possible articulation to two such blocks at order 41
  is Theorem 2.3 of Ducoffe–Dumitru.

To unpack in a separate scratch directory (several hundred MB expanded):

```sh
dir="$(pwd)"
sha256sum -c SHA256SUMS
mkdir -p replay-work
cd replay-work
for a in "$dir"/*.tar.xz; do tar -xf "$a"; done
python3 "$dir/audit_receipts.py"
python3 trials/audit_m13_catalog_1615.py
python3 trials/audit_m12_catalog_2111.py
python3 trials/prove_p4_components_2111.py
```

For each of the six standalone proofs, run the independent augmentation
audit, then [lrat-trim](https://github.com/arminbiere/lrat-trim), e.g.:

```sh
python3 trials/audit_eg41_augmented_2111.py trials/M43m13-sorted-plain/M57.cnf trials/M43m13-pure-LRAT-2111/M57.cnf
lrat-trim trials/M43m13-pure-LRAT-2111/M57.cnf trials/M43m13-pure-LRAT-2111/M57.lrat
```

The expected result is `s VERIFIED` and exit 20. The augmentation audit
reconstructs the cycle behind every extra clause and verifies base
retention. M57 uses a checked trimmed LRAT against the original augmented
CNF. Use the pinned native solver and patches documented in the parent
directory for graph-native replay; no binaries are redistributed here.

For a native fixed-type replay, use singleton initial partition cells for
the first h+m vertices, then nonzero cells of sizes 41-h-B+m and B-2m,
with `--connected` and the dyadic cycle propagator enabled. The native
runner scripts in the source archive record the full arguments. The
digest manifest checks the published files.

### Complete B=41, m=12 case

The [complete ledger](coverage-h10-B41-m12.json) records the
union of solver exclusions and a separate degree argument. The same
800-type auxiliary catalogue applies. At B=41 there is precisely one
high vertex of degree five; the other nine each have degree four.
If d_M(v) is the auxiliary degree, then d_M(v) ≤ degree_G(v), hence

    sum_{v in H} max(0, d_M(v) - 4) ≤ 1.

Exactly 73 catalogue types fail this test. The separate check enumerates
all ten choices for the degree-five vertex and agrees on every type.
The tight-CNF variant also sets the implied per-high degree cap of five.
The audit takes the union rather than counting a type twice. All 800
fixed types are now excluded; this does not close B=41.

For the neighboring [B=41, m=11 frontier](coverage-h10-B41-m11.json),
the deletion extension gives 8,016 raw graphs in 1,053 isomorphism
classes. Direct cycle enumeration and an independent backtracking
isomorphism check verify this catalogue. The same degree argument
excludes 87 types. The partial ledger also records any attached native
receipts, without claiming to close that cell.

The last [B=41, m=10 frontier](coverage-h10-B41-m10.json) starts
with 859 auxiliary types, obtained from 7,227 raw extensions. The
nine-vertex eight-edge predecessor catalogue has 187 types, whose
orbit masses agree with a separate enumeration of 18,492,255
labelled graphs. The new ten-vertex catalogue was checked again
by explicit cycle enumeration and backtracking isomorphism.
The excess-degree rule alone excludes 66 of the 859 types.

The new P3 variant also uses an isolated cubic path on three vertices.
If its ends share a high neighbor the path is on a 4-cycle. Otherwise
deleting the whole component can only create a degree deficit at a
degree-four high vertex shared by the middle and one end; require
that witness. Its solver variant orders single-high-neighbor cubic
vertices by that neighbor (safe relabelling), disables SMS symmetry,
and uses the proper-3-core blocker. That blocker uses the published
bound through order 40. These are native zero receipts, not LRAT.

[Pointed degree-five continuation](pointed-degree-five/) fixes the
entire high/low incidence pattern when the degree-five vertex is
already forced by the auxiliary graph. It verifies 322 additional
fixed types at B=41 and closes both forced degree-five subbranches.

[Mobile incidence reduction](mobile-incidence/) handles all possible
degree-five vertices together in a single formula for each remaining
auxiliary type. Its first twelve additional exclusions are audited.
