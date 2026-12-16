# Exact binary square-graph capacities at the zero and high moments

For m≥1 let G_m have vertices Z/(4^m) and arcs x→y when y−x is a nonzero square modulo 4^m. A support assigns its vertices positive-width intervals in [0,1] with every arc pointing from an earlier interval to a later, nonoverlapping interior. Let M_m(f) be the supremum of the sum of widths raised to f (allowing all eligible supports); F_j is the Fibonacci sequence with F_0=0,F_1=1.

**Exact formulas**
```
M_m(0) = 2^(m-1) F_(m+3).
M_m(f) = 2^(m mod 2) 6^floor(m/2) for every f >= 1.
```
Thus the normalized capacities M_m(f)^(1/m) tend to 1+√5 at f=0 and √6 for f≥1. For 0≤f≤1, they obey the following finite-depth bounds, with D=M_m(0) and I=M_m(1):
```
max(I, D^(1-f)) <= M_m(f) <= D^(1-f) I^f.
```
These are modular interval-alphabet results. They do not change the [best lower exponent used here for integer square-difference-free sets](README.md), do not optimize the positive moments 0<f<1, and are not an unconditional solution of that separate integer problem. The [prior binary capacity paper](https://github.com/JD-Jones-ASES/nk-lean/tree/55acbf0def926afb15eb243a3c3f2a3b42439bce) already gives convergence and root bounds. [Naslund's weighted binary recursion](https://github.com/enaslund/sarkozy-lower-bound-0.758/blob/5a83f4174578c242ff3ea9373c2d4b9e406a9ffb/papers/square-difference-free-sets-of-exponent-0.7580758318.tex) is prior construction work; the seven unweighted graph signatures below describe exact maxima, not a replacement for the positive-moment interval windows.

## 1. Exact gluing for acyclic supports

For m≥2, split by x=i mod 4, i=0,1,2,3. Each child graph on x=i+4u is G_(m−1), since every nonzero square divisible by 4 can be divided by 4 in this test. All odd square residues modulo 4^m are exactly those congruent to 1 modulo 8: odd squares reduce to 1 modulo 8, and an odd square root lifts from modulus 2^k to 2^(k+1), k≥3, by choosing whether to add 2^(k−1) to the root, toggling precisely the next bit. Consequently the arcs between different children are all arcs between eligible residue classes i→i+1 around the eight-cycle modulo 8, with no others.

A child preserves four flags: whether an even vertex is present, whether an odd vertex is present, whether some even-to-odd arc is present, and whether some odd-to-even arc is present. Encode those flags as bits 1,2,4,8. There are exactly seven potential flags (0,1,2,3,7,11,15). Given the four flags, form an eight-vertex directed graph Q on the occupied residues modulo 8. Add an edge i→i+1 between occupied consecutive residues, and add i→i+4 or its reverse when a corresponding parity-changing child arc exists. Call edges of the first kind outer.

**Criterion.** The combined support is acyclic if and only if every child support is acyclic and no directed cycle in Q uses an outer edge. A cycle using no outer edge stays within one child. Any other cycle in the actual graph yields a closed walk retaining its outer edges in Q after discarding steps within a single residue, and some simple cycle of the walk uses an outer edge. Conversely take a simple cycle in Q using an outer edge. Its inner edges join opposite residues in the same child, and no two inner edges can be consecutive: taking another inner edge would repeat the previous residue. Select any witnessing actual arc separately for each inner edge, and choose arbitrary support vertices for the remaining residues. Outer arcs are complete between their residues, so these choices lift the cycle edge by edge, and distinct residues ensure the cycle is simple. In particular a pair of opposed inner arcs alone is not a reason to reject the gluing.

The attainable parent flag is read from the occupied residue parities and the outer arc directions. Child sizes add, so for each parent flag maximize the sum of exact child sizes over all admitted tuples of flags. Each admissible tuple of four individually attained maxima can be realized together by the criterion; thus this gives upper and lower bounds, not only a constructive recursion.

## 2. Solving the seven-state recursion

Use flag order 0,1,2,3,7,11,15. At m=1 the exact vector is (0,2,2,impossible,2,2,3), by the directed four-cycle. At m=2 it is (0,6,6,6,8,8,10); either the transition below or direct enumeration of all 2^16 supports verifies it. For m≥2 write the vector as

```
(0,X,X,3Y/2,2Y,2Y,X+Y).
```

The transition gives X'=2(X+Y) and Y'=2X when 3/2≤X/Y≤5/3. Here is a compact certificate of exactly this finite maximization. Each candidate sum is linear in X,Y; list the same winning tuple in both endpoint columns, and the maximum value at each endpoint. The pseudocode specifies how to verify every upper bound (the runnable verifier independently checks the same reachability by DFS).

| Parent flag | Winning child flags (i=0,1,2,3) | Max at (X,Y)=(6,4) | Max at (10,6) |
| --- | --- | ---: | ---: |
| 0 | 0,0,0,0 | 0 | 0 |
| 1 | 15,0,15,0 | 20 | 32 |
| 2 | 0,15,0,15 | 20 | 32 |
| 3 | 0,1,2,1 | 18 | 30 |
| 7 | 1,1,2,1 | 24 | 40 |
| 11 | 1,2,1,2 | 24 | 40 |
| 15 | 1,2,15,15 | 32 | 52 |

```
for every ordered 4-tuple of the seven flags:
  build Q by the criterion above
  discard it if an outer arc u→v has a return path v→u
  for each endpoint ratio and the resulting parent flag:
    score is the sum of the four child-state maxima
    keep the maximum score
```

The table tests 2,401 tuples of which 1,521 are admitted. Linearity proves dominance on the entire ratio interval, since each listed winner works at both endpoints. The starting X/Y=6/4 is in that interval and the ratio updates as 1+Y/X, which stays inside it. Induction now gives X=2^(m−1)F_(m+2) and Y=2^(m−1)F_(m+1); X+Y is the largest entry. Any DAG support admits intervals of sufficiently small positive width in topological order, so its maximum size is exactly M_m(0).

## 3. Exact independence and high moments

For the underlying simple graph of G_m, let E_m be the largest independent support in one specified parity, and T_m the largest independent support using both parities, when any exists. Translation shows the two parities have the same maximum, E_1=2, with no mixed support at m=1. In a one-parity parent the two eligible children can be optimized independently, since no odd edges meet them and small-square edges stay within a child. Thus E_m=2 max(E_(m−1),T_(m−1)), ignoring an impossible T.

A mixed support at the parent has an independent occupied-residue mask in the 8-cycle of outer edges. Every size-four independent mask in that cycle alternates, so a mixed mask has at most three occupied residues. If three children contribute one residue each, the total is at most 3E_(m−1); if one child contributes two residues and another one, it is at most T_(m−1)+E_(m−1). One can always achieve 3E_(m−1), using mask {0,2,5}, which comes from three distinct children. Since T_2=6, E_2=4, and the recurrence preserves T_m≤(3/2)E_m, the first bound always dominates and T_m=3E_(m−1) for m≥2. The ratio T_m/E_m alternates between 3/2 (even m≥2) and 1 (odd m≥3). Consequently max(E_m,T_m)=2^(m mod 2) 6^floor(m/2).

For f≥1, at almost every point the intervals covering that point form an independent set (their interiors cannot overlap along any edge). Integrating gives total width at most the independence number, and width^f≤width. Conversely give every vertex of a maximum independent set the same arbitrarily near unit interval. The supremum is exactly the independence number. For 0≤f≤1 the upper bound follows from Jensen/Hölder using at most D vertices and total width at most I. The two lower bounds come from the independent set or uniform-width disjoint intervals on a maximum DAG support. The positive intermediate moments are not determined by this argument.

## Verification

[Independent check and literal small-graph verifier](verification.mjs), Node.js, no packages. The two reachability implementations agree on all 2,401 configurations; exact base enumeration at moduli 4 and 16 covers 65,552 subsets for acyclicity. The mod-16 independence enumeration gives (4,6). Formula checks through depth 120 complement the affine induction. Twelve explicitly recovered extremizers through depth six are checked against 1,361,909 literal modular square tests, including proof of every claimed DAG or independent support. See [the hypothesis ledger](hypotheses.md) for what was not investigated.
