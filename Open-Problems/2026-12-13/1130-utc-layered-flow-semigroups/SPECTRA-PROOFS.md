# Equalizer supports, preimage spectra, and extremal counts

Use [LAYERED-PROOFS.md](LAYERED-PROOFS.md) for action conventions, families D_U(v), and the height-two normal form.

## 1. Complete multiplicity spectra at height two

For a target t and subset K define a labelled preimage clue as (t,K) with K=f^{-1}(t). Its multiplicity is the number of maps f realizing it. For fixed evacuated set U it is

    product_{v in K} 1[t∈D_U(v)] · product_{v notin K} (|D_U(v)|−1[t∈D_U(v)]),

summed over U. There is no independence assumption beyond the exact product normal form. It includes the empty fiber when wanted. To count nonidentity maps subtract the identity's unique contribution χ(K={t}).

An equalizer clue K={v:f(v)=g(v)} is counted with ordered pairs of maps. For fixed U,V, put c_v=|D_U(v)∩D_V(v)| and d_v=|D_U(v)||D_V(v)|. Its multiplicity is product_{v in K} c_v times product_{v notin K}(d_v−c_v), summed over U,V. For nonempty words subtract the two ordered-pair rows involving the identity and add back their intersection if K is the full vertex set. The one-identity term can itself be counted with the same product using the singleton choices {v}.

For an image set, the number of maps with image contained in W is sum_U product_v |D_U(v)∩W|; Boolean-lattice Möbius inversion yields exact image sets and hence the rank spectrum. These are exact formulas for every height-two pattern and give multiplicity, not only support.

Example: for one source, b parallel relays, and one sink, with no direct shortcut, the diamond has (b+2)2^b−1 monoid elements, and one fewer nonempty-word element. Every evacuated relay is forced to the sink. For all 2^b relay selectors the source may stay or end at any of the b relays, and it may also end at the sink except when the evacuated set is empty. If a≥1 indistinguishably connected but labelled sources attach to all relays, the same count is (b+1)^a+(2^b−1)(b+2)^a. For b=2,a=1 the diamond has 15 monoid maps, 14 nonempty maps.

## 2. Equalizer supports for every finite simple digraph

Call a zero-outdegree vertex a sink even when D has directed cycles. The possible disagreement sets of two maps in M(D) are **all subsets of nonsinks**. Necessity follows because sinks are fixed by every action. For sufficiency, fix an intended disagreement set J contained in nonsinks. Disable outgoing arcs of vertices outside J; call the resulting digraph H. Every terminal strongly connected component of H is either a singleton outside J or has size at least two and lies wholly in J. In a nontrivial terminal component, choose distinct roots and inward spanning trees; collapse the component to one root for f and to the other for g. Each collapse can be scheduled from leaves to root. These operations are independent across terminal components. All singleton terminals remain fixed.

For each remaining vertex of H choose an imminent route by selecting an outgoing arc that strictly decreases distance to the set of terminal components. These are all vertices in J. Leave them fixed in f. In g, after the component collapses have happened, perform their chosen arcs in increasing order of distance, so any recipient is handled before the corresponding sender, and an incoming token stays at that recipient. Thus f and g differ at precisely J, and a word is explicitly given for each. A graph may have highly nonuniform equalizer multiplicities despite this full support assertion.

Liu's nonempty-word convention has a precise variant. If there are at least two distinct unordered edges underlying the arcs, the same support theorem holds in S(D). If there are no arcs, S(D) is empty. If there is exactly one unordered edge, a single orientation allows only full equality, while a digon also allows disagreement at its two endpoints and no other disagreement set.

