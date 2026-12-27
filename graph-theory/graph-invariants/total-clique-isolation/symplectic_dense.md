# Exact isolation in highly connected symplectic graphs

This gives exact finite families for Xiao–Zhang [Problem 4.2](https://arxiv.org/html/2612.41321v1) and a dense-graph extremal threshold. All symplectic algebra used below is elementary; the classical polar-space graphs themselves are not new.

## Symplectic nonorthogonality graph
Let q be a prime power, m≥1. Let V be a 2m-dimensional vector space over F_q with a nondegenerate alternating form B. Let G(q,m) have projective points (one-dimensional subspaces) as vertices, distinct points adjacent iff their pairing is nonzero (well-defined up to scalar). Its order is N=(q^(2m)−1)/(q−1), degree delta=q^(2m−1).

Its vertex-connectivity and edge-connectivity both equal delta. To prove the lower bound, suppose deleting X leaves a disconnected graph and partition its surviving vertices into two nonempty groups A,B with no edges between. Their vector spans U,W are orthogonal, so a=dim U,b=dim W≥1 and a+b≤2m. Write f(i)=(q^i−1)/(q−1), the number of projective points in an i-space. If a=1 then A is a single point contained in U^perp, and |B|≤f(2m−1)−1 since B lies in U^perp and excludes that point. The case b=1 is symmetric. If a,b≥2, convexity of f gives |A|+|B|≤f(2m−2)+f(2)≤f(2m−1) for m≥2, q≥2. (The case m=1 has no a,b≥2.) Thus |X|≥N−f(2m−1)=delta. Removing a vertex's neighbors is the standard matching upper bound for noncomplete graphs; m=1 gives the complete graph K_(q+1), whose connectivity also is delta=q. Edge-connectivity follows from kappa≤lambda≤delta.

## Exact reduction to a partial-ovoid clique number
Write omega(q,r) for the maximum cardinality of pairwise nonorthogonal projective points in a nondegenerate symplectic space of dimension 2r, r≥1; set omega(q,0)=1 for the purpose of thresholds k≥2. This sequence is nondecreasing (embed symplectic spaces orthogonally).

If k>omega(q,m), G(q,m) is K_k-free and iota_t=0. Otherwise let
 t = max {r∈{0,...,m−1}: omega(q,r)<k}.
Then
  iota_t(G(q,m),k)=m+1−t.
Proof. Let D be a nonempty total k-isolating set, U the span of selected projective points, s=dim U≤|D|, a=rank(B|U). Because D induces no isolates there is a nonorthogonal pair, hence a≥2. Undominated vertices are exactly the projective points in U^perp: no selected point lies in U^perp since every selected point has a nonorthogonal selected neighbor, and no other point in U^perp is adjacent to any selected point. The radical of B on U^perp is U∩U^perp of dimension s−a, and hence rank on U^perp is 2m−2s+a=2r. Clique number of its nonorthogonality graph equals omega(q,r) for r≥1: project to the nondegenerate quotient by the radical; a nonorthogonal clique has distinct nonzero projective images, and conversely any such set lifts to a clique. When r=0 no edges remain, which suffices for all k≥2 even if U^perp=0. Consequently r≤t and r≥m−s+1, giving |D|≥m+1−t.

Choose symplectic basis e_1,...,e_m,f_1,...,f_m with B(e_i,f_j)=delta_ij. Let s=m+1−t (2≤s≤m+1). Select lines of e_1,f_1 and e_1+e_j for 2≤j≤s−1. They are linearly independent; every selected vertex has a nonorthogonal partner f_1 or e_1. Span rank is exactly 2 and dimension s, so its perp has rank 2t. Thus D is a total k-isolating set of the lower-bound size.

## Binary case fully explicit
For q=2, omega(2,r)=2r+1. If t projective points are pairwise nonorthogonal, their Gram matrix over F2 is J_t−I_t, with rank t for t even and t−1 for t odd. Rank≤2r forces t≤2r+1. Conversely J_(2r)−I_(2r) is nonsingular alternating, equivalent to the given symplectic matrix; realize its Gram vectors as a basis and add their sum, paired to each of them by 1. This constructs 2r+1 distinct nonzero vectors (for r≥1), clique. Therefore for all m≥1,
 iota_t(G(2,m),k) = m+2−floor(k/2) for 2≤k≤2m+1, and 0 for k>2m+1.
The exceptional k≥2,n>k+2 requirement of Problem 4.2 does not affect this formula itself.

For arbitrary q and m=2, omega(q,1)=q+1, so iota_t(G(q,2),k)=3 exactly for every 2≤k≤q+1. For q+1<k≤omega(q,2) it equals 2, and for larger k equals 0. This supplies graphs of degree q³, order q³+q²+q+1, and isolation number 3 even when connectivity is an arbitrarily large fraction of order.

## Dense complement threshold and exact equality obstructions

The general k=2 characterization predates this work ([Majaba–Rulete](https://rgnpublications.com/journals/index.php/cma/article/view/3332)); the present result is an explicit sufficient degree bound for every k and the stated equality obstructions.
Let G be connected with n≥2, minimum degree delta=n−1−d>0, so H=complement G has maximum degree d. If
  k delta > d(d−1),
then iota_t(G,k)≤2 (and equals 2 if there is a K_k).
Indeed, for an edge xy in G the undominated set after selecting x,y is their common-neighbor set in H. Over all edges of G,
 sum_{xy∈E(G)} |N_H(x)∩N_H(y)|
 = sum_z [binom(deg_H(z),2)−e(H[N_H(z)])] ≤ n d(d−1)/2.
Since |E(G)|≥n delta/2, some edge has at most floor(d(d−1)/delta) undominated vertices. If <k, this pair is a total k-clique isolating set. Greedily selecting two adjacent vertices per leftover clique further gives universal upper
 iota_t(G,k) ≤ 2+2 floor(d(d−1)/(k delta)).
This is valid even in the K_k-free case (trivial then).

When k delta=d(d−1), the only obstructions to size at most 2 are complements of triangle-free strongly regular graphs H with parameters (n,d,lambda=0,mu=k). Indeed if every edge of G fails to isolate then every nonedge of H has at least k common neighbors. All inequalities above must be equalities; hence G has constant degree delta, H is d-regular, every neighborhood of H is independent (triangle-free), and each nonedge has exactly k common neighbors. Conversely such common-neighbor sets are independent in H and hence K_k in G, so no edge of G isolates.

For a connected G with such H one has d>k: if d=k, any nonneighbors in H have identical neighborhoods; connected H (diameter2 by k>0) is complete bipartite by this equivalence relation and triangle-freeness, giving disconnected G. If d>k, in fact d≥2k: choose nonadjacent u,v with k common neighbors, and w∈N_H(u)\N_H(v), which exists. Then w not adjacent v, and its k common neighbors with v avoid N_H(u) (triangle-free), so d−k≥k. Such G has exact vertex- and edge-connectivity delta. For any cut of G into nonempty groups A,B, all cross pairs are H-edges. If both A,B have≥2 members, triangle-freeness forces each independent in H, and the common-neighbor count k for any within-A pair implies |B|≤k (symmetrically |A|≤k). If one group is singleton the other has≤d vertices. Thus each disconnected remainder has size≤max(2k,d+1)=d+1, giving kappa≥n−d−1=delta.

The exact isolation value here is 3. For a nonadjacent pair x,y in H let C=N_H(x)∩N_H(y), |C|=k, choose w∈C. There exists z outside {x,y}∪C nonadjacent in H to w: there are n−1−d nonneighbors of w distinct from w, of which k−1 belong to C\{w}; x,y are neighbors of w. The difference n−d−k = 1+d(d−1)/k−k>0 since d>k. Since z∉C, it has a G-edge to x or y. Thus {x,y,z} is total in G, and residual common H-neighbors are a subset of C excluding w, size<k. This proves exact 3. The threshold equality is achieved for known triangle-free SRGs, e.g. Clebsch graph (16,5,0,2), and standard further parameters (56,10,0,2), (77,16,0,4), (100,22,0,6). We do not claim their existence or classification as new; our transfer gives their exact total clique isolation values and connectivity. The q,m=2 symplectic examples nearly meet the threshold asymptotically: d=q²+q, k=q+1, n=q³+q²+q+1 differ from 1+d+d(d−1)/k by q²−q=o(n).
