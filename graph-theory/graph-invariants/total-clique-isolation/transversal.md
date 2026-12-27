# Exact transversal transfer and connectivity-constrained hardness

For any nonempty finite ell-uniform hypergraph H=(C,E), ell≥2, let q=|E|, c=|C|, and tau(H) its transversal number (minimum size of a set meeting every hyperedge). Fix k≥2. We construct a graph G with vertex- and edge-connectivity exactly ell and
  iota_t(G,k)=q+tau(H).
This converts arbitrary transversal instances into the exact total k-clique isolation problem of Xiao–Zhang Problem 4.2, while controlling connectivity explicitly.

Construction: the core is a clique on C. For every hyperedge A_i∈E introduce a private clique U_i=Q_i⊔S_i, |Q_i|=k, |S_i|=ell. Add an arbitrary bijective matching from S_i onto A_i⊂C. No other edges incident to any U_i except its internal clique edges. Then n=c+q(k+ell)>k+2. Deleting <ell vertices leaves all cliques nonempty, connected, and at least one matching edge surviving per group, so G remains connected. Deleting S_i disconnects Q_i; exact vertex-connectivity ell. The cut between U_i and the core consists of exactly ell edges, and edge-connectivity is at least vertex-connectivity, so lambda=ell too.

More generally, the exact isolation formula holds if the core is a clique, each U_i=Q_i⊔S_i is a clique with nonempty S_i, the only external edges of U_i are from S_i to a nonempty neighborhood A_i⊂C, and there are no U_i–U_j edges. Matchings are used solely to guarantee vertex-connectivity in the preceding construction.

Proof of formula. If D is any total k-clique isolating set, put T=D∩C. Since N[Q_i]=U_i, D must meet U_i for every i. If T misses A_i, a unique selected vertex in U_i would have no neighbor selected outside U_i and none inside it, so D must have at least two vertices in U_i. Thus
 |D| ≥ |T|+q+#{i:T∩A_i=∅}.
Adding one arbitrary vertex of A_i for every unhit group yields a hypergraph transversal of size at most |T|+#unhit. Therefore |D|≥q+tau.

Conversely choose a minimum transversal T. It is inclusion-minimal; each t∈T has a private hyperedge A_{i(t)} with A_{i(t)}∩T={t}, and these private groups for distinct t are distinct. For every group select one s_i∈S_i adjacent to some vertex of T∩A_i; for the private groups choose it adjacent to the corresponding t. Then T plus the q selected support vertices induces no isolates: each support has a selected core neighbor, each t has its private support. Every U_i is dominated since it is a clique, and C is dominated because T is nonempty and C is a clique. Thus the resulting D is even a total dominating set. This proves equality, simultaneously iota_t(G,k)=gamma_t(G).

## Edge-connected variant with smaller support sets
If c≥ell+1, put a=max(1,ell−k+1) and |S_i|=a, |Q_i|=k, each U_i clique. Pick one distinguished support in S_i and attach it to all ell vertices of A_i. There are no other cross edges. Every clique has order≥ell+1 (including C); removing fewer than ell edges leaves all internally connected and each group still attached to core. The attachment cut has size ell, hence edge-connectivity exactly ell. Same formula iota_t=q+tau, now graph order c+q(k+a). This construction may have cut vertices and is not claimed ell-vertex-connected.

## NP-hardness at arbitrarily prescribed connectivity
For fixed ell≥2, the transversal problem on ell-uniform hypergraphs is NP-hard by direct reduction from graph vertex cover: for each edge of a simple graph add ell−2 fresh vertices unique to that edge, obtaining an ell-uniform hyperedge. Any original vertex cover hits every hyperedge. Conversely, replace every selected padding vertex by an endpoint of its own original edge (deduplicating if necessary); this gives a vertex cover of no larger size. Thus tau equals the original vertex-cover number. Fix any k≥2 and ell≥2. Applying the exact vertex-connected construction is polynomial size, and known q allows recovering tau from iota_t. The total isolation decision problem is in NP for fixed k since all k-cliques can be checked in O(n^k) and totality is elementary. Therefore the decision problem is NP-complete even among graphs of exact vertex- and edge-connectivity ell, with the explicit core-and-private-cliques structure. This does not assert generic NP-hardness itself is new (total vertex-edge domination has earlier complexity studies); the precise transfer and imposed connectivity are the contribution, priority provisional.

## Exact finite lower-bound interpretation
For q disjoint ell-edges, c=ell q and tau=q. The vertex construction gives the ratio 2/(k+2ell). More generally each hypergraph gives lower ratios (q+tau)/(c+q(k+ell)) and (q+tau)/(c+q(k+a)) for the vertex and edge cases. These permit the construction of new lower examples by arbitrary transversal instances; the unrestricted extremum is not reduced to only this class.

## Independent exact verification
hypergraph_check.js generates 50 distinct hypergraph instances up to base relabeling within fixed parameters and core size (both connectivity modes). It constructs literal graphs, enumerates literal k-cliques and all candidate subsets by increasing size until exact optimum, using no transversal identity in the search. The predicted q+tau agrees in all 50; 297,350 candidate subsets, 2,086 cliques, 8,215 vertex-cut checks and 27 independent Stoer–Wagner edge mincuts. Vertex connectivity witness is deletion of the private S_i. Exact results are supplementary cross-checks, the proof above covers all parameters.

## Optimizing the satellite model via classical transversals
Let h=floor(ell/2). Chvátal–McDiarmid's classical bound tau≤(c+hq)/(ell+h) for ell-uniform hypergraphs ([equality-characterization reference](https://www.sciencedirect.com/science/article/pii/S0012365X14000260)) yields an exact extremal ratio within the vertex-connected satellite class when k≥2h. Put y=c/q. For y≥ell the trivial tau≤q gives ratio≤2/(k+2ell). For y≤ell the ratio is at most
 (ell+2h+y)/[(ell+h)(k+ell+y)],
whose derivative in y has sign k−2h≥0, hence is at most its value at y=ell, namely 2/(k+2ell). Disjoint ell-edges attain this. Thus the earlier private-block graph is sharp among all these exact-transfer constructions in this range. This is not a global upper bound over arbitrary ell-connected graphs.

For k<2h, a different explicit lower example is stronger. Use disjoint copies of a three-edge ell-uniform hypergraph with transversal number 2 and ceil(3ell/2) vertices: if ell=2h, take three disjoint h-sets and their pairwise unions; if ell=2h+1, take disjoint parts of sizes h,h+1,h+1, two edges joining the h-set to each other part and the third the union of the two large parts minus one vertex. There is no common vertex and any two suitable vertices hit all three edges. Then the vertex-connected satellite ratio is
  5/[3(k+ell)+ceil(3ell/2)] > 2/(k+2ell)
precisely when k<2 floor(ell/2). This gives a stronger middle-ratio lower construction.

The edge-connected satellite formula with a=max(1,ell−k+1) gives analogous ratios 2/(k+a+ell) and 5/[3(k+a)+ceil(3ell/2)]. In the range k+a≥ell+2h the same classical bound shows the disjoint example is optimal in that template; the triangle example beats it below the threshold. The known Chvátal–McDiarmid inequality and equality hypergraphs are credited rather than claimed as new.
