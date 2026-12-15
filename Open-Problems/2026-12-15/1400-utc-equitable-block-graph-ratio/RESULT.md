# Sharp large-scale factor 4/3 for a central clique with attached clique blocks

**Results.** Let G be obtained from a central clique by attaching any number of disjoint clique blocks, each along one central vertex; no attachments are iterated. Write n=|V(G)| and use Lauri's L=L(G). We give an exact prescribed-size criterion with the central colors fixed. In this class, along any sequence with L→∞ and n/L→∞,
```
limsup chi_eq(G)/L <= 4/3.
```
An explicit connected family, with exactly three cut vertices, attains the limit 4/3 in that regime; its entire equitable spectrum is determined. In particular Lauri's construction with limiting ratio 5/4 is strengthened on the asymptotic lower-bound side. This does not claim that 4/3 bounds the ratio on all finite block graphs, nor that it is the best universal lower constant: see the seven-vertex tree below. The arbitrary-depth multiplicative question remains open.

## 1. Exact prescribed-size test

Suppose the central clique has m vertices and its colors are distinct. Index its assigned colors among q≥omega(G) colors, with r_i=1 if color i occurs in the central clique and zero otherwise. For an attached block B, let p_B be its number of private vertices and let i(B) be its center's color. For target class sizes s_i≥r_i summing to n, put x_i=s_i−r_i. For j≥1 write
```
D(j)=sum_B min(p_B,j),    M_i(j)=#{B : i(B)=i and p_B>=j}.
```
Then the sizes are feasible if and only if, for every j=1,…,q, the sum of the j largest entries of the vector (x_i+M_i(j)) is at most D(j).

For proof, send p_B units of flow from the source into each block, one unit at most from a block to each color other than its center's color, and x_i units of capacity from color i to the sink. Saturating source arcs exactly colors all private vertices, by integrality. The max-flow/min-cut condition, grouped by each set S of target colors, is
```
sum_{i∈S} x_i <= C(S)=sum_B min(p_B, |S|-1_{i(B)∈S}).
```
For a fixed color set, each block vertex can be placed on either side of the cut independently, giving exactly the minimum in this formula. For |S|=j, decreasing j to j−1 costs one precisely when p_B≥j, giving the top-j criterion. This does not assert that a single choice of which colors are larger works for arbitrary equitable target-size profiles. The next bound guarantees all such choices in its asymptotic regime.

## 2. Upper bound in the regime L and n/L both large

Let T be the number of attached blocks, M the maximum number attached at any central vertex, and P=n−m. With at least one attachment, alpha_min=1+T−M: a central vertex belongs to an independent set with exactly one representative in every block not attached to it, and no others. A private vertex belongs to an independent set of at least T by taking one private vertex in each attached block, so is not a smaller obstruction. Write rho=n/L. Then T≥M+rho−2 from the definition of L. Also m≤L and p_B≤L−1.

Take q=ceil((4/3+epsilon)L) for a fixed epsilon>0. As rho→∞, any equitable demand x_i≤ceil(n/q)≤rho/(4/3+epsilon)+1. It is enough to show the cut inequalities for any choice of large colors. For j=1, C(S)≥T−M≥rho−2. For j≥L all caps are p_B, so C(S)=P and the inequality holds. For 4≤j<L, C(S)≥(j−1)P/(L−1), since min(p_B,j−1)≥(j−1)p_B/(L−1). This is at least (3/4−o(1))j rho uniformly in j, enough by the chosen epsilon.

For j=2 and j=3, if T≥j ceil(n/q) each block contributes at least one and the cut holds. Otherwise T=O(rho). Put y_B=(p_B−1)/(L−2), y=sum_B y_B. Then y=(P−T)/(L−2)≥(1−o(1))rho, by P≥n−L and the bound on T. For 1≤r≤L−1, min(p_B,r)≥1+(r−1)y_B, the chord joining the endpoints of this concave function of p_B. Thus
```
C(S) >= T+(j-2)y + sum_{B whose center color is outside S} y_B
     >= rho−2+(j−2)y+M+max(0,y−jM)
     >= rho−2+(j−2+1/j)y.
```
The middle line follows since each y_B≤1 and at most jM blocks have centers in S. The last line minimizes the piecewise-linear expression M+max(0,y−jM) at M=y/j. The resulting coefficient j−1+1/j is 3/2 when j=2 and 7/3 when j=3, at least 3j/4. Hence for sufficiently large L and rho the cut criterion holds. As epsilon>0 is arbitrary, this proves the upper limit. No assumption on how quickly the two quantities diverge is required.

## 3. Exact spectrum attaining the limit

Let k≥3 and t≥2; take a central K_k with distinguished vertices v,w,c, attach t copies of K_k at each of v and w, and attach s=t−1 leaves at c. Then
```
n=(2t+1)k−t−1,    alpha_min=2t,    L=k.
h=t+1+floor((t−1)/2),    q0=floor(n/(h+1))+1.
```
The equitable spectrum consists of every integer q from q0 through n, **except** that q0 itself is absent when t is odd and q0(h+1)−n=1. In that case the minimum is q0+1. Here q0≥k because n>(k−1)(h+1). The formula for alpha_min follows from §2; (n+1)/(2t+1)≤k.

In any coloring the two distinct colors on v and w have total size at most 2+2t+s. Each of the 2t noncentral large clique blocks contributes at most one vertex to those two color classes combined, because its center has the other of those colors; leaves contribute at most s. Thus both cannot have size ≥h+1, proving q≥q0. If t is odd and n=q0(h+1)−1, then there is only one size-h class and all others have size h+1 (q0≥3). The two anchors would need total ≥2h+1, although their cap is 2h, giving the exact exceptional failure.

To prove sufficiency put the two smallest class sizes on v,w and any remaining class sizes on the other colors, including c. If q=q0 and the smallest size equals h, at least one class is small; two are small when q0(h+1)−n≥2. The only possible excess over the two-anchor cap is exactly the excluded case. For q≥q0+1, either the largest class is at most h or the number of size-h classes is at least two by q(h+1)−n≥h+2. In all allowed cases the two anchors meet their joint cap; each alone meets size ≤1+t+s (because h+1≤1+t+s). The largest demand of any other color is at most h+1≤2t.

For any nonempty S of size j≤k−1 the right side C(S) of the cut is
```
2t j − t |S∩{v,w}| + s 1_{S≠{c}},
```
where v,w,c in this formula denote their colors. All nonanchors have x_i≤2t, and the anchor demand beyond its t regular slots can be met by the s leaves by the preceding single and joint bounds. If j≥k, C(S)=P and the cut is automatic. This finishes the construction and proves the full spectrum. Taking both k,t→∞ gives chi_eq/k→4/3 and n/L→∞. This is a quantitative extension of [Lauri's shared pendant obstruction](https://arxiv.org/html/2608.14517v1).

## 4. Why the asymptotic scope matters

In the seven-vertex tree formed from a three-vertex path by attaching two leaves at each endpoint, the unique bipartition up to interchange has sizes 2 and 5, so no equitable two-coloring exists. Each endpoint belongs to a largest independent set containing it of size 3; every other vertex belongs to an independent set of size 5. Thus L=2. An equitable 3-coloring puts both endpoints in one class, the middle and one leaf in a second, and the last three leaves in a third. The ratio is 3/2, so the 4/3 result cannot be read as a universal finite factor even on trees. We make no novelty claim for this simple example or the underlying max-flow theorem.

The checker compares a literal integral network flow with the sorted cut test on independent inputs, and checks both candidate-optimal endpoints and the rounding correction for the explicit family. These are finite cross-checks, not the proof of the limit.
