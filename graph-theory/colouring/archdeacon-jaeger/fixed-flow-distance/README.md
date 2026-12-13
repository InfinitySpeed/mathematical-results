# The fixed-flow lifting route cannot resolve Archdeacon–Jaeger

**Theorem.** For every integer m≥6 there is a simple bipartite cubic graph G_m on 20m vertices, of girth six and cyclic edge-connectivity exactly six, admitting a nowhere-zero flow f_m over F_5 whose edge-label Hamming distance from every flow induced by an orientable five-colour double cover is at least 6m, and this bound is attained. Thus the distance is exactly one fifth of all edges. For a natural conditioning of all nowhere-zero F_5 flows on the same inter-piece edge labels, the fraction even locally eligible to lift on every piece is exactly (6/7)^{2m}.

This disproves the proposed shortcut “find any nowhere-zero 5-flow, then lift it,” not the original conjecture of Archdeacon–Jaeger. In fact the graphs here are bipartite and have orientable double covers in three colours. The result also does not refute an algorithm that first finds a flow and then makes a number of changes growing linearly with graph size, or an equivalence asserting the existence of *some* liftable flow.

## Definitions and the local obstruction

Represent the five colours by F_5. On an oriented edge let root (a,b), a≠b, mean colour a on its outward dart and colour b on its inward dart. Reversing the orientation interchanges a,b. At each vertex the formal integer sum of incident outward roots e_a−e_b must be zero. Their scalar differences a−b then define a nowhere-zero F_5 flow. Conversely a lift of a prescribed F_5 flow means assigning roots satisfying both conditions.

Use piece P, the once-subdivided K4. The four old core vertices are 0,1,2,3. There is one port at each subdivision vertex, indexed by the original K4 edge in this order: 01, 02, 03, 12, 13, 23. Orient internal edges from cores to subdivision vertices and ports outward. At each core specify the values on its three incident edges in increasing order of the other endpoint:
    (1,1,3), (1,3,1), (1,3,1), (3,1,1).
At a subdivision vertex the outgoing port value is the sum of its two incoming values. Thus the ordered port tuple is (2,2,1,1,2,2), and the values are nowhere zero and conserved.

These values do not lift even with no constraints from outside P except the designated scalar boundary values. The standalone checker prove-family.py checks this directly: a balanced triple of nonzero roots is a directed triangle of colour labels. For each of the four core vertices, the prescribed scalar differences allow precisely ten ordered triples. Simultaneously translating all colour labels leaves the given differences unchanged, so the first coordinate of the first prescribed root at core 0 can be set to zero, leaving only two triples there. All 2·10³ combinations are examined. At a subdivision vertex the sum of the two roots pointing into it must be a nonzero root (then it is the outgoing port root). No combination passes.

A neighbouring local flow g changes the last core triple from (3,1,1) to (1,3,1), hence changes exactly two internal edges and two ports. A lift is given by the ordered root triples
    ((0,4),(1,0),(4,1)),
    ((1,0),(4,1),(0,4)),
    ((2,1),(1,3),(3,2)),
    ((0,4),(3,0),(4,3)).
The resulting port roots are (1,4),(2,0),(0,1),(4,3),(3,4),(4,2). All these claims are independently replayed from root tables in prove-family.py. It additionally checks via the three free core-to-port variables that exactly seven local nowhere-zero F_5 flows have the original port values, of which six lift locally.

## A cyclically six-edge-connected infinite family

Start with the simple bipartite graph on U_i,V_i (i modulo m) with edges U_i V_{i+j} for j=0,…,5. The shifts (0,1), (2,3), and (4,5) give three edge-disjoint spanning cycles (each pair moves by one in the index every two steps), so every nonempty proper shore has cut size at least six. Replace each node with P, using the corresponding port number for shift j. Reverse the bipartition of each V-piece to make the joined graph bipartite. Give every U-piece the local flow f and every V-piece its negative; all corresponding ports agree with opposite signs. The graph is simple cubic and has 20m vertices and 30m edges. Each P has girth six; a simple cycle using inter-piece edges projects to a closed trail of at least four distinct skeleton edges, and uses a nontrivial internal path between each two consecutive ports, giving girth at least six as well.

For a subset S of a piece, write p for its number of ports and t for the number of internal edges crossing its boundary. Literal verification of the 1,024 local subsets gives:
* t ≥ min(p,6−p);
* t ≥3 if p is 2 or 3;
* t+p≥6 whenever p≤3 and S contains a cycle.

For any cut of G_m of size ≤5, move each piece entirely to the side containing a majority of its ports, choosing arbitrarily on ties. The change to inter-piece cut size is at most the number of ports moved, absorbed by the decrease in internal cut size by the first condition. Thus if both rounded shores are nonempty we obtain a skeleton cut of size ≤5, impossible. Take the complement if necessary so the original selected shore has ≤3 ports in each piece. If it contains a cycle spanning multiple pieces, it uses at least two ports in each of at least two pieces, so at least 3+3 internal edges cross, impossible. If it contains a cycle in one piece, that piece has t+p≥6. Among its p selected ports, suppose q connect to other selected vertices. The p−q seams cross the cut, and the q others have distinct neighbour pieces (the skeleton is simple), each with nonempty proper selection and hence at least one internal crossing. Again at least t+p edges cross, impossible. No cut of size ≤5 separates cycles. A piece has a cyclic complement and six ports, showing equality six.

## Exact distance and conditional count

Let h be any globally liftable flow, represented in the same fixed orientation and colour labels represented in F_5. Its difference from f_m is a flow; its nonzero support cannot have degree one at any vertex by conservation. Each piece must see at least one changed edge because its isolated local f is not liftable. If a piece has zero internal changes, no port can change: the corresponding subdivision vertex would have degree one in the difference support. It also cannot have exactly one internal edge changed, as that edge touches a core vertex with no port. If it has exactly two internal changes, the two edges must share a core vertex or there is again a degree-one core. They reach two distinct ports, so both ports must change as well.

Charge each piece its changed internal edges plus half its changed seams (each seam is shared by two pieces). The charge is at least three, either from at least three internals, or from two internals and two seams. With 2m copies, every liftable flow has at least 6m changes. This is attained by placing the displayed local lift of g on every U-piece and its simultaneous root reversal on every V-piece. It has exactly two changed internals per piece and two changed seams per piece, counted once globally.

When all seams are fixed to the original f values, the local internal scalar flows can each be chosen independently, giving exactly 7^{2m} nowhere-zero scalar flows. Since each piece must be locally liftable for the full graph to lift, at most 6^{2m} of these flows lift; the number passing just the necessary local test is exactly 6^{2m}. This fraction is conditional, not a claim about uniform flows with varying seams.

## Reproduction and relation to prior work

Run `python3 prove-family.py` (standard Python only). The check of nonliftability, the near witness, the seven-versus-six count, and the local cut inequalities are independent of the affine formulation in fixed.py, which is supplied as a discovery tool. The method is a barrier for lifting arbitrary particular flows before attempting a global existence proof.

For the known one-way implication from five-colour orientable double covers to nowhere-zero 5-flows, see François Jaeger, https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Jaeger2.pdf, and Sang-il Oum's exposition https://arxiv.org/abs/2607.16356 (Conjecture 21, Lemma 22).


Source: [pinned research dossier](https://github.com/InfinitySpeed/mathematical-results/blob/18caf94a5fa79a888d8b4ea117ebb29c4ed42a05/research-notes/archdeacon-jaeger/10-continued-research/archives/Jaeger-fixed-flow-distance-20-percent.tar.gz).
