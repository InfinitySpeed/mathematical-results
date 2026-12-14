# An improved certified upper bound for the order-10 Latin determinant

Let M(10) be the largest absolute determinant of a Latin square whose symbols are 1,…,10. [Gaifi, December 11](https://hexagonmath.org/pdf/2612.01277v1), gives a determinant 36,990,043,200 and upper bound 37,160,294,985. We prove the improved universal upper bound **37,141,975,365**. We do not decide optimality or improve the lower witness.

## Integral Gram gap

As in Gaifi, let G=AAᵀ and E=G−293J−92I. Then E is symmetric integral, its diagonal is zero, and every row sum is 3. Thus
`tr(E²)=30+4 Σ_{i<j} E_ij(E_ij−1)/2`.
Call an edge exceptional if its entry is not 0 or 1. Its weight in the sum is a positive triangular number. We exclude energies 30, 34, 38 and 42 by proving that no candidate integer G at those energies has a square determinant. The target condition is necessary since det(G)=det(A)²; no sufficiency is assumed.

At energy 30, E is a cubic graph. By relabelling one vertex its neighborhood can be fixed to {1,2,3}. Row recursion lists every such labelled graph. At energy 34 there is one exceptional edge of value −1 or 2. At 38 there are two such edges, which are either adjacent or disjoint. At 42 there is one edge valued −2 or 3, or three edges all valued −1 or 2. The exceptional support graphs with three edges and no isolates are a triangle, claw, path of length 3, path of length 2 plus an edge, and three separate edges.
Energy 46 was explored only under a time cap and is not excluded.

For each weighted exceptional support, label its incident vertices first. Enumerate the ordinary edges between those vertices. The connections from each remaining vertex to these first vertices form a binary column; by permuting the remaining vertices those columns can be sorted in nondecreasing binary order without changing any determinant or losing a possible completion. For each sorted attachment choice, fill the remaining simple graph by exact degree recursion, selecting the available neighbors of the earliest unfinished vertex in increasing order. This visits every requisite Gram candidate up to the stated normalizations. Every determinant is computed by fraction-free Bareiss elimination, and the independent row/subset expansion checks one representative of every distinct determinant. The four exact census counts are 133,105; 23,172; 15,438; and 233,530, with 10,361 distinct determinants in their union. Integer square root decides exact squareness.

## Sharp continuous product bound

The eigenvalue of G on the all-ones vector is 3025. Its other nine eigenvalues λ_i≥0 have sum 825, mean μ=275/3, and variance sum `Σ(λ_i−μ)²=tr(E²)−10` (Gaifi's identity). The excluded energies yield variance sum at least 36.

For nine positive entries of mean μ with variance sum at least v, the maximal product occurs at variance sum exactly v: if larger, moving each entry proportionally towards the mean increases product by strict concavity of log. At fixed v>0 a positive product maximizer has at most two distinct entries. Indeed Lagrange multipliers give `1/x=α+2βx` at each coordinate, and the sum and squared-sum gradients are linearly independent. If the two values are a<b, the multiplier gives `2β=−1/(ab)`. The second derivative of the constrained Lagrangian in a tangent direction supported with opposite signs on two b coordinates is positive, since `−1/b²+1/(ab)>0`. Thus b occurs once. A boundary point with a zero entry has zero product and cannot maximize when the two-level positive arrangement exists. The maximal product is therefore `(μ+8δ)(μ−δ)^8`, where `δ=sqrt(v/72)`.

Evaluate at v=36. The exact replay computes `d=floor(10^6 sqrt(v/72))` by integer square root of `floor(v·10^12/72)`. Using δ≥d/10^6 upper bounds the product by monotonicity on [0,μ], so this computation needs no floating approximation. Multiply by 3025, take the integer square root and round down to a multiple of 55, since every A has eigenvalue 55 and integer characteristic polynomial. This yields 37,141,975,365.

## Checks and scope
`node verify.js` validates the Gaifi lower witness, enumerates normalized low-energy matrices, independently rechecks distinct determinant values, and prints the exact bound. Additional exploratory control: 52,774 valid outputs of at most two elementary cycle trades near the seed did not improve it. Those trades are not used in the theorem. Main stages: local trades, integer Gram normalization, low-energy census, second determinant implementation and exact nonlinear conversion. No priority claim beyond the cited later searches or proof of the exact maximum.
