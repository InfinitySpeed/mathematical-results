# Pentagon-cap reductions in Erdős–Gyárfás counterexamples

Call a finite simple graph power-free when it has no cycle of length a power of two. Suppose the conjecture is false, and let G be a counterexample of minimum order, then minimum size. Let L be the set of vertices of degree three and H the set of higher-degree vertices. By [Ducoffe–Dumitru, Lemma 3.2](https://arxiv.org/abs/2609.28594), H is independent.

## A removal criterion

Let P be a four-vertex component of G[L] none of whose vertices lies on a triangle. There is a vertex x in H adjacent to both endpoints of P, P is a path, and x has degree four. Indeed, deleting the component must lower some high vertex below degree three. Its two neighbors in P cannot be at distance one or two, which would give a triangle or a 4-cycle. Thus the connected four-vertex component is a path and only its endpoints can be the two neighbors. No other high vertex meets P twice: it would have to meet the same two endpoints, producing a 4-cycle with x.

Write s,t for the other neighbors of x. In F = G − (V(P) ∪ {x}), exactly s,t have degree two, and they have no common neighbor (which would give a 4-cycle through x). **If st is not an edge**, as is automatic when G is triangle-free, both adding st and identifying s with t give smaller simple graphs of minimum degree at least three. In the first graph, any new cycle uses st and has length one more than a simple s–t path in F. In the second, any genuinely new cycle lifts to a simple s–t path of the same length. Minimality therefore requires F to contain an odd s–t path of length 2ᵃ−1 and an even s–t path of length 2ᵇ; it forbids a path of length 2ʲ−2, which would close through x in G.

In particular, the cap is reducible when s,t are disconnected or the blocks along their block-cut chain in F are bipartite, regardless of odd cycles off the chain. Two s–t path parities imply an odd cycle in F, disjoint from the cap's pentagon. The same removal argument applies to a component of size g−1 in a graph of girth g≥5, by the shortest-component path structure in [Fang, Theorem 4.1](https://hexagonmath.org/pdf/2612.01080v1). The two repairs then remove g or g+1 vertices.

## Packing and the triangle-poor case

Call these four-vertex components clean, and let p count them. They extend to pairwise vertex-disjoint pentagons. To prove this, suppose two share the same x. Its four neighbors are their endpoints. Any other high vertex y touching both components gives two internally disjoint x–y paths through the different pentagons. At an endpoint contact the available lengths are {2,5}; at an internal contact they are {3,4}. Two endpoint contacts give length 2+2=4, mixed contacts give 5+3=8, and two internal contacts give 4+4=8. Thus no other y touches both. Deleting the two paths and x would then preserve minimum degree at least three: cubic vertices outside the deleted set are unchanged, and each other high vertex loses at most one neighbor. The remainder is nonempty because the path vertices have high neighbors other than x. This is a contradiction.

Let τ count triangles, ν₅ be the maximum number of vertex-disjoint pentagons, l=|L|, n=|V(G)|, c be the number of components of G[L], b its total cycle rank, and e=∑_{v∈H}(deg(v)−4). A component with fewer than five vertices is either clean or meets a triangle; every component has at least two vertices by Fang's shortest-component bound. Each triangle meets at most one cubic component, since H is independent. Therefore 5c≤l+p+3τ and p≤ν₅. Substitution into the degree identity 4|H|+e=l+2c−2b gives

> 27l ≥ 20n + 5e + 10b − 2p − 6τ ≥ 20n + 5e + 10b − 2ν₅ − 6τ.

In the triangle-free case with no two vertex-disjoint odd cycles, the removal criterion forces p=0, so l≥20n/27. This is a structural restriction on minimum counterexamples, not a proof of the conjecture or a general numerical order bound.
