# Upper irredundance in arbitrary products of complete multipartite graphs

**Result.** For every finite direct product of complete multipartite graphs, the upper irredundance number equals the independence number. This covers the 37 balanced exceptions and the unbalanced extension (Conjectures 1.1 and 1.2 of [Alon–Defant](https://arxiv.org/abs/1904.02595)). The proof below does not depend on an exhaustive graph search.

For factor i of order n_i, write a_i for its largest part size and let N = product(n_i). Assume all factors are nonempty. If a factor is edgeless, the product is edgeless and both parameters are N. Otherwise put p = max_i a_i/n_i. If p ≤ 1/2, the common value is pN. If H = {i: 2a_i > n_i} is nonempty, define b_i = n_i−a_i and
```
f(U) = product_{i in U} a_i × product_{i in H\U} b_i .
IR = alpha = product_{i not in H} n_i ×
             sum over unordered pairs {U, H\U} of max(f(U), f(H\U)).
```
In particular it need not be pN: three copies of the graph with parts 3, 1, 1 give 81 on 125 vertices, not 75.

## 1. A graph bound from a matching
For an irredundant set S, let L be the selected vertices with no selected neighbor, and put s = |S\L|. Each of the s other vertices has a private neighbor outside S, and these s private neighbors are distinct. Their set W and S are disjoint from the open neighborhood of L. If M is any matching with u unmatched vertices, the partners of the matched vertices of L give at least |L|−u distinct vertices in that neighborhood. Hence N ≥ |S|+s+|L|−u = 2|S|−u. Consequently IR ≤ (N+u)/2.

## 2. At least one factor has a part larger than half
For i in H, let A_i be the largest part and B_i its complement. All A_i–B_i edges are present. A sign block U of the product uses A_i on U and B_i on H\U and leaves the other coordinates free. Complementary sign blocks partition the vertices into disjoint pairs of blocks.

Every light factor admits a vertex permutation that sends each vertex to a neighbor: place its parts consecutively around a circle, and shift by floor(n_i/2). Each part has at most floor(n_i/2) entries, so a shifted vertex cannot remain in its own part. Taking products gives such a permutation on the light coordinates. In each pair of opposite sign blocks, inject the smaller heavy-coordinate tuple set into the larger one. Combine the injection with the permutation on the light coordinates. This is a matching of every vertex of the smaller block to a distinct vertex in the larger block, because there is an edge in every coordinate. Combining the matchings on the disjoint pairs leaves precisely the sum of the differences of the two block sizes unmatched.

Take the larger block from each opposite pair and break ties arbitrarily within each pair. The resulting union is independent. Indeed set w_i = log(a_i/b_i) > 0. The chosen sign patterns U have w(U) at least half the total. If two such patterns were disjoint, positivity of the weights would force equality and make them opposite patterns, which cannot both be chosen. The same argument for one block shows it has a heavy coordinate. Two vertices in the chosen union therefore always share some A_i, so they are not adjacent. This independent set has size (N+u)/2 for the matching just constructed. Section 1 gives the reverse inequality.

## 3. No factor has a part larger than half
Write d for the number of factors, D=2^d, p=max_i a_i/n_i, and c=log_2(1/p) ≥ 1.

### 3.1 A dimension bound keeping track of the isolated selected vertices
Give each part in coordinate i a distinct rational label j and assign it v_j=(1,j) in Q². To a vertex assign the tensor of its coordinate vectors in Q^D; duplicates are allowed for clones. The tensor product B of the forms det(−,−) is nondegenerate, and the evaluation of B on two vertices is nonzero exactly when they are adjacent. B is symmetric or alternating according to the parity of d, so left and right orthogonality agree.

Let U be the span of the tensors assigned to L and r=dim U. The identities of nonadjacency in L give U⊆U^perp. Each tensor assigned to a nonisolated selected vertex and each tensor assigned to its private neighbor lies in U^perp. The restriction B on U^perp factors through U^perp/U, of dimension D−2r. The cross matrix of pairings from those selected vertices to their private neighbors is diagonal with nonzero diagonal. Its rank is s, so **s+2r≤D**. The previously used bound s≤D forgets the rank occupied by L.

### 3.2 A sharp tensor-grid mass bound
For any subset T of vertices whose tensors have span dimension r, we show that its fraction of all vertices is at most (r/D)^c. Induct on the number of coordinates, starting with the empty tensor of dimension one. In the last coordinate, the two highest slice ranks are a≥b, with b=0 if only one is nonempty. Their contributions to the full span are linearly independent subspaces, since the two last-coordinate vectors are independent. Thus r≥a+b. Set M=2^(d−1). By induction and because each slice has total ambient mass at most p≤1/2, the fraction is at most p(a/M)^c+(1−p)(b/M)^c. For a>0, write t=b/a. The scalar inequality
```
1 + (2^c−1)t^c ≤ (1+t)^c  (0≤t≤1,c≥1)
```
follows because ((1+t)^c−1)/t^c is nonincreasing on (0,1] (derivative c[1−(1+t)^(c−1)]/t^(c+1)) and has value 2^c−1 at 1. Since p=2^(−c), the mass estimate is at most ((a+b)/(2M))^c≤(r/D)^c. The a=0 case is immediate.

### 3.3 Combined inequality and small dimensions
It follows for every irredundant set that
```
|S| ≤ s + pN(1−s/D)^c ≤ pN + s(1−pN/D).
```
A largest part in a coordinate realizing p gives an independent set of size pN. Hence if pN≥D, both parameters equal pN; if pN>D every maximum irredundant set is independent.

If a factor has exactly two parts in the no-heavy case, the product is bipartite, and its two sides have equal size N/2. All factors have the shift permutations above, so the product has a perfect matching: on one of the bipartition classes use the product permutation, which maps it bijectively to the other. Section 1 proves equality. Otherwise every factor has at least three parts, so for d≥3, pN≥3^(d−1)>2^d. For d=1 the only case pN<2 is a complete graph, where both parameters equal one. For d=2, pN≥4 unless both factors have order three, when the only residual graph is K3×K3. Here is a self-contained check, also covered by the known small-factor result cited by Alon–Defant in their proof of Theorem 1.2. The quantitative inequality above shows that a nonindependent irredundant set of size at least four must have precisely four social vertices and no lonely vertices (test s=2,3,4 with pN=3, D=4, c=log₂3). Regard them as cells in a 3×3 array. Some row contains two cells, which we can put in columns 0 and 1. It cannot contain a third: a private witness outside that row could not agree in column with both other cells. The witnesses of the two cells must be outside their row, one in column 1 and one in column 0. If the remaining two selected cells are in the same row, both witnesses must be in that row (otherwise they would both need to agree in column with two different cells there). That row would then have its two selected cells in the sole remaining column, impossible. If the two remaining cells are in different rows, the two witness constraints force their columns to be 0 and 1, respectively. A witness for the remaining cell in column 0 must avoid column 0 for adjacency, thus be in the first row to avoid covering its selected cell in column 0, and be in column 1 to avoid covering the remaining cell in the third row. But that position is already selected. This completes the proof for all products.

## Prior art and scope
[Defant–Iyer, §4](https://doi.org/10.1016/j.disc.2018.06.031) formulated the upper-domination equality. [Burcroff](https://arxiv.org/abs/1809.04769) strengthened it to irredundance. [Alon–Defant, Theorems 1.2–1.3](https://doi.org/10.1016/j.disc.2020.111902) left 37 balanced exceptions and posed the all-multipartite version as Conjecture 1.2. The tensor pairing reformulates their multilinear argument; the quotient rank and weighted mass bound are the additional steps used here. The exact two-factor independence number was already obtained by [Hon et al.](https://www.sciencedirect.com/science/article/pii/S0304397515002923), and [Tóth](https://doi.org/10.1137/080725751) settled the ultimate categorical independence ratio for complete multipartite graphs. Independence-number priority is not claimed. A dated literature search did not identify a resolution of Conjecture 1.2; this is not a guarantee of priority. This research-branch proof is not a submitted or externally refereed paper.
