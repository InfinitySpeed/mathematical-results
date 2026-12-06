
# Adjacent degree-seven vertices in the open t = 7 case of Hadwiger's conjecture

**Status.** This note restricts a hypothetical counterexample; it does not prove that no counterexample exists. The general Hadwiger assertion for all t has a published counterexample construction ([OpenAI manuscript][general], [independent Lean formalization][formal]). The exact t = 7 case, whether every K7-minor-free graph is six-colourable, is still open according to the two December 2026 primary papers [KS26] and [E26]. Those papers prove the strictly weaker statement forbidding K7 with one edge deleted. The linear result [NS26] does not imply the exact case either.

**Theorem.** Suppose G is a 7-contraction-critical graph with no K7 minor. If v,w are adjacent vertices of degree seven, then they have exactly two common neighbours or exactly three common neighbours which induce a triangle. Moreover, every degree-seven vertex has a neighbour of degree at least eight. If it has only one such neighbour, that neighbour has degree at least nine. In particular |E(G)|>18|V(G)|/5.

Here 7-contraction-critical means that χ(G)=7 and every proper minor is six-colourable. A hypothetical counterexample to the t=7 case has a minor-minimal counterexample with this property. All graphs are finite, simple and undirected. No computer search is used other than the 126 finite positive minor checks in Step 4 below.

## 1. Imported reductions and the common-neighbour bound for triangles

We use Mader's connectivity theorem and Dirac's independence bound (stated together in [DNR26], Theorems 7.1 and 7.3, and [RST22], Lemma 1.6 and Theorem 1.8): G is 7-connected, and α(G[N(v)])≤2 for each degree-seven v. Thus δ(G)≥7. In particular G has no K6 subgraph: if such a six-clique exists, its complement in the vertex set is nonempty and connected by 7-connectivity, and each of the six vertices has a neighbour there by δ≥7; contracting the complement gives K7.

No triangle T of G can have four common neighbours. To see this, set H=G−T (4-connected) and let R be the set of vertices complete to T. Four distinct roots in R could not have a rooted K4 minor in H, because the three singleton branch sets T would extend it to K7. The rooted-minor theorem of Fabila-Monroy and Wood ([FMW13], stated in the needed form in [RST22, Theorem 1.9]) implies that if |R|≥4, H is planar and any four roots are on one face. Whitney’s theorem says the embedding of a 3-connected planar graph is unique up to homeomorphism, and in its polyhedral embedding any two distinct faces share at most two vertices. Fix three roots. Every other root is on the unique face containing the fixed three, so all of R is on one face. Add a new vertex inside this face adjacent to all R, and apply the Four Colour Theorem. Its colour, say colour 4, is absent from R. Give T the three distinct colours 4,5,6, and recolour each H-vertex of old colour 4 with the colour of any non-neighbour in T. These old-colour-4 vertices form an independent set and none lies in R, so this is a proper six-colouring, a contradiction.

This last recolouring idea also follows generally from Martinsson and Steiner's rooted K4 theorem [MS24, Theorem 1.3]. We do not present six-colourability in the three-apex subclass as a separate novelty claim. What matters here is the resulting local obstruction even without an apex hypothesis.

## 2. Simultaneous contractions and bounds on overlap size

Fix adjacent degree-seven v,w, and put C=N(v)∩N(w), P=N(v)\(C∪{w}), Q=N(w)\(C∪{v}). Both P and Q are cliques: two nonadjacent P-vertices together with w would be an independent triple in N(v), and analogously for Q.

If xy is a nonedge in C, then every nonedge ab in N(v)\{w} must meet {x,y}, and the analogous assertion holds with v,w exchanged. Otherwise contract a−v−b and x−w−y, two disjoint connected sets, and take a six-colouring of the proper minor. Pull this back to G−{v,w}; it is proper because the equal-colour ends in each contracted triple are nonadjacent. Vertex v now sees at most four distinct colours among its six neighbours other than w, since it sees both repeated-colour pairs. Vertex w sees at most five, since it sees x,y. Give w an available colour, then give v a distinct available colour. This is a contradiction.

