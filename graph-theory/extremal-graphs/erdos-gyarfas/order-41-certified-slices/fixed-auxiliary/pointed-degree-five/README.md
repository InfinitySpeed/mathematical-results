# Fixed incidences for the unique degree-five vertex

Order 41, h=10 and B=41 force nine high vertices of degree four
and exactly one, D, of degree five. If the auxiliary doubling graph M
has one vertex of degree five and every other vertex has degree at
most four, D is forced to be that unique vertex. This supplement
only counts such cases; it does not count a marked choice as a full
unmarked type when several choices of D are possible.

For a fixed auxiliary graph and fixed D, the counts of low vertices
with a unique high neighbor v are exactly deg_G(v)-deg_M(v).
Order those low vertices by their unique neighbor; this fixes all
high/low incidences without loss of generality. The exact low-degree
counters then concern only low/low edges. The P2 and P3 instance cuts
are the component-deletion rules explained in the parent dossier.

The new binary C8 cuts have a direct witness: two selected low/low
edges would close an eight-cycle consisting either of an already
fixed six-edge high/low path (if the selected edges meet), or two
vertex-disjoint fixed high/low paths of lengths two and four
(if the selected edges are disjoint). The fixed-path enumerator
retains simple paths; disjointness and internal vertices are checked
before a cut is made. The standard exact dyadic-cycle and proper-core
propagators finish the remaining search. The receipts are exact
native exhaustive checks, **not standalone LRAT**.

| Case | Previously verified | New fixed types excluded | Total |
| --- | ---: | ---: | ---: |
| m=10 | 153 | 118 | 271/859 |
| m=11 | 285 | 204 | 489/1,053 |

The preceding residual archive and the parent's earlier receipt
archives form the previously verified union; its exact index sets are
included for deduplication. No timeout or duplicate is counted.

To audit the binary generator and CNF digests, unpack the parent's
source-and-catalogue archives for m=10 and m=11 plus
pointed-source-and-receipts.tar.xz in the same workspace. Then run:

```sh
python3 trials/audit_pointed_h10_2147.py
```

To replay a collection of types with the native solver, install the
pinned solver as described in the order-41 ledger; use its proper-core
variant as cert-deps/smsg-core with the same Boost runtime. Example:

```sh
EG_POINTED_IDS=709,710,712 EG_POINTED_WORKERS=2 \
  python3 trials/pointed_h10_eager_2147.py "$PWD" 10 30 3 eager8 \
  < trials/M-deficit10-h10-lifts-next-public.json
```

This exhausts the **entire forced degree-five subbranch** in
each case: 151/151 auxiliary types for m=10 and 221/221 for m=11.
A further 4 and 8 types with maximum auxiliary degree five but
several degree-five vertices were already excluded by the excess
bound, as were all types of larger maximum degree. Therefore the
588 and 564 remaining types respectively all have maximum
auxiliary degree at most four. In those remaining types, the
degree-five vertex of the full graph is not designated in advance.

The previously difficult m=10 type 448 was excluded with the
plain eager encoding, without additional lexicographic constraints.
An independent replay with the same CNF hash is included.
