# Sixteen triangles: all quotient clusters have at most two petals

This continues the [nine-vertex reduction](sixteen-triangle-restrictions.md). Let an order-41, minimum-order, then edge-minimal Erdős–Gyárfás counterexample have exactly 16 triangles. Its triangle-cluster quotient \(Q\) has nine vertices, is simple, and has minimum degree three. Its only possible triangle-count profiles are
\[
(2^7,1^2),\qquad (2^8,0).
\]
In particular no cluster has three or more triangles, and there are at least seven original degree-at-least-four vertices. A zero in a profile denotes a singleton. This is not a classification of lifts of the two remaining profiles and does not change the unrestricted bound 40.

Use the notation of the prior note: the distance at a quotient vertex is the distance within its cluster between the two original ports. In a simple quotient triangle, the sum of the three distances is in \(\{2,6\}\); in a simple quotient square, it is in \(\{1,5\}\). These cuts follow from the corresponding lifted cycle intervals. Two distinct ports at leaves of a windmill have distance one if they are in the same petal and two otherwise. The distance from the hub to a leaf is one. Each leaf has a unique external edge.

## No two three-petal clusters

By the prior note there are no four-petal clusters, and if there are two three-petal windmills \(U,V\), they have a common singleton witness \(X\), with \(V,X\) paired at \(U\) and \(U,X\) paired at \(V\). Their leaf-neighbor sets have union all nine quotient vertices. Since \(X\) has degree at least three, let \(w\) be a further neighbor. Without loss of generality \(w\) belongs to the leaf-neighbor set of \(U\). The triangle \(U,X,w\) has distances two at \(U\) and zero at \(X\), hence must have zero at \(w\). But the square \(U,V,X,w\) has distances \(2,1,0,0\), a contradiction. Thus there is at most one three-petal cluster.

## The leaf neighbors of one three-petal cluster

Suppose there is one three-petal windmill \(U\), and let \(A\) be its six leaf neighbors, paired by petals at \(U\). Let \(P,Q'\) be the two vertices outside \(A\cup\{U\}\). (Here \(Q'\) is a vertex, not the quotient graph.) Let \(W\in A\) be a two-petal windmill.

* The port from \(W\) to \(U\) is a leaf. Otherwise, any edge from a leaf of \(W\) to a neighbor in \(A\) other than the vertex paired with \(W\) makes a forbidden quotient triangle: its distance at \(U\) is two, at \(W\) one, and at the third vertex at most two. This leaves at most three destinations for four required leaf edges (the paired neighbor, \(P\), and \(Q'\)).
* An edge between two two-petal windmills in \(A\) must join different petals at \(U\). For a same-petal pair, the triangle would start with distance one at \(U\) and positive distances at both windmills, giving a forbidden sum three through five. For a different-petal pair, the triangle starts with distance two at \(U\), so both other distances must be two (they are positive). Therefore the edge uses, at each end, a leaf in the petal opposite the port to \(U\). These edges form a matching. Two consecutive such edges would give a square through \(U\), with distances two at each end of the resulting two-edge path and one at its middle (both edges use the opposite petal); the distance at \(U\) is one or two, giving a forbidden sum six or seven.
* No petal of \(U\) pairs two two-petal windmills \(W_1,W_2\). Otherwise each needs three more distinct leaf neighbors besides \(U\). Only one can be a two-petal windmill in \(A\) by the matching property. An edge to a singleton or one-petal cluster in \(A\) cannot occur because that destination is in a different petal of \(U\), and a permitted triangle would demand distance two also at that destination. Thus each \(W_i\) has one matching edge and leaf edges to both \(P,Q'\). Those two leaf ports are in different petals, so have mutual distance two. Their distances to the port to \(U\) are one and two. Let \(d_P,d_{Q'}\) denote distances at \(P,Q'\) between the ports to \(W_1,W_2\). The square \(P,W_1,Q',W_2\) gives \(4+d_P+d_{Q'}=5\). In contrast the squares \(U,W_1,P,W_2\) and \(U,W_1,Q',W_2\) must each have total five (each total is at least three); adding these totals gives \(2+6+d_P+d_{Q'}=10\). This is inconsistent.

In particular \(A\) contains at most three two-petal windmills.

## No one three-petal cluster

With one three-petal cluster and 16 triangles, counting nine clusters gives only profiles \((3,2^6,1,0)\) and \((3,2^5,1^3)\). The former needs at least four two-petal windmills in \(A\) and has just been excluded. For the latter, \(A\) has exactly three two-petal windmills, paired at \(U\) with the three one-petal clusters \(X_1,X_2,X_3\). The two outside vertices \(P,Q'\) are the other two two-petal windmills.

Each \(X_i\) has two cubic vertices and potentially a high hub. If all three vertices are cubic, choose the port to \(U\) as the hub for this argument; in either case its two leaves have one external edge each. A leaf of \(X_i\) cannot connect to another vertex of \(A\) in a different petal at \(U\): the resulting triangle has distance two at \(U\), one at \(X_i\), and at most two at the third vertex. It cannot connect to the paired two-petal windmill in \(A\) either, because the total distance must be two (the sum is at most four), with one at \(U\) and at least one at that windmill, forcing zero at \(X_i\). The leaf port cannot be reused by an edge to \(U\), nor is a second edge to \(U\) possible. Hence the two leaves of \(X_i\) connect to \(P,Q'\) and the edge to \(U\) uses its hub.

Now choose different \(i,j\). The squares \(U,X_i,P,X_j\) and \(U,X_i,Q',X_j\) have total four before counting the distances at \(P,Q'\) (respectively), so these distances must both be one. But \(P,X_i,Q',X_j\) now has four distances of one, a contradiction.

With no cluster of three or more petals, write \(z,r,s\) for the numbers of singletons, one-petal and two-petal clusters. Then \(z+r+s=9\) and \(r+2s=16\) force \((z,r,s)=(0,2,7)\) or \((1,0,8)\). Every two-petal windmill has a separate high hub.

## Exact finite local controls

The proof above is analytic. This short independent replay checks the port-sum contradictions and size profiles exhaustively over their integer domains.

```python
from itertools import product
T,S={2,6},{1,5}
# Two three-petal clusters, singleton X, possible third X-neighbor.
for d in range(3):
    if 2+d in T: assert 2+1+d not in S
# Two two-petal clusters paired at U: leaf contacts to P and Q.
square_pairs=0
for a,b,dp,dq in product((1,2),(1,2),range(3),range(3)):
    if 4+dp+dq in S:
        square_pairs += 1
        assert not (1+a+b+dp in S and 1+(3-a)+(3-b)+dq in S)
# Two one-petal clusters sending their two leaves to P and Q.
for dp,dq in product(range(3),repeat=2):
    if 4+dp in S and 4+dq in S: assert 2+dp+dq not in S
# Nine quotient vertices and 16 original triangles, with at most one 3-petal.
profiles={k:[(a,b,c) for a,b,c in product(range(10),repeat=3)
    if a+b+c+k==9 and b+2*c+3*k==16] for k in (0,1)}
assert profiles=={0:[(0,2,7),(1,0,8)],1:[(0,3,5),(1,1,6)]}
print('exact small systems:', {'paired_W_square_controls':square_pairs,'profiles':profiles})

```