Consequently the complement of G[C] has matching number at most one, and is triangle-free by Dirac; its nonedges are a star (possibly empty). If |C|≤1, P has at least five vertices and P together with v contains K6, impossible. If |C|≥5, C contains a K4 (from any five vertices of a graph whose missing edges form a star), and adjoining v,w gives K6. If |C|=4, its missing star cannot be empty. If it has at least two edges with centre x, then every vertex in P is adjacent to C\{x}, since every nonedge from P into C would have to meet both missing edges. Thus v together with P and C\{x} forms K6. If there is exactly one missing edge xy, write p,q for the other two vertices of C. Both are adjacent to both members of P by the same contraction constraint. The triangle {v,p,q} then has the five common neighbours w,x,y and the two members of P, contradicting Step 1. Thus |C| is two or three.

For |C|=3, a one-edge graph on C also has a missing star of two edges, and the same argument gives a K6 on v, P, and the two vertices other than the centre. The empty graph on C violates Dirac. It remains to exclude a path as G[C].

## 3. Structure in the path case

Write the common path x–z–y with xy missing. The two private triples P,Q are complete to z by the simultaneous-contraction condition. Every private vertex sees at least one of x,y by Dirac and at most one: if p∈P sees both, then the triangle {v,z,p} has the two other P-vertices and x,y as common neighbours. For the same reason neither flavour occurs three times in a private triple: the triangle containing v,z and x (or y) would additionally see w and those three private vertices. Thus each private triple has one minority vertex and two majority vertices according to whom it sees. Denote the two minority vertices a∈P,b∈Q.

Any triangle {z,p1,p2} on the two majority vertices of P already has three common neighbours: v, a, and the common flavour x or y. Consequently these two majority vertices cannot have a common neighbour in Q. The analogous restriction holds for the two Q-majorities.

Let S={z,x,y}∪P∪Q. Outside {v,w}∪S there is at least one component: if there were none, each of the two P-majorities would have exactly five known neighbours (v,z, its flavour, and the other P-vertices) and would need at least two neighbours in Q. Two subsets of size ≥2 in a 3-set meet, contradicting the preceding restriction. Every exterior component attaches only to S, and attaches to at least seven vertices there by 7-connectivity.

## 4. Exact finite minor certificates

Labels for the following checks, and for [the standalone verifier](verify_degree7_disks.py): v=0,w=1,z=2,x=3,y=4; P={5,6,7}, Q={8,9,10}; a=5,b=8; Z={6,7,9,10} is the set of majority vertices. Let E be the fixed edges of the local graph excluding all P–Q edges, and specify the remaining flavour incidences as (3,5),(4,6),(4,7) and either (3,8),(4,9),(4,10) or (4,8),(3,9),(3,10) (both types are checked). Let ext(i,M) be edges from a new vertex i to S\M, modeling contraction of an exterior component with omitted attachment vertices M. The following candidate graphs have K7 minors, for both flavour types:

1. E + ext(11,M) for any two-element M⊂S not contained in Z (30 each).
2. E + ext(11,A)+ext(12,D) for every unordered pair (allowing equality) of two-element subsets A,D of Z, except when they are disjoint and each crosses between P and Q (19 each).
3. E + ext(11,{6,9}) after adding either edges (6,8),(6,10),(5,9),(7,9), or edges (6,9),(6,u),(t,9) for u∈{8,10},t∈{5,7} (5 each).
4. E + ext(11,{7,10})+ext(12,{6,9}) after adding any one cross edge P–Q (9 each).