To establish the nonempty variant when there are at least two unordered edges, J empty is witnessed by comparing any generator to itself. For singleton J={u} with two out-neighbours, compare the two arcs from u. With unique out-neighbour v, compare identity and τ_(u,v) and postcompose both by any arc with a different unordered pair: it preserves the one disagreement and makes both maps singular. For |J|≥2, if H has any nontrivial terminal component the preceding collapse makes both words nonempty. Otherwise use the distance-decreasing arcs, partition J into two nonempty parts, and perform the arcs of one part for f and of the other for g, always in increasing distance. Each changed vertex moves directly to its chosen recipient in exactly one map, as required. The single-edge and digon claims follow by listing their one or two constant-on-endpoints maps. In particular with one sink and at least three vertices, a directed in-star already realizes the maximal distinct equalizer support count 2^(n−1) among DAGs; that statement is not about pedagogical quality or counting multiplicities.

## 3. Extreme monoid sizes at every fixed height

Let M_h(n) be the largest size of M(D) for a DAG on n vertices with height at most h. A DAG can be partitioned into h+1 levels by longest directed path length ending at each vertex. Every arc is strictly forward; add all missing forward arcs. This only enlarges M(D). On the resulting complete layered graph with layer sizes a_0,...,a_h, the reachable maps are exactly arbitrary choices of image equal to self or a later-layer vertex. Every such map is realized by making a single prescribed direct move for each moved vertex, in reverse topological order, so its final recipient has already finished its initial move. Hence

    size = product_{i=0}^h (1+sum_{j>i} a_j)^(a_i),
    M_0(n)=1,
    M_h(n)=max_{0≤b≤n} (b+1)^(n−b) M_(h−1)(b).

This also characterizes equality in the saturation step: an absent forward arc u→v cannot be simulated by moving only u and fixing every other vertex. In an acyclic graph a fixed input never moves at all, so the sole nontrivial action has to be that arc. Any maximizing graph is therefore saturated in such a height partition and its composition maximizes the displayed product. For h≥n−1 the maximum is n!, reached by the transitive total order.

**Asymptotic.** For every fixed h≥1, with natural logs and log^(j) the j-fold iterated log,

    log M_h(n) = n (log n − log^(h+1) n − 1 + o(1)).

Also, in every maximizing composition the total population after its first layer is b∼n/log^(h)n. The latter suffix is itself maximizing at height h−1, so the result recurses on the layer populations.

For h=1 the continuous objective (n−b)log(b+1) is strictly concave. Its derivative equation is (b+1)(1+log(b+1))=n+1; the adjacent integers give the exact discrete optimum and b∼n/log n. At this optimum, b log(b+1)/n→1, giving the asserted asymptotic. For h≥2 use induction and put L=log^(h)n. The candidate b=floor(n/L) yields log M_h(n)/n≥log n−log L−1+o(1): for that b the induction asymptotic applies and log^(h)b=L+o(1). Since log M_(h−1)(b)≤b log(b+1), b<n/L² gives at most log(b+1)≤log n−2 log L+o(1), strictly below the candidate for large n. Uniformly on n/L²≤b≤n we have log^(h)b=L+o(1): already log(log b)−log(log n)=O(log L/log n), and further logarithms preserve an o(1) difference. The induction error is uniform across this interval because its left endpoint tends to infinity. Write q=bL/n. After taking logs and dividing by n, the recurrence objective is

    log n − log L + log q − q − b/n + o(1).

The replacement of log(b+1) by log b is uniform here. The real function log q−q is at most −1, attained only at q=1; moreover outside every neighbourhood of 1 it is bounded away from −1. The lower candidate and the nonpositive −b/n term yield both the claimed asymptotic and q→1.

## 4. Sharp labelled nonempty-preimage support counts by DAG height

For fixed partition, saturation enlarges the support of preimage clues, in either M(D) or S(D). For a saturated graph let p_i be the number of earlier vertices and let c denote the last (sink) layer size. For each non-sink target in layer i, any subset of its predecessors together with an optional inclusion of itself is a fiber; thus the number of nonempty fibres is 2^(p_i+1)−1. For a sink target every subset of predecessors can appear along with that mandatory sink, giving 2^(n−c) choices. This counts ordered labels (t,K), not the union of unlabelled subsets.

