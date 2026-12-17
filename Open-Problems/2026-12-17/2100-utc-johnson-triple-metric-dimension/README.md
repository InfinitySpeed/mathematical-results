# The Drera–Spiga conjecture for resolving triples

Let sigma(m,3) be the metric dimension of the Johnson graph J(m,3). For every m ≥ 6,

**sigma(m,3) ≥ ceil(8(m−1)/13).**

In combination with the upper bound in [Drera and Spiga, Theorem 1.3](https://doi.org/10.1007/s00009-026-03200-5), this proves their conjecture that sigma(m,3)/m tends to 8/13. It also gives **sigma(13t,3) = 8t for all t ≥ 1**. The unrestricted exact formula at the other residues is not claimed.

The key extra inequality is an incidence budget on the columns marked by singleton rows. Adding it to the relevant auxiliary-graph and mass inequalities closes the entire gap in the leading coefficient; no large computation occurs in the proof.

## Definitions and collision rule

Write L for the number of resolving triples, and for each of the m ground elements form the 0/1 row of coordinates at which it belongs to a resolving triple. Every column has exactly three ones. If two disjoint collections of rows of the same size t ≤ 3 have equal sums, their ground subsets can be extended by the same 3−t further elements (there are enough because m ≥ 6), giving a collision. Remove any common terms before using this rule.

Let z be the number of empty rows, at most one. Let A be the coordinates with a singleton row, a = |A|, and B be the rest. Weight-two row supports are edges of a simple graph on the coordinates. Let f and e count its AA and BB edges. Each B coordinate has at most one A neighbor, since two would give equal sums of a two-edge-side consisting of one edge row and the other's A singleton. Let B1 be those with such a neighbor, c = |B1|, and let B0 have size b. Then there are c AB edges, and L = a+b+c.

An all-A edge together with a zero row collides with its two singleton rows. Also two distinct AA edges give a collision: append to each the singleton rows of the other's endpoints and cancel the common terms. Thus **z+f ≤ 1**.

## Five inequalities

Let X,Y,Z,W count the weight-three rows with 0,1,2,3 coordinates in B, respectively, and let T count rows of weight at least four.

1. In the graph induced by B, there is no length-two path with distinct endpoints in B1. Appending the respective A edges gives a four-edge walk with marked ends, and the two A singleton rows give a balanced alternating collision (cancel the singleton if the marked ends coincide). Thus the graph induced on B1 is a matching, and B0 has at most b edges to B1. The degree bound three on B0 gives **4e ≤ 8b+2c**.
2. Any two overlapping AAA row supports would collide after adding the at most two singleton rows of the other's difference. Therefore **3X ≤ a**.
3. Count all incidences on A. The singleton rows already fill a slots, the AA edges use 2f, and the AB edges use c. This leaves **3X+2Y+Z+2f ≤ 2a−c**.
4. Similarly on B, the AB and BB support edges use c and 2e. Thus **2e+Y+2Z+3W ≤ 3b+2c**.
5. The global incidence budget is **a+2c+2e+2f+3(X+Y+Z+W)+4T ≤ 3L**.

## Exact certificate

Add the displayed inequalities with weights 1, 1, 1, 4, 6 in that order. Using L=a+b+c and m=z+a+c+e+f+X+Y+Z+W+T, collecting terms yields

[
**24m+b+3Z+6W ≤ 39L+24z+10f ≤ 39L+24.**
]

The last step uses z+f≤1. This proves the claimed finite lower bound. If a resolving family has neither a zero row nor an AA edge, the certificate directly gives 24m+b+3Z+6W≤39L. In general the matching upper coefficient 8/13 is from Drera–Spiga, not new here.

## Verification

Run `node verification/check.mjs`: two exactly enumerated panels at m=5 and m=6, 1,049,600 candidate resolving families in all. It tallies the support statistics and independently checks the exact coefficient identity for 31,847 of the valid families, plus 1,055 random resolving families through m=29. The source constraints are also proved above; neither the LP finder nor the finite tests are used as an all-order proof.