All positive checks have 2 as a universal vertex, so the verifier deletes it and finds a K6 minor by valid edge contractions and vertex deletions. The program uses only the Python standard library, integer bitsets, and exact operations. It prints `verified 126`. Its recursive predicate is exhaustive: graph minors can be obtained by vertex deletions and edge contractions followed by edge deletions; edge deletions are unnecessary when checking existence of a clique minor because additional edges cannot obstruct a clique model. The successful cases are therefore checked constructively; the unspecified cases are not claimed to be minor-free. An [independent checker](verify_degree7_disks_branchsets.py) finds an explicit partition into six nonempty connected, mutually adjacent branch sets, rather than recursing on contractions. Both programs return the same 126 positive results.

By (1), every exterior component attaches to exactly seven vertices and its omitted pair lies in Z. Indeed if it attaches to at least eight, we can delete some of its attachment edges to obtain a 7-subset omitting a nonmajority. If there is only one exterior component and both omitted vertices lie in P, they have no exterior neighbours and each requires two cross edges, impossible by Step 3; likewise in Q. If omission crosses P–Q, relabel majority pairs so it is {6,9}. Each omitted vertex requires at least two cross edges by δ≥7. If 6–9 is absent, the other four cross edges in (3) are forced; if it is present, one of the four triples in (3) is forced. Thus there are at least two exterior components. By (2) there are exactly two, with complementary omitted pairs each crossing P–Q (three pairwise disjoint two-sets in Z are impossible). Relabel the two majority pairs so the omitted pairs are {7,10} and {6,9}. By (4) there are no P–Q edges at all.

## 5. The two exterior components yield planar disks

Call the exterior components D1,D2, and let p_i∈P,q_i∈Q be the majority vertices attached to D_i. The induced graph H_i=G[D_i∪{x,p_i,y,q_i}] embeds in a disc with x,p_i,y,q_i in this order on its boundary (up to reversal).

We use the four-terminal two-paths theorem in [Robertson, Seymour and Thomas (2.4)][RST93], independently cross-checked against the statement just before Lemma 5.3 of [E26, §5]. With terminals x,p_i,y,q_i, its outcomes are two vertex-disjoint links joining x to y and p_i to q_i, a separation of order at most three placing all roots on one side and at least two vertices on the other side outside the separator, or the announced disk embedding. The separation would give a cut of size at most six in G: add the three other attachment vertices z,a,b to the separator; the separated side outside the separator consists only of D_i vertices, and D_i has no other exterior attachments. A nonseparated vertex is v, so this is a proper cut.

Two such disjoint links in H_i would also be impossible. In the other exterior component use a link from p_j to q_j. Keep v,w,z as three singleton branch sets. Use the x–y link to create two adjacent branch sets with x and y separately, and the two p–q links as the final two branch sets; they touch via p1p2. In the crossed-flavour case each p–q link has neighbours of both x and y among its endpoints. In the same-flavour case append a to the first p–q branch via its P endpoint, and append b to the other via its Q endpoint. The minority flavour supplies the missing adjacency to x, and these two additions are disjoint from all existing paths. All other required adjacencies follow from the fixed local edges. This would give a K7 minor, so both H_i have the required embeddings.

## 6. Colour the disk boundary to eliminate the path

Give z colour 6 and give a,b colour 5 (there are no P–Q edges). Colour both disks with colours 1,2,3,4, consistently on x,y and with appropriate differences between p1,p2 and q1,q2.

First suppose some disk can be four-coloured with x=y and p_i≠q_i, where equality here means equality of colours. The other disk can always be four-coloured with x=y: add an exterior xy edge and contract it, then use the Four Colour Theorem and pull back the colours (xy was a nonedge). Each p_i,q_i avoids the colour of x=y. Set x=y=1,v=2,w=3, and use independent colour permutations in the disks fixing 1. If both pairs are unequal, set (p_i,q_i) to (3,4),(4,2) respectively. If the second pair is equal, use (3,2),(4,4). The majority-pair edges and edges to v,w are now properly coloured.

