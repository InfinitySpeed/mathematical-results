# Rainbow progressions in diameter two: all extremal colourings and exact effects of domination

Fix k≥4, let s=floor(k/2)−1 and R=k+s. A rainbow progression consists of k distinctly coloured vertices with one common positive distance between successive vertices. Use the usual value |V|+1 if no k-term progression exists. “Dominating” below means universal (adjacent to all other vertices), not merely part of a dominating set.

## 1. Sharp maximum with prescribed order and number of universal vertices
For n≥1 and 1≤t≤n, the maximum of aw(G,k) over n-vertex graphs with **at least** t universal vertices is exactly
$
  \min\{n+1,\ R,\ \max(k,n-t+s+1)\}.
$
This is an extremum over the indicated class, not the value of every graph in it.

The cap R is the published diameter-two theorem (Berikkyzy et al. Theorem 5.8), following from the two-colour path Ramsey theorem of Gerencsér–Gyárfás. The count cap n+1 holds by convention. If r distinct colours are used, at least r−(n−t) of them occur on universal vertices. If r≥k and r−(n−t)≥s+1=floor(k/2), choose k representatives, including at least floor(k/2) universal representatives. Order the other chosen vertices with universal ones between them, using extra universal representatives anywhere. This is a rainbow path at distance one and proves the third cap.

The exact value on the complete split graph K_a ∨ independent_b (a≥1) is
$
 \operatorname{aw}(K_a\vee\overline K_b,k)=
 \min\{a+b+1,\ \max(k,\min(a,s)+\min(b,k-1)+1)\}.
$
To see this, let c be the number of colours on the clique, z the number on the independent part, and r the total. The longest rainbow distance-one path has length min(r,2c+1): order one representative for each clique colour and interleave representatives of up to c+1 additional colours. Conversely independent-part vertices are never consecutive in such a path and clique vertices have at most c distinct colours. The longest rainbow distance-two path is z, with the harmless convention that paths of length one always exist. Thus for r≥k, avoidance is precisely c≤s and z≤k−1. Use disjoint palettes on each part to maximize r, and use the trivial r≤k−1 option otherwise. This also covers b=0 or 1.

When t≥s, take the split graph with a=t. Its exact formula equals the bound above. When t<s and n≥k, take a=s and b=n−s; it attains min(n+1,R), and the third cap is redundant. When n<k the convention settles the result.

