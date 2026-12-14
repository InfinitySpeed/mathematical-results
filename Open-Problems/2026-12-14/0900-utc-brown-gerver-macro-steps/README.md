# Subdivision choices in the three-dimensional Brown–Gerver–Ramsey walk

In [Cambie–Kalviainen–Shallit, arXiv:2609.20366](https://arxiv.org/pdf/2609.20366), Theorem 10 avoids seven collinear vertices and Remark 11 gives a six-point line in their particular three-dimensional walk. We determine which elementary changes can evade that example and provide a finite positive witness. No infinite improvement is claimed.

Use their fixed point of the return morphism 0→01, 1→0020, 2→034, 3→00224, 4→03220. A symbol 0 or 1 moves one unit in direction 0 or 1; each 2 moves in directions 0 and 2, and each 3 or 4 in directions 1 and 2. At every such two-step move choose the order freely. The macro endpoints do not depend on these choices.

- Each of the eight independent fixed order choices for letters 2,3,4 has a six-point line by unit step 110. The verifier derives the actual counterexample line for each.
- A choice determined only by the central letter and the immediately preceding symbol, the following symbol, or the pair of those neighboring symbols, already fails within 600 macro steps. This is exact finite exclusion of these entire policy classes.
- A choice determined only by the central letter and the macro-step index modulo p fails in the 1,100-macro prefix for p in {1,2,3,4,5,6,7,9,12}. Other tested moduli at most twelve pass that finite window only.
- An unrestricted adaptive choice realizes a prefix of 1,800 macro steps (2,366 unit steps) with no six collinear vertices. The certificate is a compact list of choice bits. This is not a statement about extensions beyond that prefix.

## Verification method

For each macro endpoint take its fixed candidate point, and at each two-step position include its two possible intermediate points with complementary literals. Express the chosen policy by identifying any literals which are required to share a choice. For every set of six collinear candidate points, append a clause forbidding the simultaneous presence of all six. A candidate set containing opposite literals is already impossible and can be dropped. The list is exhaustive: every actual line with six vertices has an earliest selected point, and later points have nonnegative coordinate differences; group later points by their primitive direction from that anchor. Multiple candidates at the same time cannot be picked simultaneously. The exact Boolean search is ordinary unit propagation and branch on both values of a variable. For the finite adaptive witness (566 variables, 353 clauses), the standalone checker also verifies the geometric property directly rather than trusting this search: each pair contributes reduced rational slopes in the first two coordinates divided by the unit-step time difference. A third slope is determined by the sum of coordinates equaling time, so five equal later slopes from one anchor are equivalent to six collinear vertices.

Run `node verify.js`. Four rounds cover fixed order, one-symbol contexts, periodic restrictions and adaptive subdivision. The infinite three-dimensional no-six problem remains open.
