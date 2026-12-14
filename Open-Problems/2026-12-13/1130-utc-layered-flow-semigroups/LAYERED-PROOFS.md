# Layered transformation monoids, exact shortest words, and counting complexity

This is a response to the well-defined reachability, length, and counting parts of the non-chain mechanism question in [Liu, §8, Problem 1](https://hexagonmath.org/pdf/2612.00930v2). A simple finite digraph D generates the maps τ_(u,v) which replace u by v along an arc u→v and fix every other vertex. Words act from left to right. We use M(D) to include the empty word and S(D) for nonempty words. Unless D has no arcs, S(D)=M(D) minus the identity, since every generator has rank one below the number of vertices. Graph height counts arcs in a longest directed path in a DAG. No loops or arc multiplicities are needed.

## 1. Complete membership normal form at height at most two

Let the three layers be sources A, relays B, and sinks T. Edges may run A→B, A→T and B→T only. Any DAG of height at most two admits such a layering, with isolated vertices in T. The argument works even if a designated relay has no inputs or a designated source has no outputs.

Given a target function f, sinks must be fixed, each relay b must be fixed or sent to a neighbouring sink, and each source s has the following possible images:

1. itself, a neighbouring relay, or a directly neighbouring sink;
2. a sink t with a directed path s→b→t via some **evacuated** relay b, i.e. f(b)≠b.

These conditions are necessary because no token can leave graph reachability, and a relay whose own token remains there can never fire: it would move that token to a sink permanently. They are sufficient. Assign each indirect source to a witnessing relay. At each evacuated relay first gather and fire all sources assigned to its own destination, which simultaneously evacuates its own token. Then handle each other requested destination in turn, gathering the assigned sources before one relay→sink firing. No path reaches another relay after leaving it, so the relay operations are mutually independent. Deliver sources whose final positions are relays only after all relay operations. Direct sink moves can also occur last. This constructs an actual word and proves polynomial-time membership. In particular every valid target function has a word of length at most twice the number of vertices.

For fixed U⊆B, let D_U(v) be the allowed image set under the requirement that exactly the relays in U are evacuated. A sink has singleton D_U(t)={t}; a relay in U has its outneighbors (all sinks), and another relay has itself only. A source has its direct choices plus the sinks reachable by one evacuated relay. The target function choices among the D_U(v) are independent. Distinct U give disjoint function families.

## 2. Shortest words are independent set-cover optima

Let f be a reachable map, U the evacuated set. For sink t let P_t be the sources with final image t but no direct arc to t. Let U_t^0={b∈U:f(b)=t}. Each b∈U_t^0 covers its neighbours in P_t at no extra cost, because b→t must fire anyway. The remaining paid relay candidates are b∈U minus U_t^0 with b→t. Candidate b covers the sources of P_t adjacent to b, after deleting the already free-covered elements. Let k_t be the minimum number of paid sets covering the residual, with k_t=0 if it is empty.

Then the exact length is

    ell(D,f) = |{s∈A:f(s)≠s}| + |U| + sum_{t∈T} k_t.

Every moved source fires exactly once nontrivially; every evacuated relay must fire once toward its own target. In any word, an indirect source ending at t must traverse a fired b→t from an evacuated relay; paid pairs therefore cover the residual, even if some word routes other sources indirectly despite a direct arc. This proves the lower bound. Conversely, select optimum covers independently at each sink; for each source select a covering relay, and use the explicit word of §1 with just one action per paid pair. This matches the bound. There is no interaction between cover budgets for different sinks; a relay may process successive batches. For one sink no paid sets are needed.

More generally if arcs have nonnegative costs, the exact cost is the sum of two fixed amounts and independent sink facility-location optima. The fixed amounts are the costs of the mandatory b→f(b) for b∈U and of the source→relay moves for sources whose final position is a relay. For each sink t, all sources whose final position is t are clients. A direct s→t is a client-specific option costing that arc. A relay b∈U with b→t is a facility for its neighbouring clients, whose assignment cost is the arc s→b. Its opening cost is zero if f(b)=t and otherwise the cost of b→t. The same lower-bound argument charges distinct necessary actions; the same grouping attains the exact cost, even with zero-cost actions. Uniform costs reduce to the set-cover formula above.

The decision problem for ell is NP-complete even at height two, with two sinks, reachable promised target, and target rank two. Reduce from [Set Cover in Karp's original paper](https://doi.org/10.1007/978-1-4684-2001-2_9). Make a source for each universe element, a relay for each available set, the incidence arcs source→relay, and both relay→sink arcs for every relay. Specify all sources to end at sink 1 and all relays at sink 0. Assume every element occurs in at least one set, and remove empty sets; these are harmless standard restrictions. Both sinks are fixed. The length is number of sources plus number of relays plus the minimum set-cover size. Membership in NP follows from the linear word cap. This does not claim NP-hard reachability at height two; that problem is in P,.

## 3. Sharp diameter with a prescribed number of sinks

For n≥1 and 1≤c≤n, the maximum shortest length among all height-at-most-two n-vertex DAGs with exactly c sinks is

    2(n-c) - ceil((n-c)/c).

For a source and b relay counts with a+b=n-c, the total paid count is at most a, by paying for at most one relay per indirect source, and at most b(c−1), by opening every possible paid pair. The mandatory part is at most n−c. Thus the bound is n−c+max_b min(n−c−b,b(c−1)). The increasing/decreasing terms meet at b=(n−c)/c; checking its two adjacent integers gives the displayed formula.

Construct equality: let c≥2 and use an optimizing b, with all relays adjacent to all sinks, all relays ultimately moving to sink 0, and each source connected to exactly one relay. Assign distinct paid (relay,t) pairs to as many sources as possible, up to b(c−1), filling any remaining ones with repeated pairs. All demanded pairs then necessarily fire once, and all non-sinks move. If b=0 use direct arcs instead, as in the one-sink case. Isolate unused sinks. The longest among all choices of c is exactly 2n+1−min_(1≤c≤n)(2c+ceil(n/c)); the integer minimization includes one of the neighbours of sqrt(n/2), clamped to range. Indeed 2c+ceil(n/c)=ceil(2c+n/c), and the underlying real function decreases then increases. It is 2n−2sqrt(2n)+O(1). Cameron et al. give the different unconstrained-height acyclic extremum and fixed-rank bounds in [§3.1](https://arxiv.org/abs/1602.00935).

## 4. Counting maps is #P-complete, already with one sink

The product normal form gives |M(D)|=sum_(U⊆B) product_v |D_U(v)|. It is in #P at height two: guess one image label per vertex (so each candidate map is counted once) and apply §1.

For hardness reduce from [counting vertex covers, Provan–Ball](https://doi.org/10.1137/0212053). We may assume H has no isolated vertices, since each deleted isolated vertex contributes a known factor of two to the cover count (an edgeless input is immediate). Given H with b vertices and m edges, make one relay for each vertex, one sink t, all arcs b→t, and q=b+1 separate sources for each edge of H. Each such source has exactly its two endpoint relays as neighbours. For a relay set U, its q sources for an edge have four image choices if U meets that edge (self, either relay, sink) and three otherwise. Thus

    #M(D) = sum_(U⊆V(H)) 4^(q*h(U)) 3^(q*(m−h(U))),

where h(U) is the number of covered edges. Modulo 3^q, all summands except those for vertex covers vanish. Multiply by the modular inverse of 4^(qm); the recovered residue is the exact number of vertex covers because 3^q>2^b. The graph and integers have polynomial size. This is #P-completeness under polynomial-time metric reduction (one oracle call and polynomial output processing), not a parsimonious claim. The same result for S(D) follows by adding one to its count. The one-sink example demonstrates that membership and shortest words can be easy while counting reachable maps is hard.

### One-call hardness convention, independently of a historical reduction convention

For completeness the one-call hardness of the vertex-cover starting problem can be seen directly. Given a #3SAT instance, form a graph with one clique for each variable (its two partial assignments) and one clique for each clause (its at most seven satisfying assignments to the participating variables). Between cliques join two partial assignments iff they conflict on a common variable. Independent sets of size equal to the number of cliques choose exactly one assignment in each clique and are in bijection with satisfying assignments. Larger sets are impossible. Empty clause cliques are immediate zero cases.

To extract that size coefficient from a single total independent-set count, replace each of the N graph vertices by d=N+2 independent twins, and replace every original edge by the complete bipartite graph between its twin classes. Each underlying independent set of size j contributes (2^d−1)^j nonempty choices of occupied twins, so the exact count packs all size coefficients in base 2^d−1. No coefficient carries because each is at most 2^N. Recover the desired digit. Total independent-set and vertex-cover counts coincide by complementation. This is a polynomial one-call reduction to the total vertex-cover count, so composition with §4 gives the asserted metric #P-completeness and does not rely on treating oracle reductions as parsimonious.