In the other case neither disk allows an unequal p,q pair when x=y. We will use x=1,y=2,v=3,w=4. In the same-flavour case both majority groups see y. In H1, identify the independent cofacial vertices x,p1,q1 by inserting a new exterior star with these leaves, and contracting its three edges. This preserves planarity; a four-colouring pulls back with x=p1=q1=1 and y=2, up to renaming. In H2 add the triangle on the cofacial vertices x,p2,q2 along the exterior face. As p2,q2 are already adjacent to y, they must both avoid the colours of x and y and differ from one another. The assumption disallows x=y in this colouring, so all four terminals are different. Permute colours to give p2=4,q2=3 while x=1,y=2.

In the crossed-flavour case p_i sees y and q_i sees x. In H1 identify x with p1 and y with q1 by adding and contracting the two cofacial consecutive pairs. The identifications preserve planarity and introduce no loop from the original graph; x and y necessarily receive different colours by the original edges to p1,q1. In H2 add exterior edges xp2,yq2,p2q2, drawable together without crossings in the cyclic order x,p2,y,q2. The original edges yp2 and xq2 then force all four colours different, since x=y would have p2≠q2, disallowed by hypothesis. Relabel to x=p1=1,y=q1=2,p2=4,q2=3.

These colourings respect all remaining local edges and those to z,a,b; they give a proper six-colouring in either flavour case, a contradiction. This proves the claimed adjacent-degree-seven classification.

## 7. A degree-seven vertex cannot have all neighbours of degree seven

Suppose v has degree seven and all its neighbours have degree seven. In H=G[N(v)], each degree equals 2 or 3 by the proved local classification. Dirac plus Mantel's theorem give e(H)≥21−12=9, so some u has degree 3 in H. Its three neighbours there form a triangle and u with those vertices is a K4. Maximum degree three makes this K4 an isolated component of H. The remaining triple B is a clique by α(H)≤2. Write L0 for v and the K4, a five-clique.

For each b∈B, exactly the two other B-vertices are common neighbours of v,b. The four b-neighbours outside N[v] form a clique by Dirac (otherwise together with v make an independent triple in N(b)). Thus each b gives a five-clique L_b disjoint from L0. For two distinct b,b'∈B, the pair has common neighbours v and the remaining B-vertex. If it had a common vertex outside N[v], then the theorem would force the three common neighbours to form a triangle, impossible because that outside vertex is nonadjacent to v. Therefore the three cliques L_b are pairwise disjoint and the total order is at least 20. The clique-minor theorem of Kawarabayashi and Toft ([KT05], stated in [RST22, Theorem 1.5]) says that a 7-connected graph of order at least 19 containing three 5-cliques whose union has size at least 12 has a K7 minor. Contradiction.


## 8. A single higher-degree neighbour must have degree at least nine

Suppose v has degree seven and exactly one neighbour h of degree at least eight. In H=G[N(v)], each of the six other vertices has degree two or three by the local classification. If they all have degree two then e(H)≥9 as above forces d_H(h)=6.

Otherwise a low vertex of local degree three yields a K4 in H. If h is outside this K4, the four low vertices of the K4 have no neighbours in the remaining triple B={h,two lows}. Dirac forces B to be a clique. Both low B-vertices yield five-cliques from their four private neighbours outside N[v] (as in Step 7); these are disjoint from L0={v}∪K4 and from each other. Indeed the pair of B-lows already shares v and h, and any common outsider would make a forbidden nontriangle among exactly three common neighbours. All five members of L0 have degree seven. Their sets of three neighbours outside L0 are pairwise disjoint, since each pair already shares the other three members of L0 and cannot share a fourth. Hence |V(G)|≥20, and [KT05] applied to the three five-cliques gives K7, a contradiction.

If h lies inside the K4, its remaining three K4-vertices are low and have no edges to the other three vertices B, so B is a clique by Dirac. If h has no neighbours in B then Step 7 applies to these three low B-vertices and L0={v}∪K4: the construction of the three disjoint L_b there needs only that the B-vertices be low and that H=K4 disjoint union K3. If h does have a neighbour b in B, this low b has local degree three and its three local neighbours h and the two other B-vertices must be a triangle; thus h sees all of B. In every surviving case h is locally universal, so v,h have exactly six common neighbours.

