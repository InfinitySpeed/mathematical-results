# Hypothesis ledger

Four adaptive stages, 29 assessed, 21 deferred. No seed changes counted as separate hypotheses.

## Stage 1: reduce the threshold to arithmetic
1. A prime-order power suffices for maximizing edge orbit count: proved.
2. Odd-prime affine elements are translations and fix no edge: proved.
3. Affine generator-class exchanges fix no edges of those classes: proved.
4. Sign-preserving paths contribute all their edges: proved.
5. Sign-reversing paths contribute their centre edge only at odd length: proved.
6. Diameter congruences must distinguish fixed and interchanged endpoints and divide by two: proved.
7. Reachable shift classes can be filtered without enumerating all translations: proved.
8. Plugging in prime-product and cycle cases agrees with the same edge cycle identity (not a novelty claim).
9. Literal affine permutation replay of fixed-edge terms and maximum over all vs involutions: 2,487 cases, 162,404 actions.

## Stage 2: non-affine thresholds
10. Complete-graph transposition minimizes moved edges: proved.
11. Balanced complete bipartite maximum is a one-shore transposition: proved.
12. Crown shore flip fixes ordered pairs only on transpositions of the underlying permutation: proved.
13. Every 4-regular simple graph without adjacent twins moves at least eight edges: proved.
14. False-twin swap realizes the bound for all cycle blow-ups: proved.
15. A local exchange minimizes motion when the diameter is replaced by double paths: proved.
16. Moving a pair block costs at least four whole paths: proved.
17. Fixing every pair while reversing endpoints still cannot improve a local flip: proved.
18. Literal small exceptional thresholds verified on eight fixture entries; double paths on three additional fixtures.

## Stage 3: transform counting to orbit arithmetic
19. Translation-free edge colourings recover the complement/cocycle formula: proved.
20. A diameter edge periodic quotient has modulus gcd(n/2,n/d): proved.
21. Actual rotation/reflection signs must be retained after reduction modulo n/d: proved.
22. Partition-join inclusion-exclusion over prime cyclic subgroups gives the five small polynomials: exact.
23. All binary colourings of the five finite exceptions replay against the polynomial evaluation.
24. Seven small affine-action polynomials evaluated at two agree with independently enumerated colourings; this includes explicit affine subgroup checks even in fixtures whose full group is larger.
25. Double-path admissible labels are unordered pairs of distinct fixed-orientation words: proved.
26. Stabilizer endpoint reversal selects the exact palindromic-pair formula: proved, with three independent binary checks.

## Stage 4: false-twin orbit compression
27. Each 2x2 matrix has one of five local row/column stabilizers; simultaneous lift adds at most transpose: proved.
28. Exact representative matrix polynomial from five-element subgroup Möbius inversion: 200 local checks.
29. Rank m is equivalent to trivial kernel stabilizer; all six base subgroup terms on the 3-fibre graph independently agree with literal binary counts (2,400 colourings, 50 orbits).

Deferred: 30 shorter closed form in the false-twin family; 31 polynomial runtime in m; 32 minimal distinguishing index formula there; 33 3-generator nonnormal cases; 34 general Abelian Cayley threshold; 35 proper edge variants; 36 proper vertex variants; 37 arbitrary multiple generator subdivisions with equal path lengths; 38 subdivision parity asymptotic; 39 coprime quotient simplifications; 40 p-group large-H cocycle coefficient identities; 41 palette up to relabelling; 42 distribution of stabilizer orders; 43 sharp random threshold; 44 colour constraints on unlabelled paths; 45 line-graph reconstruction in non-simple cases; 46 weighted orbit refinements; 47 unconditional minimal support classification for all regular degrees; 48 efficient coercion to Lean; 49 asymmetric replacement fibres; 50 general lift-rank growth bounds.
