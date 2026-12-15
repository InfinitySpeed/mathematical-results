# Spine absorption for countable modular substitutions

**Theorem.** Let Q be any countable poset and replace each index i by a nonempty countable poset P_i. Between distinct fibers, all points of P_i are below all points of P_j if i<j in Q, and incomparable if the indices are incomparable. Let I be a chain of indices of infinite fibers, each with a spine and infinitely many parts in its associated antichain partition. Let R be the indices outside I comparable with every element of I. If the induced substitution over R has a spine, then so does the full substitution. The empty residual is allowed.

In particular, suppose the substitution has finite width, every infinite fiber has a spine, and the subposet of **finite-fiber indices** has finite intervals. Then the substitution has a spine. The original quotient need not have a known spine. In the special case without finite fibers, the result works whenever each infinite fiber has a spine with infinitely many antichain parts. This does not resolve the general bounded-width fishbone conjecture.

## Proof

Use the given chain and antichain partition on every selected fiber, and use the given residual chain and partition over R. The union of the chains is a chain: selected indices form a chain, and every residual index is comparable with each selected index. Each initial part meets the combined chain. Distinct chain points cannot belong to a common antichain, so each part has exactly one chain point.

For every remaining point choose one i in I whose index is incomparable to its index. Such an i exists by the definition of R. The point is incomparable to every vertex of P_i. For each chosen i assign the points sent there to distinct parts of that fiber's antichain partition. This is possible because there are at most countably many points, and infinitely many parts. Each part still is an antichain and still meets the same chain. All points have now been assigned and the parts are disjoint.

For the finite-width conclusion, choose a maximal chain in the subposet of infinite-fiber indices. An infinite index omitted from the chain is incomparable with at least one selected index, otherwise it could be added. Thus every residual index is finite-fiber. Intervals in the residual substitution are finite: an interval inside one fiber is finite, and one spanning two fibers can use only indices from the corresponding finite interval of the finite-fiber-index subposet. The residual is FAC since the whole substitution has finite width. Duffus–Goddard's finite-interval theorem, as stated in [Zaguia, Theorem 3](https://doi.org/10.1016/j.disc.2024.114139), gives its spine. In an infinite finite-width fiber a partition into antichains has infinitely many parts, so the first claim applies.

## Scope example

Let F be the disjoint union of a four-element N poset and an isolated element. Let Q be the ordinal sum of a sequence of copies F_i (i=0,1,2,…) with one singleton between consecutive copies. Replace every point of F_i by a chain of order type omega-star, and keep the intervening singleton fibers. This has width three, includes induced N's, and has two incomparable infinite fibers in each copy. Its incomparability graph therefore is not locally finite; it also has infinite order intervals. The finite-fiber-index subposet has order type omega, with finite intervals.

A maximal chain formed by choosing a maximal chain in each F_i, all points of each chosen fiber, and the intervening singleton points is saturated. Group the singleton after layer i with its selected fibers. Each group is an infinite reverse well-ordered chain, and the maximal chain is the ordinal sum of omega such groups. Thus this example also violates the vacillation condition in [Hollom's Theorem 1.3](https://arxiv.org/html/2607.02500v2). The absorption theorem supplies a spine. This only shows that the cited hypotheses do not directly subsume this example; no claim is made that a different known gluing argument cannot treat it.

## Limits and finite controls

One cannot simply take any maximal quotient chain: in the disjoint union of a singleton and an infinite chain, picking the singleton is maximal by inclusion and its one antichain cannot absorb the entire chain. Cardinal demands for uncountable outside fibers are not addressed. Finite-fiber indices may behave badly when their residual intervals are infinite; the theorem makes that obligation explicit rather than discarding it.

The replay uses finite proxies for infinite supplies, with surplus distinct antichains. It computes a chain and rank partition of each finite residual by exact longest-chain DP, explicitly adds every remaining point, and checks every resulting antichain, the entire spine, and exact partition membership. It is not a finite test of the infinite conjecture.
