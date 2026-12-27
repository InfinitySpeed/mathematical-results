# Exact higher-rank word-matrix content in two cases

**Status.** Computer-assisted all-time formulas for multiplicity unit t=1 at ranks 3 and 4, plus a general proof of eventual periodicity of the correction to the exponent. The exact sequences for arbitrary rank and multiplicity remain unresolved here. See [the literature review](literature-gate.md), especially McBee, Theorem 2 and its scope paragraph; this is a follow-up to that preprint, not a claim about Rota's conjecture or its exterior transfer.

Write c_m for the positive gcd of the entries of T^(m+1)−T^m. For t=1:

* Rank 3: c_0=1 and for m≥1, c_m=2^(m−1+[m≡0 mod 4]).
* Rank 4: c_0=c_1=1 and for m≥2, c_m=2^(m−2+[m≡0 or 1 mod 24]).

Thus neither endpoint of McBee's sandwich is always the exact answer even at rank 3. At rank 4 the lower endpoint is attained on 22 of 24 residues and missed by exactly one factor of 2 on the other two. The vector periods certified modulo 4 are 8 and 48 respectively; the smaller displayed periods belong to the valuation patterns only.

## Orbit proof and induction certificate

Fix one target word w. The matrix commutes with simultaneous permutations of positions, and those act transitively on the columns. Thus the gcd of the column with target w gives the whole matrix content. In that column, vectors are constant on the stabilizer orbits of w. Encode an orbit by A_ij, the number of positions with fixed letter i in w and current letter j. Both sets of margins are h_i=(a−i)t, and every such table is realizable. The diagonal table corresponds to w itself.

At a step the forced positive letters shift down; independently fill the A_i0 zero positions in each row across new letters with counts b_ij. The row sums of b are A_i0 and each column sum is t, since the forced shift leaves deficit t for each letter. The multiplicity of a chosen b is the product over i of A_i0! / product_j b_ij!. Add the sign (-1)^(t a(a−1)/2) to each transition weight. This gives an integral orbit matrix B acting on functions of the current word. For t=1 the certificate visits 12 and 261 tables; the independent verifier maps every labelled word to a table and confirms those are the full orbit counts.

Now let t+1 be a positive power of p and b=a−2. For m=b+i, set u_i=p^(−i) B^(b+i)(B−I)e, where e is the diagonal-table indicator. McBee's Theorem 2 gives u_i integral; u_(i+1)=(B/p)u_i. In the p-adic module Z_p^n, the span L of all u_i is a finitely generated free module of rank r≤n and B/p preserves L. Cayley–Hamilton on L gives a monic degree-r recurrence with Z_p coefficients on the iterates and on their fixed lag differences. Therefore, checking u_(i+P)−u_i≡0 mod p^k in the ambient module for i=0,...,n−1 certifies it for all i: apply the recurrence to that difference in the ambient module. No ability to divide a modular equality by p is used.

For t=1 the verifier proves the cited equalities for P=8,48 and k=2, with no all-zero normalized vector modulo 4 in either period. The first p-adic digit distinguishes the raised residues. The small m are exactly in the initial trivial range of McBee's Theorem 2. Run `node verify.js`. All matrix arithmetic is BigInt; the independent replay enumerates every labelled word and every successor (no orbit weights) and compares the gcd in 57 rank-3 and 56 rank-4 times.

## General eventual periodicity

For arbitrary a≥2 and positive prime-power t+1=p^s, the map B/p acts on the finite module L/p^(a−1)L, with at most p^((a−1)r) states. Its orbit starting at u_0 is eventually periodic. Reduction from L into the ambient module modulo p^(a−1) respects this periodicity. The correction v_p(c_(b+i))−i lies in [0,a−2] by McBee's two bounds and is determined by this reduction, so it too is eventually periodic. The sum of the preperiod and period of the state orbit is at most p^((a−1)r). This uses any orbit matrix over the full contingency-table set, whether or not the particular closure algorithm visits it. In the non-prime-power case the cited theorem already gives c_m=1 identically. This finite-state theorem does not determine the period for general a or t.

## Investigation ledger

1. Orbit enumeration and exact gcd discovery: Ten parameter pairs evaluated through m=12, plus a separate capped attempt at rank 5, t=1. Both a uniform lower-endpoint and a uniform upper-endpoint formula are false; same-prime invariance across t was observed at rank 3 for sampled prime powers (not proved). Sampled formulas at other primes are not claimed.
2. Modular-lift hypotheses: rank 3 and 4 modulo 4 pure vector periods 8 and 48 survived and were promoted to all-time results. Short-period direct modulo-p² matches for several other parameters did not certify; no inference of nonperiodicity. A separate exact finite-state argument proves eventual periodicity for all a,t, not pure periodicity.
3. Independent replay: 113 labelled-word time checks, no disagreement; 273 vector congruences seed induction, and 56 residue checks establish the valuation patterns. These checks are not 442 separate mathematical hypotheses. The run did not complete 50 distinct hypotheses, solve all parameter values, or verify priority beyond the literature review.