**First failure of the original conjecture.** Berikkyzy et al. Proposition 5.4 gives k≤5; the [earlier ProbXiv record](https://probxiv.com/problems/anti-van-der-waarden-numbers-on-graphs-2) provides counterexamples for k≥8. The sharp formula above shows that the *first* failure is at k=6, the smallest order is seven, and the graph K_2 ∨ independent_5 has aw=8. To avoid relying on vacuity, put six vertices in the independent part and colour just two of those alike while giving the other six vertices distinct colours: there is a distance-two six-term progression, but none is rainbow. Thus an eight-vertex example also gives aw=8 with progressions genuinely present. For every k≥6 the conjectured k+1 is exceeded, and for large enough order the exact worst bound is R. No first-disproof claim is made.

## 2. Classification of every maximum obstructing colouring for k≥6
Suppose G is connected of diameter at most two and coloured with exactly R−1 colours. It avoids rainbow k-APs **if and only if** its colours split into a large palette of k−1 and a small palette of s such that:

1. All edges between the two palettes are present in G.
2. For even k, vertices of different large-palette colours are never adjacent in G.
3. For odd k, every transversal of the large palette (one vertex of every large colour) induces at most one edge in G.

Within one large colour class, and among vertices of the small palette, there is no condition. The large palette is unique. Equivalently for odd k, among large colours whose pair is realized by an edge, those colour pairs are pairwise intersecting (a star or a triangle or fewer), and at each vertex all its neighbours of different large colours must belong to at most one other large colour. Indeed two edges can coexist on a transversal precisely if every colour shared between them uses the same vertex; the two stated restrictions exclude exactly such coexistence.

**Proof.** Fix one representative per colour. Distance-one paths are paths in the induced graph and distance-two paths are paths in its complement. The critical path Ramsey classification [Hook, Proposition 2.6 and Definition 2.4](https://bibliotekanauki.pl/articles/31339253.pdf) says that on exactly R−1 representatives, if both colours avoid P_k, one of these two complementary graphs is a disconnected union of a clique of order k−1 (minus possibly one edge when k is odd) and an arbitrary graph of order s. Call the former part large. In that orientation, deletion of one representative still leaves the graph disconnected: the large part stays connected and the nonempty small part was separated; s≥2. The other orientation, which has a complete join across the two parts, remains connected after one deletion. Therefore when a single representative is changed, the common graph on the unchanged representatives forces the orientation, graph or complement, to stay the same. In the disconnected orientation the unique component of size at least k−2 in the common graph identifies the unchanged large colours; the changed colour's side is then fixed by the total part sizes. Every two representative choices are connected by one-at-a-time changes. Hence the orientation and the large/small palette are both globally fixed. If the disconnected orientation were G, it would make G itself disconnected, a contradiction. So the disconnected orientation is the complement. This proves necessity. Conversely the indicated colour conditions make every representative graph one of Hook's forbidden types, so a rainbow path cannot be present (its colours could have been extended to a full transversal).

### Graph test and exact count for even k
The union C of large colour classes is exactly one connected component of the complement: within C every transversal is connected in the complement, each additional vertex can connect to that transversal, and there are no edges to the other palette in the complement. This remains true for odd k. For even k we get a graph-only criterion: there must be a complement component C with at least s vertices outside it and such that G[C] has at least k−1 connected components. Those components must be monochrome, and that is sufficient.

Let p_C be the number of components of G[C] and S(a,b) the Stirling number of the second kind. The exact number of **unlabelled** obstructing colour partitions of size R−1 is
$
  \sum_{C\in\mathrm{components}(\overline G)}
    S(p_C,k-1),S(n-|C|,s).
$
Each term partitions the components of G[C] into k−1 nonempty colours and the remaining vertices into s colours. There is no double counting because the large palette and its one complement component are unique. Multiply by (R−1)! for a labelled palette. This gives a polynomial-time exact decision and count for even k (using the Stirling recurrence; bit complexity is also polynomial).

At k=6 and n=7, R−1=7 means all colours are distinct. The only 7-vertex graph with a universal vertex attaining aw=8 is K_2 ∨ independent_5: its large part must be independent, and its two small vertices must be adjacent for either one to be universal. This uses the above classification as well as an independent enumeration.

## 3. If the complement is connected as well
Let G have diameter at most two, and require both G and its complement to be connected. For k≥6 the classification implies aw(G,k)≤R−1: the only critical palette requires a disconnected complement. This strict improvement to the general diameter-two bound is **sharp for every n≥R−1**.

Construction: partition X of size s≥2 into two nonempty parts. Make X a clique. Let Y of size n−s contain special y0,y1, and give G[Y] just the edge y0y1. Between X and Y keep all edges except delete X_0 to y0 and X_1 to y1. Then G has diameter two (each omitted edge across its parts is bridged by y0y1, and any ordinary Y vertex sees all X). The complement on Y is a clique minus one edge, and every X vertex is a leaf on one of the two anchors; the complement is connected. Colour X with s distinct colours and Y with k−2 other colours, putting y0,y1 in the same colour class. At distance one a rainbow path cannot use the only Y–Y edge, so has length at most 2s+1≤k−1. At distance two, using both X leaves either gives at most three vertices if they share an anchor, or meets both anchors of the same colour. A rainbow path thus uses at most k−2 colours of Y and one X vertex, or at most three vertices. This proves the matching lower bound.

For n≤R−3 the exact maximum is n+1 whenever the class is nonempty. If n<k this is automatic. Otherwise k≥8 and s≥3; use three anchors and partition X into three nonempty groups, delete each group's edges to its anchor, and leave all of Y independent. Any two anchors share a red neighbour in the third group; the complement remains connected. With unique colours the red paths have at most 2s+1 vertices and the blue paths at most |Y|+2≤k−1. At n=R−2 the two-anchor construction supplies an (n−1)-colour obstruction, so the exact maximum lies between n and n+1. For k=6,7 specifically, n=k at this boundary, and two exhaustive replays prove that one of G and its complement is traceable there, so the exact answer is n. The boundary n=R−2 for k≥8 is not resolved here.

## 4. Replay
`node verification/replay.js` checks 40,816 colour partitions in 35 small complete split hosts, 168 domination-parameter maxima, all 32,768 seven-vertex graphs with one apex fixed (six labelings of the unique minimum witness), 5,026 arbitrary or planted high-colour cases, 240 exact count checks, and 45 co-connected constructions. Run with `--exhaustive` to reproduce the additional boundary enumeration twice (recursive path search and independent subset-endpoint DP): respectively 4,860 and 445,560 eligible labelled graphs on 6 and 7 vertices, zero simultaneous obstructions. All finite tests are controls; the unbounded statements use the proofs above.
