# Exact slide metrics for visible triples on a cycle

For n>=3 let C_n be the simple cycle whose vertices are 0,...,n-1 in order. A set of three tokens is **visible** if each pair has a host geodesic avoiding the other token internally. A move slides one token to an unoccupied neighbor and keeps the set visible. The mixed graph allowing token addition/removal is not the metric here.

**Theorems.** For n>=4 put h=floor(n/2). The visible-triple slide graph is isometric, but not strongly convex for n>=5, in the unrestricted three-token graph. Its diameter is exactly
```
floor(3*h/2) - 1.
```
At n=3 it is a singleton. The metric statement is stronger: for any k>=2 and uniform allowed cyclic gaps L<=g<=U among k tokens, with 1<=L<U and kL<n<kU, the layer preserves unrestricted token-slide distances, even when each oriented cycle edge has its own nonnegative cost. Visibility for this assertion is always evaluated using the stated gap condition, not recalculated from traversal costs.

Reference: [Fresán-Figueroa–Goldfeder–Lozano-Piña, arXiv:2610.24324v1, Lemma 6.2 and Theorem 6.3](https://arxiv.org/html/2610.24324v1), gives the maximum of three, the sharp gap criterion 1<=g<=h, and connectivity. Those facts are not claimed here. The exact metric, diameter, and general gap-layer transfer are the targets.

## 1. Integral monotone scheduling

Open the circle into a periodic sequence of lifted coordinates x_1<...<x_k<x_1+n, assigning target lifts y_1,...,y_k in the same cyclic order. For the final gap use x_(k+1)=x_1+n. Suppose both lifts satisfy L_i<=x_(i+1)-x_i<=U_i with positive L_i<U_i and sum L_i<n<sum U_i. There is a legal schedule moving each coordinate monotonically toward its own target, in exactly the sum of absolute coordinate differences.

Indeed, attempt to increment some x_i<y_i. If a tight inequality x_i-x_j<=c (including the fixed n offset when appropriate) blocks that increment, then y_j-x_j>=y_i-x_i>0, so x_j is also eligible for incrementing toward its target. The waiting arrows along tight cyclic constraints cannot form a two-cycle using the same gap because L_i<U_i. An entire directed cycle of the k gaps would force all lower or all upper bounds simultaneously, contrary to the sum assumption. At k=2 the second gap may provide the reverse arrow, but that still means all lower or all upper bounds simultaneously. Thus an unblocked eligible coordinate exists. One can first finish all positive deficits and then reverse the argument for decrements. Each step reduces the sum of absolute deficits by one. The coordinates stay within the respective intervals between endpoints. At the endpoint sums the strict condition really matters: if all gaps are forced at a common lower or upper limit, no single slide is possible, although distinct rotations can exist.

## 2. Exact metric via a median cut

For two sets S,T of the same size, let P_i=sum over j<=i of (1_S(j)-1_T(j)). The clockwise net traffic on edge i->i+1 must have the form P_i-z for a common integer z. This follows by conservation at each vertex. With unit costs, every schedule therefore pays at least
```
min_z sum_i |P_i-z|,
```
which is the total absolute deviation from any median of the P_i. More generally with costs c_i^+ and c_i^- for clockwise and anticlockwise traversals, the lower bound is
```
min_z sum_i [ c_i^+ max(P_i-z,0) + c_i^- max(z-P_i,0) ].
```
A minimizer can be taken among the P_i because this convex piecewise-linear function is monotone outside their range and affine between consecutive values. These standard flow lower bounds need not on their own guarantee feasible slides.

For the upper bound, choose an edge where P_i=z, cut there, and match the increasing lists of source and target positions inside the resulting interval. For each interior edge of that interval, this order match never asks two tokens to cross in opposite directions: their relative orders at source and target would then be reversed. Its cost is exactly the displayed net-traffic value. Because both endpoints satisfy the same uniform gap bound, the monotone schedule from §1 realizes this match and thus its cost while staying inside the layer. None of its moves crosses the selected cut, because each matched token is monotone inside the interval. This proves equality and isometry. The usual unrestricted graph also attains its same lower bound; alternatively the feasible-layer upper bound and the unrestricted lower bound already sandwich both distances.

## 3. Sharp triple diameter

Run a clockwise scan of the three plus events (source tokens) and three minus events (target tokens). Coincident opposite signs may be ordered with a zero intervening interval, which does not change traffic costs. Relabeling the event origin, reflection, and interchanging plus/minus reduce the 20 words to three patterns:
```
+-+-+-,  +++---,  ++-+-- .
```
Alternating signs give only two neighboring traffic levels and distance at most h. For +++--- the two visibility constraints crossing the other triple require n+c+f<=2h, where c and f are the intervals after the third plus and the last minus. This is possible only for even n and c=f=0. Only two neighboring traffic levels then have positive weight, again giving distance at most h.

For ++-+-- let a,b,c,d,e,f be the intervals immediately after the successive events. Level weights 0,1,2 are f, a+c+e, b+d. Write x=b+d. The same-sign intervals a,e are at least 1, even in the presence of coincidence. The two wrap-side visibility bounds are d+e+f<=h and f+a+b<=h, so x+2f<=2h-2. In particular f<=h; the level-0 cost is at least the level-1 cost. Taking the better of median candidates 1 and 2 gives the distance
```
f + min(x,n-x).
```
Let s=min(x,n-x). Then s<=h and s+2f<=2h-2. Thus distance <= h-1+floor(s/2) <= floor(3h/2)-1. This bound also dominates the first two cases for h>=2.

For equality write n=2h+epsilon, j=floor(h/2), choose a=e=1, f=j-1, x=h+epsilon*(h mod 2), b=floor(x/2), d=ceil(x/2), and c=n-2-f-x. These lengths are nonnegative and realize two triples: the plus gaps are a, b+c, d+e+f; the minus gaps are c+d, e, f+a+b. All are positive and <=h (substitute h=2j or 2j+1 and epsilon=0 or 1). The event count gives s=h and cost f+h=floor(3h/2)-1. Small values with f=0 simply share a token. This is a uniform diameter witness.

## 4. Convexity, counts, and small layers

For n>=5 start with clockwise gaps (h,2,h+epsilon-2), where epsilon=n mod 2, and move the first and second tokens one step clockwise. Their final gaps are (h,1,h+epsilon-1), legal. Moving the first token before the second remains legal; moving the second first produces gap h+1 and leaves the layer. These two length-two routes are both globally shortest because two vertices must be replaced, proving failure of strong convexity. At n=3,4 the visible triple layer is the whole unrestricted triple layer.

For n>=4 the vertex count is (n/3)*binom(h+1,2) when n is odd, and (n/3)*(binom(h+2,2)-3) when n is even. To see it, count labelled starting tokens and gap deficits h-g_i summing to h-epsilon, then divide by three. For edges in the layer the count is n*binom(h,2) for odd n, and n*(binom(h+1,2)-2) for even n. Count oriented legal gap transfers at a labelled starting token. Enforcing the recipient deficit at least one and the donor deficit at most h-2 gives compositions of h-epsilon-1 with two entries at most h-2; there are six ordered choices of the two gaps, divide by three choices of starting token and by two directions of each edge.

The k=0,1 layers have the trivial diameter zero and the host diameter h. At k=2 all pairs are visible. The unrestricted two-token diameter is n-2: for alternating signs prefix values have only two neighboring levels (cost <=h), and for ++-- the intervals after the first plus and first minus each have length >=1, leaving at most n-2 in the level-1 cost. Adjacent pairs on opposite sides attain n-2 by taking those same-sign intervals to be 1 and splitting the remaining n-2 as evenly as possible. These counts and the k=2 formula are ancillary.

## 5. Independent checks and limitations

A direct visible-layer BFS, cyclic order matching by lift, and prefix median all agree on **791,118** pairs through n=29 (through n=16 all sources, thereafter every rotational representative with a token at 0). Visibility itself agrees with explicit shortest-host-arc avoidance on 31,465 candidate triples through n=30. Further BFS tests cover 174 nonstandard gap bands and 410,929 pairs; directed and undirected cost formulas agree with Dijkstra on 89,820 comparisons across 80 settings. Literal formulas for counts on 97 orders and diameter witnesses on 197 orders, and 196 nonconvexity witnesses, were checked separately. No assumptions in the proofs depend on these cutoffs.

This does not settle exact slide metrics for arbitrary host graphs or for recomputing visibility in a weighted host. No historical priority claim is made for circular transport, token graph facts, or any result beyond the stated scope.
