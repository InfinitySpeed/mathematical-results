# Local structure of 2-group quotients of dyadic-cycle-free graphs

All graphs here are finite, undirected, and simple. A *dyadic cycle* means a simple cycle of length 4, 8, 16, and so on. Let a finite 2-group P act by graph automorphisms. The simple orbit quotient has one vertex per orbit and one edge per nonempty adjacency between distinct orbits. We call an orbit marked if its induced graph has an edge.

**Theorem.** If the original graph has no dyadic cycle, then:
1. Each marked orbit induces exactly one perfect matching; every other orbit is independent.
2. Every nonempty adjacency between two orbits is a star forest, with centers in the smaller orbit and all leaves in the larger orbit. Equal-sized orbits are joined by a perfect matching. Moreover the edges of every such adjacency form just one P-orbit.
3. No orbit can be adjacent to two distinct orbits each half its size.
4. Two marked orbits of size s cannot be joined by a simple quotient path of length 2^h−1 for any h≥1 if all path orbits have size s.

In particular, every vertex-transitive graph of minimum degree at least 3 and order 2^a, 3·2^a or 5·2^a has a dyadic cycle; the same holds for all cubic vertex-transitive graphs of order 7·2^a. These are unbounded families. An unrestricted counterexample at order 41 is not excluded by this theorem.

## Proof of local rules

**Transport through two fibers.** Suppose u,w are distinct vertices in one orbit A and have a common neighbor v in a different orbit B. If there is a g in P with gu=w and gv≠v, let a and b be the periods of u and v under g; both are powers of two at least 2. Use u_i=g^i u and v_i=g^i v, with edges u_i–v_i–u_(i+1). If a=b the alternating circuit is a simple dyadic cycle of length 2a. If a<b, the vertices u_0,u_1,v_0,v_a form a 4-cycle. If b<a, the vertices u_0,u_b,v_0,v_(b−1) form a 4-cycle: both u vertices are adjacent to v_0 and v_(b−1)=v_(-1).

Now consider two different P-edge orbits joining A and B. At any vertex v in B there is an edge of each type, say vu and vw; they have distinct endpoints. Any transport gu=w must move v, since otherwise it maps one edge type onto the other. Thus there is at most one edge orbit. In a single edge orbit, its two sides are biregular. If both degrees are ≥2, choose u,v,w and one transport g. The point stabilizer of u in P acts transitively on u's neighbors belonging to that edge orbit; consequently we can choose gh, for h fixing u, with gh(v)≠v. Transport again gives a dyadic cycle. One side therefore has degree one, proving rule 2 and fixing the degree at the opposite side by the orbit-size ratio.

**Single fiber.** For an edge uv inside one orbit, suppose some g takes u to v and does not take v back to u; then the successive translates of uv give a dyadic cycle because the period of u is at least 4. In the remaining case every transport u→v swaps them. For all h fixing u, both g and gh are such swaps, so h fixes v. Thus the ordered pair uv generates the graph of a well-defined equivariant fixed-point-free involution on that fiber. It is an invariant perfect matching. Distinct such matchings are disjoint (by transitivity); their union is a disjoint union of even cycles of length ≥4. Transitivity forces all those cycles to have the same size, dividing the orbit size, which is a power of two. This proves rule 1.

**Two half-size neighbors.** By rule 2 each half-size neighbor induces a matching on the bigger orbit by pairing the two leaves of each star. Both matchings are P-invariant. If they agree, each big-orbit pair with its two centers makes a 4-cycle. If they differ, their union decomposes into equal-sized cycles of dyadic length as above. Replacing each matching edge by its two-edge path through the original star center doubles the length. The result is simple: the centers are all distinct along the chosen cycle within each matching, and the two types of centers belong to disjoint orbits. This proves rule 3.

**Marked paths.** The adjacencies along an equal-size path are equivariant bijections. Transport the matching from the last orbit to the first via those bijections. Two invariant matchings on the first orbit either coincide or have alternating components of common size 2k dividing s; in the coincidence case set k=1 and treat the two matching edges as separately labeled. Traversing one component uses k matching edges at each endpoint and 2k disjoint copies of the quotient path, so gives a simple cycle of length 2k(d+1) for a path of d edges. The latter is dyadic when d+1 is a power of two. This proves rule 4.

## Vertex-transitive application

Let the number of vertices be 2^a·m, where m is odd. Take P to be a Sylow 2-subgroup of the full automorphism group. If A is any orbit of P, then |A|≥2^a: indeed |P_x| is at most the 2-part of the full vertex stabilizer, and the ratio of the two relevant full-group 2-parts is 2^a. Thus the normalized orbit sizes are powers of two summing to m. Vertex transitivity also gives a common vertex degree.

For m≤7 the quotient has at most seven orbits, so it may not contain a 4-cycle: a simple quotient cycle lifts with a power-of-two length multiplier ([previous lifting argument](orbit-cycle-lifting.md)). For each simple quotient, rule 2 gives the number of exterior neighbors of a vertex in orbit i exactly as d_i=Σ_(ij) max(1,s_j/s_i). Only a mark can add one. Let D=max(3,max_i d_i). If the quotient comes from a regular counterexample of degree at least 3, then every d_i is at least D−1 and each orbit with d_i=D−1 must be marked. If all d_i are equal ≥3, D merely allows optional marks to be omitted, which is a valid relaxation for an exclusion. Reject a quotient with a 4-cycle, a pair of forced marks joined by a length 1 or 3 equal-size path, or a violation of the half-size rule. These are necessary tests only; passing is not a counterexample.

Two independent finite enumerations give labeled normalized quotient counts:

| Odd part m | Quotients checked | Surviving necessary templates |
|---|---:|---:|
| 1 | 1 | 0 |
| 3 | 10 | 0 |
| 5 | 1,098 | 0 |
| 7 | 2,131,080 | 1 |

The sole m=7 template has degrees forcing regular degree 4: a normalized size-4 center with a matching inside it, adjacent to three independent size-1 orbits, and no other quotient edges. In particular it cannot be cubic. Such a counterexample would in fact be arc-transitive, since the P-stabilizer of a vertex in a size-1 orbit is transitive on its four neighbors (one edge orbit), and the full automorphism group is vertex transitive. This template is not asserted realizable as a dyadic-cycle-free graph.

## Verification and literature
- The [orbital graph replay](orbit-local-audit.js) checks 5,912 invariant graphs over cyclic and elementary abelian actions. Independent literal cycle search finds dyadic cycles for all 5,090 violated local forms, including 1,687 multiple cross-edge-orbit cases and 465 single biregular cross-orbit cases. It also checks 1,420 elementary abelian and 1,360 dihedral marked paths; the dihedral paths exhibit multipliers from 2 through 32.
- [Native quotient replay](orbit-small-odd-part.cpp) independently matches the second JavaScript enumerator in [orbit-small-odd-part.js](orbit-small-odd-part.js); the table is a finite check on the quotient types, while the conclusion holds for every exponent a.
- [Ducoffe–Dumitru, arXiv:2609.28594, Theorem 5.1](https://arxiv.org/abs/2609.28594) give unrestricted order 40. [Burkhart, arXiv:2611.05060, Lemma 1.3](https://arxiv.org/abs/2611.05060) uses 2-group quotient lifting for Cayley graphs and covers nilpotent Cayley graphs via its earlier odd-order case. The orbit proof above does not assume a Cayley action, free action, equal orbit sizes, or a graph-cover structure. We do not make a first-priority claim for any special transitive family.
