# A saturation restriction at the first open dense boundary

Let G be a finite oriented graph, δ its minimum outdegree, L its set of vertices of outdegree δ, and ℓ=|L|. For a target x, let T(x) consist of all vertices other than x which do not send an arc to x. Put q(x)=|T(x)|−δ. Let P(x) consist of sources from which x cannot be reached in at most two steps, excluding x itself. The dense-case preprint's fixed-target argument shows that each v in P(x) has {v}∪N⁺(v) contained in T(x), and when P(x) is nonempty, p=|P(x)|≤2q(x)−1. This follows by comparing δp arcs with at most p(p−1)/2+p(|T(x)|−p).

## Saturated sets are pairwise disjoint

Call P(x) saturated when p=2q(x)−1≥1. Equality in the arc count shows that every vertex of P(x) has outdegree δ, P(x) induces a regular tournament of internal outdegree q(x)−1, and all arcs from P(x) into S(x)=T(x)∖P(x) are present.

Suppose two saturated sets P₁,P₂ share v. Set Oᵢ=N⁺(v)∩Pᵢ. These two sets must be nested. Otherwise choose a in O₁∖O₂ and b in O₂∖O₁. Because both are outneighbors of v, b belongs to S₁ and a to S₂. The complete outgoing cuts require both a→b and b→a, impossible. Take O₁⊆O₂ after relabeling.

Every w in P₁∖({v}∪O₁) sends an arc to v and must receive one from some a in O₁: otherwise w would have at least 1+|O₁|=q₁ outgoing arcs inside P₁, exceeding q₁−1. Since a lies in P₂, w belongs to T₂; since w is not an outneighbor of v, it cannot lie in S₂. It lies in P₂. Together with O₁⊆O₂ this gives P₁⊆P₂, and T₁=P₁∪N⁺(v)⊆P₂∪N⁺(v)=T₂.

The target x₁ is not in T₁. If x₁ lay in T₂, it would be in P₂ because S₂⊆N⁺(v)⊆T₁. By the definition of T₁, it would have to dominate every vertex of T₁∩P₂ in the tournament P₂. That intersection has |P₁|+|O₂∖O₁|=q₁+q₂−1 vertices, more than q₂−1. So x₁ is outside T₂. For x₁≠x₂, the facts that x₁ is outside T₂ and x₂ is outside T₁ require antiparallel arcs. Thus distinct targets cannot have intersecting saturated sets. In particular at most floor(ℓ/3) targets are saturated with q≥2.

## A necessary deficit, and an infinite boundary case

Let p(x)=|P(x)|, I=∑ p(x), Q=∑ q(x). If q=0 or q=1, p≤q. If q≥2, p≤q+(q−2) plus one for saturation. Summing and using disjointness yields

I ≤ Q + floor(ℓ/3) + ∑ₓ max(0,q(x)−2).

Now suppose n=2δ+3 and no vertex is Seymour. Write r(v)=d⁺(v)−δ, and m₁=|{v:r(v)=1}|. Counting by sources, each v with r=0 has at least three unreachable targets, and each with r=1 at least one, so I≥3ℓ+m₁. Since Q=2n−∑r, subtraction gives

I−Q ≥ ℓ + ∑ᵥ max(0,r(v)−2).

Combining the inequalities, and using q(x)−2=δ−d⁻(x), gives the necessary condition

**∑ₓ max(0,δ−d⁻(x)) ≥ ℓ−floor(ℓ/3) + ∑ᵥ max(0,d⁺(v)−δ−2).**

In particular, at n=2δ+3, every oriented graph whose minimum indegree is at least δ has a Seymour vertex (ℓ>0 makes the right side positive). This does **not** close the unrestricted n=2δ+3 case, does not improve the global minimum-counterexample order, and does not settle the conjecture. The proof uses no computational assumption. The accompanying replay is a sanity check and tests separate speculative assertions; it is not the proof.
