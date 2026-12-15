# Exact integer domination on eight open strips and their cylinders

Fix a height h and demand k. Every vertex label is an integer from 0 to k, and the sum on each closed neighborhood is at least k. Write O(h,k,n) for the minimum weight on the open rectangle P_h square P_n and C(h,k,n) for the minimum weight on the cylinder P_h square C_n (n≥3). These are not bootstrap percolation, Roman domination or the ordinary minimum dominating set.

We determine **both exact functions** for eight parameter pairs. Every open formula holds at all positive n, and every cylindrical formula at all n≥3. One example is demand two on nine rows:
```
O(9,2,n) = 4n+2,
C(9,2,n) = 4n + [n in {3,4,7,8}].
```

## 1. The formulas

For each open row below let a be the listed starting width, p the period and s its shift. For n≥a the answer is floor(sn/p) plus the entry at index n mod p in the offset vector (indices start at 0). The preceding values are listed in increasing width.

| (h,k) | a | (p,s) | offset vector | widths 1 through a−1 |
|---|---:|---|---|---|
| (4,3) | 19 | (10,28) | 2,3,3,2,2,2,3,3,3,2 | 6,8,10,12,16,19,21,24,27,30,32,36,38,41,44,47,50,52 |
| (4,4) | 13 | (7,26) | 2,3,3,3,3,3,3 | 8,10,14,16,22,25,28,32,36,40,43,48 |
| (5,3) | 1 | (3,10) | 2,3,3 | none |
| (6,2) | 17 | (15,41) | 2,2,2,2,3,2,2,2,3,2,2,2,2,2,2 | 4,7,10,13,15,18,21,24,26,29,32,34,37,40,43,46 |
| (6,3) | 4 | (5,20) | 2,3,3,3,3 | 6,11,14 |
| (7,2) | 9 | (11,34) | 3,3,3,3,3,3,3,3,4,3,4 | 6,8,11,14,18,21,24,27 |
| (8,2) | 19 | (13,46) | 3,3,3,4,3,4,3,4,3,4,3,4,3 | 6,9,13,16,20,24,27,31,34,38,42,45,49,52,56,59,63,66 |
| (9,2) | 1 | (3,12) | 2,2,2 | none |

Thus, for instance, the open five-row demand-three value is ceil(10n/3)+2 for all n, and the open six-row demand-three value is 4n+3−[5 divides n] from n=4.

| (h,k) | exact C(h,k,n), n≥3 |
|---|---|
| (4,3) | ceil(14n/5) |
| (4,4) | ceil(26n/7)+[n=4] |
| (5,3) | ceil(10n/3)+[6 does not divide n and n not in {4,5,10}] |
| (6,2) | ceil(41n/15)+[n in {4,12}] |
| (6,3) | 4n+[n in {3,4,7,8,9,13,14,19}] |
| (7,2) | ceil(34n/11)+[n mod 11 in {6,8,9,10} and n≠6] |
| (8,2) | ceil(46n/13)+[ (n mod 26 in R and n not in B) or n in A ] |
| (9,2) | 4n+[n in {3,4,7,8}] |

Here for the eight-row case R={1,5,8,9,12,13,16,19,20,23,24}, A={3,7,14,17,21,25}, B={5,8,12}.

## 2. Open strips: a full-vector proof

For a column b let r(b) be its residual demand after subtracting the labels in its vertical closed neighborhood, clipped at zero. A state (b,d) also records the positive unmet residual after counting the left column, so 0≤d≤r(b) coordinatewise. A move to c is allowed exactly when c≥d, and moves to (c, max(r(c)−b,0)) with cost |c|. At width 1 the state is (b,r(b)) with cost |b|. The answer at any width is the least value at a state with d=0. This is equivalent to the original local constraints, including the two absent boundary columns.

The main implementation does a coordinatewise prefix minimum over d for each b, then tries every pair b,c. This avoids explicit access to all cubic triples. The independent implementation keeps the literal pair (a,b) of adjacent full columns and uses suffix minima over a, working at the full uncompressed state space. Its boundary test is a≥r(b). We compare every scalar value along both paths and every entry at the certified shift, not just output optima.

| (h,k) | compressed full-vector equality at widths m→m+p | shift | compressed states | full pair vector length |
|---|---|---:|---:|---:|
| (4,3) | 24→34 | 28 | 2,113 | 65,536 |
| (4,4) | 35→42 | 26 | 8,382 | 390,625 |
| (5,3) | 19→22 | 10 | 12,955 | 1,048,576 |
| (6,2) | 30→45 | 41 | 6,538 | 531,441 |
| (6,3) | 32→37 | 20 | 79,410 | 16,777,216 |
| (7,2) | 24→35 | 34 | 26,802 | 4,782,969 |
| (8,2) | 34→47 | 46 | 109,872 | 43,046,721 |
| (9,2) | 38→41 | 12 | 450,410 | 387,420,489 |

At the indicated m and m+p, the second vector equals the first plus s everywhere, with infinity preserved. The homogeneous min-plus transition therefore propagates this equality to every later width by induction. In the literal pair implementation we check the corresponding equality one step later; after taking a new column the more detailed pair vector is reconstructed from the compressed vector by the same minimization. For example, the literal pair vector at 30 and 45 does not itself translate in the six-row demand-two case, even though its compressed version translates; this is why the independent test uses 31 and 46. Earlier scalar cutoffs and offset vectors in the table follow by checking the finite overlaps to these entrywise shifts.

