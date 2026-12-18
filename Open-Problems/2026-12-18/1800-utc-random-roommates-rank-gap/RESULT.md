# Random roommates: private rescue beats the mutual-shortlist scale

## Result and scope

For even N with independent, uniformly random strict rankings of the other N−1 agents, call a perfect matching t-stable when no unmatched pair would both improve by at least t positions. With probability tending to one as N tends to infinity there is a t-stable perfect matching at
\[
t=(2+o(1))\sqrt N(\log N)^{1/4}.
\]
Here and below logs are natural. The proof is constructive via graph traversal and one general-graph perfect matching. This answers an upper-bound direction of [Hegarty, Question 1.3](https://arxiv.org/html/2612.27472v1), not the exact asymptotic threshold or the t=2 question. Hegarty announces results in an unavailable follow-up; no priority claim. The smallest mutual shortlist supporting a perfect matching has scale (1+o(1))√(N log N), so this is a strict asymptotic gain over that precise method, not an asserted gain over an unpublished or unknown result.

More generally write I(a)=1-a+a log a. For each 0<a<1 and A with A² a I(a)>1, the same proof gives t=(√A+o(1))√N(log N)^(1/4). This is a sufficient constant, not an optimality claim. The displayed simple constant uses a=1/4, A=4, and an auxiliary constant C=3.

## 1. Coupled graphs with three roles

Give ordered pair uv an independent uniform score X_uv in [0,1]. Each row's score order induces its ranking. Let
- L=log N, λ=A√L, p=√(λ/N), P=8 L/(N p).
- H has edge uv when both scores are at most p, so H is G(N,λ/N).
- F has edge uv when both scores are at most 2P, so F is G(N,4P²), and H is a subgraph of F for large N.
- A directional rescue candidate for u is v with X_uv≤p and X_vu≤P. In particular this is an edge of F.
- U consists of vertices of H-degree less than aλ. Join two vertices of U in an auxiliary graph if their F-distance is at most four.

By binomial tail bounds and a union bound over all rows, with probability 1−o(1):
(a) row scores ≤p imply rank ≤t=ceil((1+N^(−1/8))Np);
(b) row scores ≤P imply rank ≤R=ceil(1.5 NP);
(c) rank ≤R implies row score ≤2P.
For example the bound for (a) has exponent Ω(N^(−1/4)Np), which dominates log N; the other two have exponent Ω(NP). Each u has Bin(N−1,pP) directional rescue candidates. Its mean is (8+o(1))log N, so with high probability every u has more than 2k, for k=ceil(C L/λ), for each fixed C. The lower tail to 2k=o(L) is N^(−8+o(1)) per vertex (or use the standard Chernoff bound to half the mean).

## 2. Correlated rare vertices stay in small acyclic neighborhoods

Choose C with 1/I(a)<C<a A²; such a C exists by assumption. With high probability:
(i) every auxiliary component has fewer than k vertices;
(ii) no vertex in U is within distance three in F of a simple F-cycle of length at most six.

For (i), any connected set of k marked vertices in the auxiliary graph has a connected F-witness consisting of at most 4(k−1)+1 vertices, by taking paths for a spanning tree. Take an ordinary spanning tree of that witness and keep the k marked vertices. Fix the labelled realization of the tree and marks. Its tree-edge event uses only scores on unordered pairs internal to the witness. For each marked vertex, its H-edges to the outside are independent Bernoulli(λ/N); these outside-edge collections for distinct marked vertices share no unordered pair, and are independent of the tree event. Membership in U implies exterior degree <aλ. Since the witness has O(√L) vertices, the binomial large-deviation upper bound is exp(−(I(a)−o(1))λ), uniformly for each mark. For instance the exponential Markov bound with multiplier a gives this directly.

With w vertices, there are at most N^w w^(2w) 2^w choices of vertices, tree and marks. Each tree edge occurs with probability 4P²; N·4P²=O(L^(3/2)). Summing over w≤4k gives a total probability at most
\[
\exp\big(L+O(k\log L)-(I(a)-o(1))k\lambda\big)=o(1).
\]
This estimate never assumes independence between H and F. For (ii), a cycle of length at most six and a shortest path of length at most three from a marked vertex u to it form a connected unicyclic witness on a bounded number w of vertices, with w edges. The sum of witness probabilities before requiring u∈U is polylogarithmic in N, because N^w(4P²)^w is polylogarithmic. Conditional on its edges, u's exterior H-degree still has the same binomial lower-tail bound. The product tends to zero. Also E|U|/N≤exp(−(I(a)−o(1))λ)=o(1), hence |U|=o(N) with high probability.

## 3. Independent rescue partners, bounded damage

For each u∈U, discard every neighbor d in F that is the first step of a simple path of length at most three from u to another vertex of U. A second distinct simple path of length at most three to the same vertex would create a cycle of length at most six at distance at most three from u. By (ii), at most one neighbor is discarded per other U vertex in its auxiliary component, and there are fewer than k such vertices. Choose any surviving directional rescue candidate d(u), possible by Section 1.

Each d(u) lies outside U, the choices are distinct, and no two choices are joined in F. A shared choice or an edge between choices would give a disallowed path of length two or three, respectively. Delete U and its choices from H, leaving the induced graph J of even order N−2|U|. Any remaining v is adjacent in H to at most one of {u,d(u)} for each u: both adjacencies would give a forbidden triangle at u. Moreover if v has deleted neighbors charged to two different u,w, then the concatenation through v between u and w has length at most four in F. Thus all lost neighbors of v are charged to one auxiliary component. Its size is <k and
\[
\delta(J)\ ≥\ a\lambda-k\ \ge d\lambda
\]
for some fixed d>0, since C<a A². No probabilistic assumption on how the rescue candidates are chosen is needed.

## 4. The residual graph has a perfect matching

We use two simultaneous random-graph properties of H. Fix a sufficiently small constant ρ>0, let m=floor(ρN), and write τ=d/7. With high probability:
- Any two disjoint sets of size m have an edge between them. A union bound gives at most 4^N exp(−λm²/N)=o(1) for failure.
- No set W of size w≤3m spans at least τλw edges. With s=ceil(τλw), ignoring impossible s>binom(w,2), the union bound for each w is
\[
(eN/w)^w\left(\frac{ew}{2\tau N}\right)^s.
\]
Choose ρ so that ew/(2τN)≤(w/N)^(1/2) in this range. For large N the display is at most (w/N)^(2w). Summing over w≤√N gives O(1/N); summing over w>√N gives o(1).

For 1≤|S|≤m in J, fewer than 2|S| external neighbors would put all incident J-edges of S inside W=S∪N_J(S), |W|≤3|S|. At least dλ|S|/2≥(d/6)λ|W| edges would lie there, contradiction. So every S of size at most m has at least 2|S| external neighbors in J. Also |V(J)|=N−o(N)>6m and it inherits the first graph property.

To apply [Tutte](https://doi.org/10.1112/jlms/s1-22.2.107), delete any X⊆V(J). If |X|≥|V(J)|/2 the odd-component inequality is immediate. Otherwise there are >3m vertices left. One component contains all but fewer than m vertices: if a component has size at least m, its complement in J−X cannot have size m; if none has size m, accumulate components up to a union of size between m and 2m, contradicting the large-set edge property. Let S be the union outside that large component. If S≠∅ then |X|≥2|S| and the number of odd components is at most |S|+1≤|X|. If S=∅ and X is nonempty the bound is immediate; if X is empty use even order. This proves the perfect matching.

## 5. Finish and compare

Combine this matching with all rescue pairs u d(u). Every agent except the chosen donors has assigned rank ≤t. No such agent can improve by t places. All donors have assigned rank ≤R, so any blocking between two donors would be an edge in F, which was excluded. The result is t-stable. Graph searches find the candidates and the perfect matching in polynomial time; given only the rankings, sample independent rows of uniform order statistics and assign the sorted values in the stated ranking order. Under the random profile law this recovers the required iid score coupling.

For comparison, with K=(1±ε)√(N log N), simultaneous rank/score concentration sandwiches the graph of reciprocal top-K choices between G(N,((1±ε)²+o(1)) log N/N) graphs in the same coupling. The classical perfect-matching threshold of [Erdős–Rényi](https://combinatorica.hu/~p_erdos/1966-16.pdf) for even N is log N/N. Thus this restricted method's threshold has leading constant one at √(N log N). The ratio of the displayed sufficient bound to that comparator is (2+o(1))/(log N)^(1/4). This is an asymptotic comparison, not a finite-size performance claim.

The accompanying finite checker separately checks the private-choice and damage conditions on forests, checks the Tutte step against exact subset and matching oracles, and tests rank stability on actual random strict finite profiles where the rescue construction succeeds. It does not establish the limit theorem or assess typical success at those small sample sizes.
