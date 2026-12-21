# Erdős–Gyárfás at order 41: verified slices

**Public baseline update:** Ducoffe and Dumitru certify the general case through order 40. [Cameron Lyons’s public code and proof notes](https://github.com/Cameron-Lyons/formal-math-lab/blob/a20173b3a526fa10324c936594dcb7104ca76031/erdos/64-power-of-two-cycles/notes/order-41.md) report a full exclusion through order 41, not independently replayed here. The local results below are scoped analyses, not an improvement to that reported global cutoff.


The unrestricted benchmark of Ducoffe and Dumitru
([arXiv:2609.28594](https://arxiv.org/abs/2609.28594),
[encodings](https://github.com/bogdan27182/eg-paper)) is through order 40.
This dossier does **not** close order 41. It records scoped exclusions
under the smallest-counterexample reduction: h counts vertices of degree
at least four, B is the sum of their degrees and m counts the doubled
paths represented by edges of the auxiliary graph.

| Slice | Evidence |
| --- | --- |
| h=11 and h=12 | Zero-result graph-native traversals; input CNF and logs included. |
| h=10, m=14, B∈{41,43,45} | 54 zero-result fixed-type traversals per B, with explicit safe L1 order and SMS symmetry disabled. Inputs and receipts included. |
| h=9, B=44 | 33 pure-CNF LRAT check receipts in the manifest; one full independently replayed proof (M01) is included. |

The graph-native logs are reproducible computations, not standalone LRAT
proofs. The 33 manifest entries are receipts, not 33 included proof files.
For the bundled M01 exemplar, from this directory:

```sh
sha256sum -c SHA256SUMS
tar -xf lrat-M01-and-h11-h12.tar.xz
python3 audit_trim_cycles.py trials/M44-sorted-plain/M01.cnf trials/M44-pure-LRAT/M01.cnf
lrat-trim trials/M44-pure-LRAT/M01.cnf trials/M44-pure-LRAT/M01.short.lrat
```

The Python audit checks that every augmented clause not already in the
base excludes a simple cycle of length 4, 8, 16 or 32. The external
[lrat-trim](https://github.com/arminbiere/lrat-trim) then checks UNSAT of
that augmented CNF. Do not mix the given LRAT with a renumbered CNF.

For native replay, compile the pinned
[sat-modulo-symmetries](https://github.com/markirch/sat-modulo-symmetries)
and [CaDiCaL](https://github.com/markirch/cadical_sms) revisions from
`src/`, including the included `src/options.diff.gz` patch and cycle callback header.
For an extracted fixed-type CNF, use:
```sh
EG_CYCLE_MAX=32 smsg --no-SMS --vertices 41 --all-graphs --dimacs CASE.cnf --frequency-forbidden-subgraphs 5
```
For `jobs/n41-h11.cnf` and `jobs/n41-h12.cnf`, omit `--no-SMS` and append
`--initial-partition 11 30 --connected` or
`--initial-partition 12 29 --connected`, respectively.

## Current global edge reduction

Any **minimum-edge** order-41 counterexample has [at most 72 edges](72-edge-minimal-cap/). At exactly 72 edges it also has [at most six high vertices](72-edge-seven-high-excluded/). The order-41 conjecture remains open.

In the six-high 72-edge case the cubic-induced graph [must have two or three branches](72-edge-six-high-zero-one-branch-excluded/).

## Fixed-auxiliary continuation

The [follow-up dossier](fixed-auxiliary/) gives the full native replays
for both 264-type m=13 cases, and for all 800 m=12 types at h=10 and B=43.
This closes the B=43 cell at h=10, not the whole order. It also archives
the h=9, B=42 checks and six independent SAT proof examples.

A separate [structural proof and independent replays](one-high-structural/)
exclude four further hub-degree / internal-matching profiles in the
one-high-vertex case. They are finite scoped exclusions, not an
exclusion of the full one-high-vertex case.
