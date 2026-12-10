# Smaller three-dichromatic examples in the 3-chordal triangle-restricted class

The accompanying explicit digraph has **92 vertices and 314 arcs**.
It has dichromatic number exactly 3, no induced directed cycle of length
at least 4, and no transitive triangle. (This is not a minimum-order
claim.) The checker independently enumerates every possible chordless
directed path rooted at its least label and proves no long induced cycle;
on this class a shortest monochromatic directed cycle is an induced
directed triangle. The checker enumerates all 150 directed triangles and
solves the exact not-all-equal constraints, ruling out 2 colors and
exhibiting a valid 3-coloring. Run 'python3 verify_digraph.py digraph92.json'.

This is a concrete improvement over the sizes supplied by the general
constructions for the original problem, not a proof that no other smaller
example has been constructed. References:
[Aboulker–Bousquet–de Verclos](https://arxiv.org/abs/2202.01006), which
explicitly asks for smaller witnesses; and the general extension by
[Carbonero–Hompe–Moore–Spirkl](https://doi.org/10.37236/11179).

## General fixed-anchor construction

Let A be an n-vertex, m-arc, k-dichromatic member of the class. Every
k-dicoloring of A has a monochromatic arc: otherwise it is a proper
coloring of the underlying graph, and two color classes could be merged
into an acyclic class, since every induced directed cycle is a triangle.
This would contradict the dichromatic number k.

Start with H0 equal to k−1 disjoint copies of A plus a singleton w.
There are r=n^(k−1) independent sets formed from w and a transversal
(one vertex from each A-copy). In a k-dicoloring of H0 each A-copy must
use every color, so some such independent set has all k colors.

For each of these r sets, perform a step. Use a fresh copy of the
fixed anchor A and attach to each arc u→v a disjoint copy of the
previous H. In each satellite, let J be the union of the current
independent set in every embedded H0-copy. Those H0-copies lie in
disjoint satellites; no edges are added between distinct embedded copies.
For every x∈J add arcs v→x and x→u. The enlarged graph is in the class:
a crossing triangle has form u→v→x→u; no two J vertices in the same
satellite are adjacent; and a crossing induced directed cycle must
enter a satellite from v and exit to u. Because of the u→v edge it
would have to traverse that edge (else a chord); then the first
entry vertex x has a chord to u unless the cycle is exactly that
triangle. There are no edges between separate satellites.

If a k-dicoloring existed, a monochromatic arc of the fixed anchor
would select a satellite whose J misses that arc's color. Inductively
that satellite contains an embedded H0-copy in which all previous
sets are non-rainbow, and the current set is non-rainbow in that copy
as well. After all r steps this contradicts the preceding rainbow
property. Thus the enlarged graph has dichromatic number at least k+1.
If necessary, deletion to a minimal induced subgraph with no
k-dicoloring gives a graph with exactly k+1 colors, since adding a
single vertex to a k-dicolorable graph costs at most one color.

The size recurrence is L0=(k−1)n+1 and L(i+1)=n+mL(i). Its solution
is m^r((k−1)n+1)+n(m^r−1)/(m−1), for m>1, rather than the
repeated growth of the anchor itself in the original construction.
The proof and size comparison are for k≥2. The concrete
k=2 instance starts from a triangle plus an isolate, uses r=3 steps
(147 vertices), then takes the verified quotient to get 92.
