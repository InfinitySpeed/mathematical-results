# Exact finite all-length certificate

The residual state (b,d) and boundary conditions are as in [LUCAS-CRITERION.md](LUCAS-CRITERION.md), §1. The transfer and induction by translated complete-profile equality are prior methods used by Fang; this file explains our faster implementation and independent verifier.

## Compressed DP and independent reference

With last column b, the residuals occupy exactly the mixed-radix box of digits 0≤d_i≤H_i(b). Its offsets are fixed at every width. Store the minimum weight for each pair (b,d), or an infinity sentinel. The only reachable residual immediately after the first column is H(b), with cost the sum of b. A right boundary contributes nothing, so minimize over the states with residual zero.

Let P_b(c) be the minimum cost among old residuals d≤c. The array of constrained minima can be calculated by coordinatewise prefix minima over b's residual box; use min(c_i,H_i(b)) as the lookup digit. For each of the (k+1)^(2h) ordered column pairs b,c, move this cost to new residual max(0,H(c)−b) and add the weight of c. This computes the exact complete vector.

In the block implementation, split the row digits into three contiguous blocks, precompute each block's contribution to both lookup indices, and sum those contributions. Each height/demand state table is invariant under vertical reversal (the initialization and transfer are invariant). A new column and its reflection therefore have equal entries after reversing the residual. Compute only one representative new column and reflect onto the other, while retaining every possible old column; self-reflecting new columns are treated with all their residuals. The block transfer is an exact algebraic implementation of the same update, not a heuristic.

Independently, store the exact previous two columns (a,b), with b's requirement not yet discharged. For each b,c, impose the original local inequality directly: a≥max(0,H(b)−c), and minimize over a. Implement this by a coordinatewise suffix minimum on the full (k+1)^h box of values of a. There is no clipped residual state here, and the same original inequality is used at the right boundary. At width t+1 its full vector is determined by the residual vector at t, so the independent vector comparison for a translated residual equality at t uses t+1.

## Infinite induction

The map from one vector to the next commutes with addition of a common constant, respecting the infinity sentinel. If V_(t+p)=V_t+g component-by-component, the identity propagates at every subsequent step by induction. All exact lists in the record were certified by comparing every component at a stated pair of widths, not by accepting a hash collision. The terminal optimum is a minimum over a fixed set of indices, so the same recurrence applies. The shorter scalar recurrences in the receipt are verified on a whole complete-vector period and backwards over the explicit values; thereafter the full recurrence proves them for all lengths.

For every fixed h,k a complete-vector recurrence must eventually occur. After three appended columns from any state every target state is reachable at cost at most 3hk (see the all-k connector). Let a_n be the minimum of the vector at width n. Costs are nonnegative, so a_n is nondecreasing. All coordinates at n≥4 are between a_n and a_(n−3)+3hk≤a_n+3hk. Thus the normalized vector has a finite alphabet and the same deterministic normalized update at each step. This argument alone gives neither a practical cutoff nor the exact period; computed records use direct equality, and the zero-gap finite-period theorem gives a separate effective bound in the regime where it applies.

## Optimal bulk laws from exact reduced costs

Given a certified vector shift by g in p steps starting at t, form the integer potential
```
U(s)=min_{0≤i<p} ( p V_(t+i)(s) − g(t+i) ).
```
All listed complete profiles are finite by the all-k connector. The p normalized vectors form a cycle under the translated scaled transfer, so their componentwise minimum is fixed by it. Thus every transition s→v of cost c has reduced cost p c−g+U(s)−U(v)≥0. A cyclic word attains mean g/p if and only if every edge on it has zero reduced cost. The code computes all these edges exactly: first compare the prefix minimum over eligible old residuals against U(v), then enumerate only the attaining old residuals when equality holds. Each closed walk lies wholly inside a cyclic strongly connected component of this directed graph. If each such component is a simple cycle, their recorded column words classify all optimal periodic laws up to repetition and rotations. Branching components, if any, are reported as such, rather than as one cycle. Word weights and the literal closed neighbourhoods are checked independently.

For the certified bulk regimes:
- Height 7, demand 2 has one simple critical cycle, of length 11 and weight 34. A cylinder attains 34n/11 exactly at multiples of 11, and there are then 11 labelled optima (one orbit under translations).
- Height 8, demand 2 has one simple critical cycle, of length 26 and weight 92. A cylinder attains 46n/13 exactly at multiples of 26, with 26 labelled optima; its open-strip sequence has a smaller recurrence period 13.
- Height 6, demand 2 has two critical components, both on 17 vertices with 18 edges. In each, one vertex is the unique branching point, and the two first-return words to it have length 15 and weight 41. No other first return is possible because all other internal exits are forced. A cylinder attains 41n/15 exactly at n=15m; there are 30·2^m labelled optima. In fact, for each component there are 2^m walks based at the branch. A general marked walk visits the branch at m positions; rotating to a marked branch visit counts each based walk n times. Hence there are (n/m)2^m walks per component. Each closed walk corresponds to one labelled column word since its states are determined by consecutive columns.
- Height 5, demand 3 has two simple critical cycles of lengths 6 and 12; the counts at the bulk value are respectively 6 for n congruent to 6 modulo 12 and 18 for multiples of 12. The all-parameter criterion independently requires 6|n.
