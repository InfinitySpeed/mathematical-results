# A fixed-point-free order-five Ramsey subcase

## Statement

Let G be a 9-regular triangle-free graph on 40 vertices with an automorphism
of order five having no fixed vertices. Suppose its eight orbits induce
one independent 5-set I and seven 5-cycles. If four of the cycles have
no edges between any two of them, then G has an independent set of ten
vertices. Thus a (3,10;40) graph in this orbit composition cannot have an
anticomplete quartet of pentagon orbits. This is not a solution of R(3,10),
nor a claim of publication priority. Angeltveit, "R(3,10) ≤ 41",
Electronic Journal of Combinatorics 32(4), 2025, gives the 40–41 interval.

## Proof

Identify each orbit with Z/5 by following the automorphism. Between two
orbits the edges are a union of translation matchings, and the number w
of matchings is also their contribution to the degree of every vertex
in each orbit. Whenever one endpoint orbit is a pentagon, w ≤ 2:
the neighbours in its pentagon must be independent.

Write A for the anticomplete quartet, and B for the other three cycles.
The weighted sum over all pentagon pairs is (7*7-9)/2=20: each pentagon
contributes seven external neighbours per vertex, and the independent
orbit has nine neighbours per vertex, all outside itself. Each member of
A needs at least 7-2=5 neighbours toward B per vertex. Therefore A-to-B
already uses at least 20 matching units. Equality holds everywhere:
all A members have weight two to I, no B pair has any edges, and each
row from a member of A toward B has weights 2,2,1 in some order.

A pentagon has internal step d=1 or d=2 up to sign. Two translation
matchings between pentagons force both endpoints to have the same
unsigned step: the two offsets must form an independent pair in both
cycles, so their difference is twice the common unsigned step. Any two
members of A share a weight-two neighbour among the three members of B.
Hence all four cycles in A have a common unsigned step d.

For each A member, independently choose its orbit origin so that
the offsets from I to A are {0,2d}. Pick vertices 0 and 2d in I.
Their combined neighbours in each A orbit occupy {0,2d,4d}. The remaining
vertices {d,3d} are nonadjacent. These pairs can be used simultaneously
in the four orbits, giving 2+4*2=10 independent vertices.

## Computation

`check_quartet.py` independently enumerates the feasible labelled weight
profiles and both step classes, then tests the reconstruction of a
ten-set for every combination of unnormalised attachment pairs.

`quartet.py` provides three CNFs. All include the same necessary
independent-ten constraints for the selected window: seven 5-cycle
orbits with an independent orbit, quartet anticomplete, all prescribed
degrees, triangle exclusions, and all independent 10-sets formed by
taking two vertices in each of I and the four A orbits forbidden.
The extra exclusions outside that window are unnecessary for proving
UNSAT. A shared generator can normalize the first pentagon step to 1.
- direct: encodes the above without the derived degree equalities.
- degrees: also sets all I–A weights to 2 and all B–B weights to 0.
- gaps: also forces the four A step types equal, as proved above.

Duel protocol: same core, same input bytes, 5-second wall budget per engine,
five alternating-order repetitions. Kamaro commit 17985b00b7ae0d2a1a2713f795cfb37e48d74ea7
(mode 17, root-loop setting 5; proprietary solver code not distributed here)
versus standalone Kissat 4.0.4 (arminbiere/kissat, tag rel-4.0.4).
DRAT-trim validates each refutation independently and is not included in
solver time. A verified proof for the direct encoding is provided in direct-kamaro.drat.gz. Proofs are
checked against the CNF corresponding to each arm, not silently mapped
back to the direct CNF. The hand proof explains the added constraints
and the certificate for the direct CNF needs none of those additions.

Ablation protocol: same Kamaro binary in both rows, with a scratch switch
that skips only the initial domain/local-model search. Default CDCL
mode (10 after the skipped phase), phenotype, and proof settings are
the same. Diagnostic on this refutation only: not a proposed global
default, no modification to main or the blind suite.

Public replay of the direct certificate:

```sh
python3 quartet.py
python3 check_quartet.py
gzip -dc direct-kamaro.drat.gz > direct.drat
drat-trim cases/direct.cnf direct.drat
```

[DRAT-trim](https://github.com/marijnheule/drat-trim) is an external checker;
[Angeltveit's paper](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v32i4p30)
is the published numerical reference. This result leaves the interval unchanged.
