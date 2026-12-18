# Exact eventual pentagon minimum and unique minimizer

**Theorem.** For each fixed integer s >= 5 and all sufficiently large n, the unique n-vertex K_s-saturated graph minimizing the (non-induced) number of copies of C5 is K_q joined to an independent set of size n-q, where q=s-2. The exact minimum is
$
12\binom q5+12(n-q)\binom q4+6\binom{n-q}2\binom q3.
$
This addresses the pentagon portion of the eventual conjecture in Section 10 of [Chakraborti–Loh](https://arxiv.org/abs/1907.01603). It does not determine the small-order threshold or the other cycles in Problem 10.4.

Let G be a minimizer and put b=q(q-1)(q-2). Missing edges in a saturated graph have a q-clique in their common neighborhood. The displayed join is saturated; count its pentagons by 0, 1 or 2 independent vertices. This is an O(n²) upper bound, with leading coefficient b/2. Constants below depend only on s.

## 1. Linear edge budget (direct pentagon proof)

Fix an edge uv and put W=N(u) intersect N(v). For each w other than u,v outside W, there is a pentagon through uv and w. If w is adjacent to neither endpoint, use v-u-x-w-y-v with distinct x in N(u) intersect N(w) and y in N(v) intersect N(w). If w is adjacent just to u, use v-u-w-x-y-v with adjacent x,y in a q-clique common to v,w, avoiding u (q>=3); reverse the roles in the other case. These cycles give at least (n-2-|W|)/3 distinct copies through uv. If |W|>=n/2-1, the K_s-free graph on W has at least Omega(n²) nonadjacent pairs, by Turan's theorem. Each missing xy in W has a common neighbor z outside {u,v}, since it has a common q-clique with q>=3. Orient the unordered pair by an arbitrary fixed order and use u-v-x-z-y-u. The oriented path remaining after the edge uv identifies x and y, so the cycles are distinct. In either case uv is in Omega(n) pentagons. Summing over edges, each pentagon counts five times, so |E(G)|=O(n).

## 2. From almost-all good pairs to one near-spanning common clique

Let L be the vertices of degree at most sqrt(n) and H its complement. Then |H|=O(sqrt(n)). Call a pair admissible if it is nonadjacent, lies in L, and has no common neighbor in L. All but O(n^(3/2)) pairs are admissible: use the edge budget, the bound on H, and sum binom(deg(x),2) over x in L, which is at most sqrt(n) times |E(G)|.

An admissible pair x,y generates at least b pentagons with exactly those two vertices in L: pick three distinct clique vertices a,c,d in the common neighborhood and take x-a-y-c-d-x. The length-two side identifies a, and the endpoints x,y can be ordered canonically, so different choices give distinct copies. If the common neighborhood has an extra vertex outside the chosen q-clique, use it on the length-two side with the length-three side inside the clique for at least one additional pentagon. Across pairs these counts are disjoint because the low vertices in the cycle identify the pair. The join upper bound is b*binom(n,2)+O(n) and there are binom(n,2)-O(n^(3/2)) admissible pairs. Hence, except for O(n^(3/2)) bad pairs, pairs are admissible and their full common neighborhood is exactly a q-clique. Call these remaining pairs good.

A vertex x of bounded degree and with only O(sqrt(n)) bad partners exists by two Markov bounds, since the average degree is O(1) and average bad partner count O(sqrt(n)); choose each cutoff more than three times the corresponding average. Among the good partners of x, one q-clique T in N(x) occurs as the common neighborhood for Omega(n) of them: there are only a bounded number of q-subsets of N(x). Take I to be the full common neighborhood of T in G. It contains those partners, and is independent because an edge inside I would create K_s. Write S=V(G) minus (T union I), and m=|S|. Each v in S has at most z=O(n^(3/4)) neighbors in I: every pair of such neighbors shares T and v, so is bad.

In fact m=o(n). If v in S has degree at most n^(1/8), any good pair vu with u in I must share a neighbor outside T because v is not complete to T and their common neighborhood is a q-clique. Any such neighbor lies in S (nothing in I is adjacent to u). Therefore there are at most deg(v)*z=O(n^(7/8)) such good partners, while |I|=Omega(n). The O(n^(3/2)) global bad pairs then permit only O(sqrt(n)) such v. At most O(n^(7/8)) vertices have larger degree by the edge budget. This supplies the stability step that the older odd-cycle argument did not infer for two low vertices.

## 3. An additional pentagon for every nonedge from I to S

For u in I and v in S nonadjacent, fix a common q-clique Q. The b clique-based pentagons as above have exactly one vertex of I, namely u. In any such pentagon the only possible S terminal is v: the three other vertices all meet u. Thus baseline families for different exposed nonedges are disjoint, also disjoint from all pentagons in I union T.

Take t in T nonadjacent to v, and take a common neighbor a of v,t, which exists by saturation. Choose x in Q different from a. The cycle v-a-t-u-x-v is simple: t is not in Q, v is not adjacent to u or t, and a is different from v,t,u. This extra cycle is not a baseline cycle for any exposed nonedge. If a is in I it has two I vertices; otherwise u is the only I vertex. Its only potential S terminals nonadjacent to u are v or a. The terminal v fails because t is nonadjacent to v, while a (if eligible) fails because v is nonadjacent to u. In a baseline cycle all three other vertices are adjacent to both terminals. The extra cycle also lies outside I union T because it contains v. Each distinct extra cycle can be charged at most five times, since its charged pair is one of the five nonconsecutive pairs around that cycle.

Consequently G contains at least the exact join count for |I|, plus (b+1/5)m(|I|-z) pentagons. The join on n vertices has precisely the join count for |I| plus
$
b m|I|+b\binom m2+12m\binom q4 .
$
For m>0 the difference divided by m is at least |I|/5 - (b+1/5)z - b(m-1)/2 - 12*binom(q,4), which is positive for sufficiently large n since |I|=n-o(n), z=o(n), and m=o(n). Thus m=0 and G is the claimed join. QED.
