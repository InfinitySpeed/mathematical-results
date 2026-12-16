# Exact isolation-game values for mixtures of six arm trees

Let B(k,h) be a hub with k disjoint P7 arms attached at their centers and one additional path of h edges attached at the hub. Its order is 1+7k+h. For any disjoint union of the following six tree types (arbitrary multiplicities), let W be the sum of the doubled weights in this table.

| k | h | Order | Doubled weight |
|---:|---:|---:|---:|
| 2 | 0 | 15 | 13 |
| 3 | 0 | 22 | 19 |
| 4 | 0 | 29 | 25 |
| 3 | 1 | 23 | 20 |
| 4 | 1 | 30 | 26 |
| 4 | 2 | 31 | 27 |

The exact game length is floor(W/2) for Dominator starting and ceil(W/2) for Staller starting. This includes exactness of all disjoint repetitions of the three named lower-bound constructions T15, T23, T31; arbitrary connected rooted products are not asserted. The best forest ratio in this table is the previously published lower endpoint 27/62. The asymptotic general and connected-tree constants of Question 5.1 are unchanged.

## Finite local certificate for an unbounded family

Keep undominated endpoints of remaining edges white, their other neighbors blue, and discard all other vertices and all blue–blue edges. The local transition is to remove the selected closed neighborhood from the white set and discard newly isolated whites. Splitting into connected residual components preserves legal choices, as in [Hearn–Noohi–Strachan, Section 3](https://arxiv.org/html/2612.22705v1#S3). The continuation principle permits restricting a minimizing player to inclusion-minimal successor white sets and a maximizing player to inclusion-maximal ones: a smaller set is exactly a more-predominated state on the same board. This remains true in a union with unchanged components.

Assign to each connected residual an integer doubled upper potential u and doubled lower potential l; add either label over a disjoint union. The empty board is zero. Construct the following labels by increasing white count:
- For the upper label, let d be the minimum successor upper sum for Dominator and s be the maximum successor upper sum for Staller. Choose the smallest u with u >= s+1, u >= d+2, and u >= d+3 if u is odd.
- For the lower label, let s be the maximum successor lower sum for Staller. For each Dominator successor R, take the maximum of l(R)+3 and l(R')+4 over second moves by Staller *in R* (omit that second term if R is empty). Require l no greater than this maximum for every R. Also require l <= s+1 if l is odd and l <= s+2 if even. Choose the greatest allowed l. In the two-move term, Staller can reply in any connected piece of R.

To see the upper induction, all Staller moves drop the total label by at least 1, hence 1+floor((W-1)/2)=ceil(W/2). Dominator can drop at least 2 in any component. If W is odd, choose an odd component to drop at least 3. Either way 1+ceil(W'/2) <= floor(W/2). For the lower induction, Staller chooses an odd component when there is one, with a drop at most 1; if all are even, use a move costing at most 2. In both cases 1+floor(W'/2) >= ceil(W/2). After Dominator plays in a component, either the loss is at most 3 on one move, or a Staller reply in the same original component keeps total two-move loss at most 4. In the first case 1+ceil(W'/2) >= floor(W/2); in the second 2+floor(W'/2) >= floor(W/2). For every move the white count strictly decreases. Thus local labels certify both global bounds without enumerating multiset sizes.

The replay constructs literal tree edges, canonically roots each colored residual at every possible vertex, and takes the lexicographically least rooted encoding. It checks matching lower and upper labels on each row. Neither label is inferred from the integer minimax values: the separate minimax pass checks examples; local certificates prove all multiplicities. Code: [certificate and examples](verification/certificate.js).

A negative test is B(1,0): its isolated values (3,4) look like a possible doubled weight 7, but the lower certificate only guarantees 6, and the isolated values are not automatically additive. Predominating a single vertex of T31 also did not certify retention of its doubled lower weight 27 by this recurrence; this is not a general impossibility result.