## 3. Cylinders: exact lower bounds and finite unary languages

A closed length-n walk in the state graph is equivalent to a cylinder labeling: a state's deficit is fixed by the preceding column, including the seam. The walk cost counts every column once. In particular we use n≥3, so left and right neighbors are different vertices in the cycle.

Let V_j(x) be the open-prefix vector and suppose V_(m+p)=V_m+s. Define the integer potential
```
P(x)=min_{m≤j<m+p} (p V_j(x)−s j).
```
All states are reachable: after an all-k column, take the preceding column r(b)−d and then b. Consequently P is finite (also in the computed certifying vectors). For any arc x→y with column cost w, the entrywise equality lets its one-step transition wrap the p-phase window, and proves
```
e(x,y)=p w−s+P(x)−P(y) ≥ 0.
```
The replay independently checks this inequality on all arcs using prefix minima. On a closed walk its total defect is pW−sn. Therefore `ceil(sn/p)` is always a lower bound.

To decide whether defect zero can occur at length n, keep the zero arcs. Every zero closed walk stays within a strongly connected component. A simple directed cycle gives exactly its multiples; on a nonsimple component we multiply the entire Boolean path matrix by its adjacency matrix until **two full** Boolean matrices repeat. This proves an exact unary periodic language, including the short exceptions. The replay compares these languages; the zero-defect sets for n≥3 are:
```
4,3 : 5 | n                 4,4 : 7 | n
5,3 : 6 | n                 6,2 : 15 | n
7,2 : 11 | n                8,2 : 26 | n
6,3 : n not in {3,4,7,8,9,13,14,19}
9,2 : n not in {3,4,7,8}.
```

For positive defect e up to a fixed budget, restrict to arcs with defect at most the budget and to their individual strongly connected components. Any relevant closed walk remains in one such component and uses a positive arc. Start with that arc and ask for an exact-cost return walk. The resource coordinate decreases from remaining defect to zero; reachability in this lifted digraph filters the allowed states. Then iterate the full set of possible resource states by walk length until it becomes empty or an identical set repeats. This is another exact finite unary language. The verified budgets are 2 at (5,3), 5 at (7,2), and 13 at (8,2). For example (5,3) has defect 1 only at length 5 and defect 2 only at lengths 4 and 10 (ignoring length 1); (7,2) has no closed walk of defect 1, 2 or 3, and defect 5 only at length 6. The complete language certificates, including the 26-residue pattern of (8,2), are in the data file and independently regenerated by the verifier. For just three isolated lower bounds it is simpler to compute length-constrained reachability directly: at (6,2), widths 4 and 12 exclude defects at most 1 and 3, respectively; at (4,4), width 4 excludes defect at most 1.

Those languages prove the cylindrical *lower* tables above. For upper bounds, accepted languages already provide witnesses at their certified defect. At the other lengths use the explicit small labeled boards or the anchored witness words. An anchored return word of length n can be followed by any number of zero-defect loops at the same state, increasing length by their common period and weight by exactly the corresponding density multiple. The certificate stores literal columns of the loop and the base walks. The replay recomputes labels and closed neighborhoods, verifies the common seam state, and checks all residues and short exceptions. All residual languages stabilize well before the cutoff of the arithmetic replay, and the last residue band of upper witnesses then propagates by these loops. The positive witnesses were produced by a state-anchored dynamic program and some integer-programming feasibility calls for small cases; **no negative optimizer verdict is used**.

## 4. Stability of the cylinder language

The certificate also gives an explicit error budget. Contract all strongly connected components of the zero-arc graph, producing a DAG, and mark as critical the components that contain a cycle. Call a transition standard if it is a zero arc lying inside one critical component. Let H be one plus the largest number of intercomponent zero arcs along any zero path. For any feasible cylinder of weight W,
```
number of nonstandard three-column windows ≤ H · (pW−sn)/gcd(p,s).
```
Indeed the normalized arc slacks are nonnegative integers (the constructed potential is divisible by gcd(p,s)). The number ℓ of positive-slack edges is bounded by the defect. Between the ℓ positive edges of a cyclic walk, each zero run crosses at most H−1 component boundaries, and all its other edges are standard. A wholly zero walk lies entirely in one critical component. The pair-state information for a window is determined by its three actual columns, so the inequality concerns the labeling itself.

Exact condensation longest-path weights give H=14,25,17,26,40,16,23,51 in table order (4,3),(4,4),(5,3),(6,2),(6,3),(7,2),(8,2),(9,2). These are certified constants, not claimed sharp. For instance on nine rows at demand two, with cylinder weight 4n+t at most 51t windows can lie outside the zero-defect periodic languages.

## 5. Reproduction and scope

The standard-library replay verifies all small labels, pumps compatible returns, checks the lower languages and checks 2,384 consecutive cylinder widths across eight families (the comparison then propagates by the proven recurrences). Its full option recompiles the two transfer engines independently, checks the 387,420,489-entry pair vector in the largest case, reproduces all potential/zero/shortest-resource languages, checks all raw exact counts and proves the finite exclusions. No hand-picked numerical extrapolation is used. See [STATE-OF-THE-ART.md](STATE-OF-THE-ART.md) for the Lee–Liu and MathLab baselines. This does not give a closed formula with unrestricted h and k, or a classification of all minimally weighted nonzero-defect labelings.
