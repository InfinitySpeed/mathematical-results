# Exact second drop in the p-partite clique-saturating problem

Let p>=3, n=pq+r, q>=3, 0<=r<p, b=ceil(n/p), S=binom(n,2)-t_p(n). Restrict the minimization to p-partite graphs. Define T=2q-2+1_[r=p-1]. At edge count t_p(n)-d the exact minimum is:
- S for 0<=d<q (already known without the restriction).
- S-(b-1) for q<=d<T.
- S-T for d=T.

In particular the second drop is exactly at 2q-2, except in residue r=p-1 when it is exactly at 2q-1. Qi, [arXiv:2612.19541v1](https://arxiv.org/pdf/2612.19541v1), proves the unrestricted result through d=q and asks in Section 6 about larger linear deficits; this result does not settle the non-p-partite competition. Nor does it replace the all-graph asymptotic profile of [Wang–Yang–Zheng](https://arxiv.org/abs/2608.25831).

## Proof

Fix the p-partition, with part sizes s_i=q+t_i and completion defect D=t_p(n)-sum_{i<j}s_i s_j=sum_i t_i(t_i-1)/2. The actual number of missing cross edges is M=d-D. Sizes are positive: an empty part alone contributes q(q+1)/2>D in the range under consideration. Cross nonedges never saturate. Thus the score is S+D-L, where L is the number of within-part nonedges with no completing clique. Use these three integer inequalities:
1. D+s_i>=q and D+2s_i>=2q-1, by completing the square (or use t(t+1)/2>=0 and min_t t(t+3)/2=-1). If r=p-1 then D+2s_i>=2q: for t_i=-k<=0 the other terms have sum at least k, since t(t-1)/2>=t-1 and their t-sum is p-1+k. For t_i>=0 immediate.
2. D+s_i+s_j>=2q for distinct parts, by t_i(t_i+1)/2,t_j(t_j+1)/2>=0. If r=p-1 equality is impossible, since equality would force both selected deviations in {-1,0} and the other p-2 deviations in {0,1}, whose sum is at most p-2.
3. D>=s_i-b. If r>0 this follows directly from t_i(t_i-1)/2>=t_i-1. If r=0 and t_i>0, the negative deviations have total magnitude at least t_i by balance, hence contribute at least t_i to D.

For an unsaturating pair x,y in a part A, let R_i be their common-neighbor sets in all other parts. If every R_i is nonempty, then put a_i=|R_i|. At least sum_{i≠A}(s_i-a_i) missing edges are incident to x or y. Every transversal of the R_i has at least one missing cross edge not incident to x or y. A uniformly random transversal contains any given missing edge from i to j with probability 1/(a_i a_j); the union bound then forces at least min_{i<j}a_i a_j such edges. Taking i,j attaining that minimum,
M >= s_i+s_j-a_i-a_j+a_i a_j >= s_i+s_j-1.
This contradicts d<=T by inequality 2. Hence every unsaturating pair jointly lacks any common neighbor in a target part B. It uses at least |B| deletions between A and B.

Two active unordered class pairs require disjoint deletion sets, so M is at least the sum of two target part sizes. Whether those targets are distinct (inequality 2) or identical (inequality 1), this exceeds d after adding D. Thus all unsaturating pairs involve one unordered pair of classes A,B. In each direction any two disjoint pairs require at least 2|B| deletions, forbidden again by inequality 1. A triangle of pairs would also require 2|B| deletions, since each vertex of B can meet at most one of the three vertices. A pairwise intersecting family of two-element sets without a triangle is a star. Similarly for the other direction.

If both directions occur, take one pair X⊆A, one pair Y⊆B. Their constraints force at least |B|-2 edges deleted from X to B outside Y, |A|-2 from Y to A outside X, and at least two within X by Y itself (each row and column in that 2 by 2 square must contain a deletion). Hence M>=|A|+|B|-2, so d>=T. With just one direction L<=|A|-1<=D+b-1, by inequality 3. For d<q there is no unsaturating pair by inequality 1. For q<=d<T a balanced construction deleting all q edges from one vertex in a largest part to a smallest other part attains the one-direction bound; additional arbitrary cross deletions do not increase saturation and the bound already proved is universal within the class.

At d=T both directions force exact equality D+|A|+|B|=T+2, so L<=|A|+|B|-2=T-D. Thus the score is at least S-T+2D>=S-T. A single direction is worse for q>=3. In the balanced partition choose A,B to be the two smallest parts, so a+b-2=T, and choose centers x∈A,y∈B. Keep xy, delete every other cross edge incident to x or y between A and B. This realizes two full stars of unsaturating pairs, size T, and attains S-T.

Within the plateau the only possibilities for equality are D=s_A-b and a full star of unsaturating pairs in A. If the center had k>=1 neighbors in target B, the missing-edge budget would be at least s_B+(s_A-2)k≥s_A+s_B-2, contradicting d<T. Thus the relevant row is deleted completely. At the second drop equality forces D=0 and two full stars. The 2 by 2 square of any witness pairs involving their centers must have exactly a matching deleted, and there are no deletions elsewhere except from each of those pairs to the opposite part. If the centers' mutual edge were deleted, the off-diagonal present edges would force all outside-row and outside-column deletions onto the two *noncenters*, leaving the two centers with shared witnesses for pairs with the outside vertices (each side has one, since q>=3). Explicitly, with centers x,y and partners x',y', if xy and x'y' are missing, every z∈A outside {x,x'} must miss y' (because x sees y'), and every w∈B outside {y,y'} must miss x' (because y sees x'). Then both y and w see z, contradiction. Thus xy stays, and the two deleted stars described above are forced.

## Replays and boundary

Two independent literal vertex-neighborhood implementations agree on 1,168,758 distinct small tripartite configurations, including the second drops for all n mod 3 at q=3; 17,082 composition inequalities and 65 explicit balanced witnesses (p=3..7). An independent near-Brouwer search with 3,962 two-deletion patterns from balanced C5-blowup joins found no strictly better *nontripartite* witness at d=q+1, for q=3..9. This does not enumerate all nonpartite graphs or certify their exclusion. No full-class claim is made. Four adaptive phases; 12 tested, 38 deferred.