For n≥2 and h≥1 put k=min(h,n−1). Then the exact maximum number of distinct labelled nonempty preimages in M(D), across n-vertex DAGs of height at most h, is

    3·2^(n−1) − 2^(n−k+1) + n−2k+1.

It is reached by n−k vertices in the first layer followed by k singleton layers, with all forward arcs. For h=0, or for n=1, the corresponding value in M(D) is n.

Proof. Fix m=n−c non-sinks. Before subtracting m, the non-sink contribution is sum_i a_i 2^(p_i+1). A split into two positive groups improves the sum whenever a new level is available, so use exactly min(h,m) non-sink levels when m>0. To optimize adjacent positive groups of total size r, maximize a+(r−a)2^a for 1≤a<r. The forward difference is 1+(r−a−2)2^a, positive for every a≤r−2. Repeatedly improving adjacent pairs moves all surplus vertices to the first group; all later non-sink groups become singleton. For m fixed its optimum therefore has first size m−min(h,m)+1. The nonsink contribution (after subtracting m) increases strictly in m: add one vertex in the first nonsink group (or create one for m=0), so earlier population and available options never decrease. The sink term c 2^(n−c) is greatest at c=1 and c=2, ties there, and strictly decreases for c≥2. Thus c=1 is optimal. Substituting and summing the geometric series gives the displayed expression.

For S(D), the only labelled nonempty fiber lost at a target t by removing the identity is (t,{t}), and it is lost precisely if every arc touches t. Indeed any word preserving that fiber in a DAG fixes the initial token at t and never sends another token through t. A nonidentity such word must therefore have a nontrivial arc disjoint from t. Conversely a single disjoint arc suffices. For h≥2,n≥3 the extremal saturated shape has a triangle on three distinct layers, and no vertex touches every arc, so the same maximum holds. For h=1,n≥3, the one-sink star loses exactly one fibre and achieves the monoid maximum minus one; every configuration with at least two sinks is already below the monoid optimum by at least one, as shown above. The only other cases are h=0 or n=1 (nonempty semigroup has no maps), and n=2,h≥1 (one possible nonempty labelled preimage at the one-edge extremum).

## 5. Polynomial-time rank and equalizer-size spectra for saturated layers

Write d_v=1 plus the number of vertices strictly later than v in its layer order. Since all maps are obtained by independent row choices, the polynomial enumerating ordered map pairs by equalizer size is

    E_M(z) = |M(D)| · product_v (z+d_v−1).

Indeed a row with d choices has d equal pairs and d(d−1) unequal pairs. For S(D) the polynomial is (|M(D)|−2) product_v(z+d_v−1)+z^n: subtract two identity rows and restore their shared pair. Thus for independently uniform monoid maps the row-equality indicators are independent Bernoulli variables with probabilities 1/d_v, a different notion of clue balance from support size.

For the rank distribution, put A_j=sum over all j-subsets W of the number of maps with image contained in W. Compute A_j without enumerating W. Process layers backwards, maintaining total chosen size m in the already processed suffix. If the next layer has a vertices, selecting k of them contributes the factor

    binom(a,k) (m+1)^k m^(a−k)

and updates size m to m+k. Chosen vertices may map to themselves or any of the m later selected vertices, and unchosen ones only to the latter. Use 0^0=1. Grouping by sizes accounts for every subset exactly once. If C_r counts maps of rank r, then A_j=sum_{r≤j} C_r binom(n−r,j−r); this invertible triangular system computes C_r in polynomial time. This acceleration uses saturated layers. Formulae at height two without saturation remain valid but can be exponential, in agreement with the counting hardness result.

## 6. A boundary of the height-two characterization

On the directed four-vertex path 0→1→2→3, consider f=(3,2,3,3). Each moved input has a path whose internal vertices are all themselves moved, but f is not reachable. Token 0 must pass through vertex 1 after token 1 has left it, since those tokens finish differently. Token 1 must then remain at 2; token 0 cannot traverse 2 without merging into it. This falsifies the most direct evacuated-path-only extension to height three and separates the exact height-two result from an unrestricted membership claim.
