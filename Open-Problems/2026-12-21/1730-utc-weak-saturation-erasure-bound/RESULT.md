# An erasure-rank bound and a correction to a candidate upper bound

**Theorem.** On an \(N\)-vertex simple graph, a legal move may set aside at most \(j\) vertices and erase the sole edge between two nonempty parts of the remaining vertices. For \(0\le j\le N-2\), a graph that can be emptied has at most
\[
(j+1)N-\binom{j+2}{2}
\]
edges. This is sharp with unrestricted part sizes. With prescribed positive sizes \(s,t\) and \(N=s+t+j\), it follows that
\[
\operatorname{wsat}(K_N,K_{s,t})\ \ge\ \binom{s+t-1}{2}.
\]
The bound also applies when initial target-freeness is relaxed.

**Proof.** Put \(d=j+1\) and choose distinct rational \(a_i\), with \(v_i=(1,a_i,\ldots,a_i^{d-1})^T\). The row for an oriented edge \(uv\) is the linear form \(v_v^T x_u-v_u^T x_v\), for independent \(d\)-vectors \(x_i\). For a move omitting \(Z\), let \(w\) be the coefficient vector of \(\prod_{z\in Z}(X-a_z)\), padded to length \(d\). Set \(x_i=(w^Tv_i)w\) on one part and zero elsewhere. Every current edge other than the unique crossing has value zero: internal edges cancel, and edges meeting \(Z\) have a zero factor. The crossing has nonzero value. In an erasure order the rows are therefore independent (apply the first witness to any dependence and induct). The simultaneous assignment \(x_i=Bv_i\) is in the common kernel for every symmetric \(d\times d\) matrix \(B\). The map is injective because the \(v_i\) span. Hence the rank is at most \(dN-\binom{d+1}{2}\). For sharpness structurally, use a \(d\)-clique joined to \(N-d\) independent vertices: peel spokes from each independent vertex by omitting the other \(d-1\) clique vertices, then peel the remaining clique by omitting all but the endpoints of each target. This does not claim prescribed-part sharpness. The matrix is the classical hyperconnectivity matrix of Kalai, [Graphs Combin. 1 (1985), 65–79](https://doi.org/10.1007/BF02582930); the proof above uses only its explicit coordinates.

**Independent proof of the prescribed-part bound.** Take \(s+t-1\) dimensional vectors \(p_i\) with every set of that size independent and assign \(p_i\wedge p_k\) to edge \(ik\). In each \(K_{s,t}\) copy the \(s+t\) vectors have a unique dependence with all coefficients nonzero. The two weighted sums on its parts are negatives of each other. Their exterior product gives a dependence over all the crossing edge vectors, with every coefficient nonzero. No addition increases the span. The final complete graph spans the entire exterior square, of dimension \(\binom{s+t-1}{2}\). The same proof applies to a complete multipartite target on \(s+t\) vertices: for each added edge group the parts into two groups separating its endpoints. This is an application of the classical weak-saturation span method, not a claim that the method itself is new. An alternative for the structural bound is the infinitesimal-motion proof: in dimension \(j+1\), rotate one side infinitesimally about the affine span of the omitted vertices while leaving the other side fixed; genericity ensures the crossing length changes. With no omitted vertex, translate one side.

## Consequence for the public preprint

[Akhmejanova–Vorobyev–Zhukovskii, arXiv:2508.19435v1](https://arxiv.org/html/2508.19435v1), Theorem 1.3, equation (2), states an upper bound \(\binom{N}{2}-j(s+t-2)-2t+3\) for \(2<s\le t\), \(2\le j<t-2\). This is strictly below the proved lower bound whenever
\[
t-s>\frac{j^2+3j+4}{2}.
\]
For \(s=3,t=11,j=2\), it states at most 77, whereas the lower bound is 78. Thus (2) cannot hold on its stated full range. The lower bound (4) at \(j=2\) is improved by \(s+t-1\). This does not decide the separate balanced conjecture or the correct upper bound throughout the preprint's scope.

We also reconstructed the explicit graph from §5.1 (Figure 7) at \((3,11,2)\). It is initially target-free, has 77 present edges (43 missing), and under exhaustive witness testing only 13 missing edges can be activated; 30 remain stuck. Two independent exact implementations agree on five parameter sets, including this one. This check is not needed for the contradiction of the claimed upper bound and does not by itself rule out every different starting graph. The matrix checker reproduces 90 complete-host and extremal-structural ranks and 520 reverse-generated legal cases over a prime field. No claim is made about peer-review status or first discovery of the classical rank bound.

## A replacement finite upper bound

For \(2\le s\le t\) and \(j\ge\max(0,s-3)\), the standard clique-and-independent-hubs layout gives a strict seed with \(\binom{t}{2}+(s-1)(t+j+1)\) edges. Use a \(t\)-clique \(B\), an independent hub set \(A\) of size \(s-1\), and \(j+1\) initially independent leaves; join \(A\) to \(B\) and all leaves. It is initially target-free: leaves have degree \(s-1\), and there are only \(s+t-1\) nonleaves. Add each leaf–clique edge \(xb\) using parts \(A\cup\{b\}\) and \(\{x\}\cup (B\setminus\{b\})\). Once all are present, add each leaf–leaf edge using one leaf plus \(s-1\) clique vertices against the other leaf plus \(t-1\) remaining core vertices. Finally, add the hub–hub edges, with one hub on each side and all other vertices of the witness outside the hubs; \(t+j+1\ge s+t-2\). This verifies in particular \(78\le\operatorname{wsat}(K_{16},K_{3,11})\le83\), not the exact value. This familiar construction style is not presented as a literature record.
