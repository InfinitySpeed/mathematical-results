# Integer crossing-count refinements at nine intermediate orders

These deductions use the five published affine inputs already used in
[the exact-sampling calculation](../../results/geometry/discrete-geometry/unit-distance/finite-exact-sampling/README.md).
They do not require the stronger structural claims of Uyar's preprint.
The new upper bounds improve that prior verified calculation by one edge
at each of the following orders:

| Points | Earlier bound | Refined bound |
|---:|---:|---:|
| 134 | 911 | 910 |
| 138 | 950 | 949 |
| 193 | 1,528 | 1,527 |
| 239 | 2,067 | 2,066 |
| 243 | 2,116 | 2,115 |
| 246 | 2,153 | 2,152 |
| 251 | 2,215 | 2,214 |
| 286 | 2,663 | 2,662 |
| 291 | 2,729 | 2,728 |

For a good crossing-minimal drawing of a simple graph, restrict to a
uniform k-subset of its n vertices. If T is the integer number of sampled
edges, the crossing count in the induced drawing is at least F_k(T), the
maximum of zero and the integer ceilings of all five published affine
lower bounds at order k. Test an affine minorant L at **every integer**
0 through binomial(k,2), verifying L(t)≤F_k(t) pointwise. Then the
expectation of crossings is at least L(E T), by linearity. Meanwhile each
crossing survives with probability p4=(k)_4/(n)_4 and E T=m(k)_2/(n)_2.
Hence the original simple graph has crossing number at least the integer
ceiling of L(m(k)_2/(n)_2)/p4.

The two endpoints in each row of the verifier encode the claimed affine
minorant; the verifier does not assume convexity of the raw integer
ceiling function. It independently checks every integer t, recomputes all
finite sampling probabilities and compares the resulting crossing lower
bound against the wedge-adjusted upper bound. The older upper bound on
u(n−1) is replayed too: in every rejected case deleting a vertex of degree
at most two would already contradict it. This justifies applying the
circle-arc comparison to a graph of minimum degree at least three. As in
the previous pipeline, the small-order starting values use the cited
24-point premise.

Run `python3 discrete_minorants.py` from this folder. See `discrete.log`
for the nine exact checks.