If d_G(h)=8, the complement on these six common neighbours cannot have two disjoint edges. Contract one nonedge pair through v and the other through h. In the six-colouring pulled back to G−{v,h}, vertex v sees at most four colours among its six other neighbours, h sees at most five among its seven other neighbours, and we can extend to distinct colours for v,h. Thus the complement, already triangle-free by Dirac at v, has only a missing star. There is a five-clique in the common neighbours and with v this yields a forbidden K6 subgraph. We conclude d_G(h)≥9.

For a degree count let n_8 be the number of degree-eight vertices. Each degree-seven vertex sends total charge one to its higher-degree neighbours: one to its unique such neighbour, if there is exactly one, or one-half to each of two higher-degree neighbours otherwise. No degree-eight vertex receives more than four, since no vertex sends it a charge of one. A vertex of degree d≥9 receives at most d. If n=|V(G)| and D=Σ_{v∈V(G)}(d_G(v)−7), then
`n ≤ 5 n_8 + Σ_{v: d_G(v)≥9}(d_G(v)+1) ≤ 5D`,
using d+1≤5(d−7) for d≥9. Hence 2|E(G)|=7n+D≥36n/5. In fact equality is impossible. It would force all higher degrees to be eight or nine, with a degree-nine vertex h receiving nine unit charges from vertices of degree seven whose unique higher-degree neighbour is h. Such neighbours are locally dominated by h, as just shown, so each has degree six in the nine-vertex graph G[N(h)]. Two adjacent such neighbours would share at least three other vertices in N(h) (at least 5+5−7), plus h, forbidden by the proved local classification. They are therefore independent, and there can be at most three of them since they each have six local neighbours. Hence equality permits no degree-nine vertex. Then equality forces each degree-eight vertex to receive eight half charges, so the set of all degree-eight vertices is independent. The degree-seven induced graph has maximum degree at most five, since its vertices have at least two degree-eight neighbours. It has no K6 subgraph, so Brooks' theorem gives it a five-colouring; the independent degree-eight vertices use one additional colour, a contradiction. This is a linear lower bound for minimal counterexamples under the exact K7 exclusion; the 4n−2 bound in [DNR26] has the stricter K7-minus-an-edge exclusion.

## Baseline and novelty check

The December papers [KS26,E26] exclude K7-minus-an-edge, not K7. Earlier Dvořák–Norin–Rahman [DNR26, §7] studies degree-seven vertices of contraction-critical graphs with that stronger forbidden-minor hypothesis and obtains a density reduction. Kawarabayashi–Toft [KT05] controls degree-seven neighbourhoods when both K7 and K4,4 minors are excluded. Rolek–Song–Thomas [RST22] instead considers the different 8-contraction-critical case, including a bound on the number of degree-eight vertices. A search of these primary sources and for the exact degree-seven adjacent-pair statement found no previous statement of the classification above under the single K7-minor exclusion. We do not claim a literature-wide priority guarantee or resolution of Hadwiger t=7.

[general]: https://github.com/openai/math/tree/main/preprints/A-counterexample-to-Hadwigers-conjecture-September-23-2026
[formal]: https://laxarchive.org/lax-793645/index.html
[KS26]: https://arxiv.org/abs/2612.03262
[E26]: https://arxiv.org/html/2612.04223v1
[NS26]: https://arxiv.org/abs/2610.05291
[DNR26]: https://arxiv.org/html/2609.17760v1
[RST93]: https://thomas.math.gatech.edu/PAP/hadwiger.pdf#page=16
[RST22]: https://arxiv.org/html/2208.07335
[FMW13]: https://www.combinatorics.org/v20i2p64
[MS24]: https://arxiv.org/abs/2209.00594
[KT05]: https://doi.org/10.1007/s00493-005-0019-1
