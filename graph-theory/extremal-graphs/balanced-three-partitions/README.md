# Exact balanced three-partition norms for small exponents, and bipartite optimization at every finite exponent

## 1. Statements and baseline

For a simple triangle-free graph G on n=km vertices, let D_{k,p}(G) be the minimum of the p-norm of (e(A_1),...,e(A_k)) over partitions into k sets of size m. Write B_{k,p}(n)=max_{0<=a<=n} D_{k,p}(K_{a,n-a}).

Li, Li, Wang and Wang, *Find more sparse subsets and balanced partitions in K_3-free graphs*, arXiv:2612.40887v1, Problem 1.5, explicitly asks for the extremum. Their Theorem 1.6 determines p=infinity for every k, and Theorem 1.7 says the extremizers are complete bipartite for each fixed sufficiently large p depending on k and all sufficiently large multiples of k, without an explicit p threshold or evaluating B. Their qualitative large-p theorem is credited. Here we evaluate the bipartite comparator itself. Wu, arXiv:2610.25902v1, concerns k=2, not k=3, and is an antecedent to the norm comparison and two-coordinate identities used here. Balogh, Clemen and Lidicky, *10 Problems for Partitions of Triangle-free Graphs*, arXiv:2203.15764, Theorem 1.6, gives D_{3,1}<=n²/36 for all sufficiently large n divisible by 3, with equality only K_{n/6,5n/6} and K_{n/2,n/2}. Our results use, and do not claim novelty for, that theorem.

**Theorem A.** For every fixed 1<=p<2, all sufficiently large multiples n=3m satisfy
max_G D_{3,p}(G)=floor(m²/4).
For p=2, the exact maximum for sufficiently large m is:
- m even: m²/4;
- m odd: sqrt(f²-4(r-1)), where r=(m-1)/2 and f=r(r+1).
The balanced complete bipartite graph K_{floor(n/2),ceil(n/2)} attains these values. Thus the entire interval [1,2] is determined for k=3, including the exact finite parity correction at its upper endpoint; the p=1 endpoint is the cited earlier theorem. This is not a solution for all p or k.

**Theorem B.** For every k>=2, m>=1, and finite real p>=1, the complete bipartite optimum can be evaluated by the exact one-dimensional formula below in O(k m log m) arithmetic comparisons. All arithmetic counts are in a real-arithmetic model; integer p permits exact integer comparisons.

**Theorem C.** For fixed k>=3 and p>=6 let eta=k^{1/p-1}, R=(1-eta)/(1-eta/k). Then B_{k,p}(n)/n² tends to R(1-R)/k² as m grows. For all sufficiently large m every maximizing shore size, up to complement, is floor(Rm) or ceil(Rm). The finite value is obtained by evaluating these two integer candidates via the uniform split formula below. The "fixed p" restriction is essential for this asymptotic theorem: exact finite counterexamples to ignoring it are supplied.

## 2. Exact reduction to minority occupancies (Theorem B)

Put c(x)=[x(m-x)]^p for integer x in [0,m], M=floor(m/2), and

Phi_h(s)=min { sum_{i=1}^h c(y_i): 0<=y_i<=M integers, sum y_i=s },

with value +infinity if infeasible. If a=jm+r, 0<=r<m, then for r>0

D_{k,p}(K_{a,km-a})^p=min(Phi_{k-j}(r), Phi_{j+1}(m-r)).

If r=0, the answer is zero. In particular m=1 presents no nonzero residue case.

Proof. Write each occupancy x_i as y_i or m-y_i, where y_i<=M. If positive minorities of opposite signs occur, reduce both by the smaller of the two; the total occupancy is preserved and the cost cannot increase since c is increasing on [0,M]. Repeat until only one minority sign survives. Suppose these are low occupancies. If j' is the number of pure m parts, their minority mass is (j-j')m+r, so j'<=j. Change any j-j' remaining parts to pure m: removing their minorities removes at most (j-j')M, leaving at least r units among k-j parts. Reduce these remaining minorities until their sum is r; costs only fall. If all surviving minorities are high instead, reflect x -> m-x and use the same argument. The two displayed orientations are themselves feasible when their Phi is finite. This proves the identity.

To evaluate Phi, let Delta(x)=c(x+1)-c(x), x=0,...,M-1. This discrete difference is unimodal. Indeed c'(t) has one maximum on [0,m/2] for p>1 (its second derivative changes sign once); for p=1 it is decreasing. The sign of c'(t+1)-c'(t) is initially nonnegative, then nonpositive, with at most one switch in the interval straddling the maximum. Thus Delta increases then decreases. Let J be an index maximizing Delta (choose earliest if tied). If J<x<=y<M, transfer one unit from x to y: the change is Delta(y)-Delta(x-1)<=0. Repeating concentrates all but at most one of the occupancies above J into either J or M; it terminates, e.g. by increasing sum of squares. The remaining occupancies <=J are optimally balanced, by the reverse transfer inequality for increasing differences.

Consequently enumerate z=0,...,min(h,floor(s/M)) cap values M (M>0), one distinguished value b in [0,M-1], and let the other h-z-1 occupancies split s-zM-b as evenly as possible subject to 0<=y<=J. Also include the all-cap case. In the intended applications s<=m, so z ranges over at most a constant number of values (for m=2,3 handle M=1; floor(m/M)<=3). This exact formula costs O(m) arithmetic comparisons. For each residue block j, Phi_{k-j}(r) is nondecreasing in r and Phi_{j+1}(m-r) nonincreasing; each infeasible profile is treated as infinity. Binary search their crossing and compare the neighboring residues, obtaining the maximum over that block in O(m log m). If desired, locate all maximizer plateaus with further binary searches. Taking all k blocks proves the claimed bound.

## 3. Proof of Theorem A

Write m=n/3, f_m(x)=x(m-x), and F=floor(m²/4). Balogh--Clemen--Lidicky implies D_{3,p}<=D_{3,1}<=F for all p>=1 and sufficiently large n=3m, since the p=1 minimum is integral.

We use the exact identity, valid for x+y=s, t=xy:
f_m(x)^2+f_m(y)^2=f_m(s)^2+2t[t+(m-s)(2s-m)].
It follows by expanding the squares.

For the balanced complete bipartite graph the minority comparator has two profiles Phi_2(s), with s=floor(m/2) or ceil(m/2). When m is even, both sums equal m/2 and the identity gives cost at least F in the 2-norm. Since p-norm dominates the 2-norm for p<=2, concentrating one minority at m/2 attains F for all 1<=p<=2.

When m is odd, put r=(m-1)/2 and F=r(r+1). For s=r, the correction is 2t(t-r-1). If both x,y>=2 and m>=13 then t>=2(r-2)>=r+1 and the correction is nonnegative. If one entry is zero the squared cost is F²; if one is one the squared cost is F²-4(r-1). For s=r+1, if feasible, the identity has nonnegative correction (indeed f_m(s)=F). Thus for p=2 the balanced witness attains sqrt(F²-4(r-1)). For fixed 1<=p<2 the only potentially improving split is {1,r-1}; its p-power sum is (m-1)^p+(F-2)^p. The mean-value inequality F^p-(F-2)^p<=2p F^{p-1} shows this is at least F^p once m^{2-p}>=2p 2^p/4^{p-1}, using m-1>=m/2 and F<=m²/4. This proves the lower bound F for every fixed p<2, matching the known upper.

For the odd m, p=2 upper bound, choose a balanced partition of an arbitrary triangle-free G whose total internal edge count is at most F. If total<=F-1 its 2-norm is <=F-1<sqrt(F²-4(r-1)). If total=F and at least two parts have edges, the squared norm is <=(F-1)²+1<=F²-4(r-1), by concentrating all but a unit in one part. Otherwise a single part H has F edges and the other two parts are independent. By the equality case of Mantel's theorem H is K_{r,r+1}; denote the small and large shores S,T. Each vertex outside H has neighbors in at most one of S,T, by triangle-freeness.

If an outside vertex v has at most r-1 neighbors in H, swap it with any u in S. Removing u deletes r+1 edges, adding v creates at most r-1 in H, so at most F-2 remain. If v has neighbors in S and at least r neighbors in H, its neighborhood in H is exactly S; swap it with a neighbor u in S for the same conclusion. The part acquiring u has at most m-1 edges because it was independent, and the third stays independent. Therefore squared cost <=(F-2)²+(m-1)²=F²-4(r-1).

If neither case applies to any outside vertex, every outside vertex sees at least r of the r+1 vertices in T and no S vertices. Any two outside vertices have a common neighbor in T, since 2r>r+1 for r>1, and hence are not adjacent. Thus G is a subgraph of K_{r+1,3m-r-1} with shore T. Split T as evenly as possible among the three parts, filling remaining slots arbitrarily. Each part spans at most q(m-q), q=ceil((r+1)/3). For m>=301, q/m<=1/6+1/m<0.17; the squared cost is at most 3(0.17*0.83)^2 m^4 <0.06 m^4. Meanwhile F²-4(r-1)>0.06 m^4 for m>=301 by direct substitution F=(m²-1)/4. This completes the proof for all sufficiently large odd m. No unproved graph stability is used in this argument.

### Equality classification for even m

When m is even and 1<=p<=2, any maximizing graph also attains D_{3,1}=m²/4. The cited theorem restricts it to K_{m/2,5m/2} or K_{3m/2,3m/2}. The latter always attains the value. For the former its low minority allocation has three parts summing m/2; its high minority allocation is a single occupancy m/2. For fixed p define p*=log(3)/log(9/5). We show the former attains F exactly whenever p<=p*, and fails for every sufficiently large even m when p>p*.

A useful continuous inequality, for every h>=2, y_i>=0, sum y_i=1 and 1<=p<=2, is

min sum [y_i(2-y_i)]^p = min(1, h[(2h-1)/h²]^p).

For p=1 concavity gives the concentrated minimum. For p>1 the derivative of g(y)=[y(2-y)]^p is zero at 0 and 1 and positive between them; a minimizer with a zero entry and two or more positive entries cannot exist (a transfer from an interior positive entry to the zero lowers cost). At an interior minimizer, g' is equal on all coordinates. Because g' increases and then decreases strictly, there are at most two coordinate sizes and no two coordinates can lie strictly in the decreasing branch (the second variation in opposite directions would be negative). Thus either all coordinates equal, or one larger B and h-1 equal smaller A=(1-B)/(h-1). Set s=h-1, z=1-B. The derivative of the cost as B increases has the sign of R(z)-1, where
R(z)=s^{2p-1} z^{2-p}(1-z²)^{p-1}/[(s-z)(2s-z)^{p-1}],
0<z<=s/(s+1).
The second derivative of log R is affine in p. At p=1 it is -1/z²+1/(s-z)²<=0. At p=2 it equals -1/(1-z)²-1/(1+z)²+1/(s-z)²+1/(2s-z)²<=0, since s>=1 and 2s-z>=1+z on this interval. Hence log R is concave. Since log R at the right endpoint is zero, along increasing z its sign can change only from negative to positive before reaching that endpoint. Along increasing B the sign thus changes only positive to negative, or is constant. No interior value gives a strict minimum below both endpoints; equal all and concentrated yield the two claimed values.

Apply with h=3 and y_i=2x_i/m, giving the cost ratio min(1,3(5/9)^p). For p<=p* the ratio is one and the concentrated integer allocation attains it. For p>p*, approximate the equal split by integer occupancies (error tends to zero after normalization); eventually its cost ratio is strictly below one. This supplies the stated classification. It is only asserted for even m and fixed p in [1,2].

## 4. Proof of Theorem C

Scale minority occupancies by m, writing phi(x)=x(1-x) on [0,1/2]. For p>1, phi(x)^p is convex up to x_*=(1-1/sqrt(2p-1))/2 and concave thereafter; u_*=phi(x_*)=(p-1)/(4p-2). For k>=3,p>=6 define Z0=k^{1/p}phi(1/(k+1)). Then
Z0<=3^{1/6}*3/16<113/500<5/22<=u_*,
by monotonicity in p and k (the latter follows by differentiating log[k^{1/p}k/(k+1)^2]).

In residue block j set h=k-j,l=j+1, h+l=k+1. Let s=r/m. At least one of s/h,(1-s)/l is <=1/(k+1), since their weighted mean is 1/(k+1). A feasible uniform continuous allocation therefore bounds the minimum norm by Z0. Every term phi(y) of an actual minimizer is <=Z0<u_*, and so its minority occupancies lie in the convex region. Jensen implies every minimizing orientation admits a uniform allocation. If m>=200(k+1), rounding the feasible small-average orientation to neighboring integer occupancies makes each occupancy at most (1+1/200)/(k+1); concavity of phi and phi(0)=0 bound its norm by (1+1/200)Z0, still strictly below u_*. All integer minimizing minority occupancies likewise lie in the convex region. Thus the exact finite formula for all residues in this range is
D^p=min(U_h(r),U_l(m-r)),
where U_h(t)=(h-b)c(q)+b c(q+1), q=floor(t/h), b=t-hq; set U_h=+infinity if t>hM. The continuous analogue is the min of h^{1/p}phi(s/h) and l^{1/p}phi((1-s)/l) on their respective feasible domains. The maximum over s lies at the unique crossing on the convex branch.

Define phi_inverse(u)=(1-sqrt(1-4u))/2 and Psi_h(z)=h phi_inverse(z h^{-1/p}). The crossing z_h is uniquely defined by Psi_h(z)+Psi_l(z)=1; these functions increase strictly and the crossing occurs in (0,Z0]. The residue profile can equivalently be described as the largest feasible minority mass with each norm at most z. At z<=Z0, Psi_h is strictly concave as a function of real h>=1: writing u=z h^{-1/p}, its second derivative is
-u/(p² h)*[(p-1)phi_inverse'(u)-u phi_inverse''(u)]<0
because u<=Z0<u_*. Thus Psi_h+Psi_{k+1-h} takes its minimum over [1,k] uniquely at h=1,k. Their crossing z_h accordingly takes its maximum uniquely at those endpoints. At h=k,l=1, equality of uniform costs simplifies to k^{1/p}(s/k)(1-s/k)=s(1-s), so the positive root is R=(1-eta)/(1-eta/k), eta=k^{1/p-1}. This root lies in (1/2,1), with the high minority orientation 1-R<1/2. Hence z_ext=R(1-R). This proves the limiting value n^{-2}B=z_ext/k², since integer approximation errors go to zero.

For clarity, explicit sufficient finite thresholds can be given. Write t0=phi(1/(k+1)) and
C1=7 t0/(24 p² k^{1+1/p}), g=C1(k-2)/(4(k+1)).
Every crossing z_h>=t0, since at t0 each phi_inverse(t0 h^{-1/p})<=1/(k+1). On z between crossings, Psi_h''<=-C1 in the h variable, as p-1-2u/(1-4u)>=7/24 for u<=113/500, and phi_inverse'(u)>=1. Strong concavity gives Psi_h+Psi_{k+1-h} exceeding the endpoint value by at least C1(h-1)(k-h) for interior integer h. Meanwhile the z-derivative is at most 4(k+1), since phi_inverse'(u)<=1/sqrt(1-4*113/500)<4. Therefore interior crossing values are at least g below the endpoint value. Rounding a continuous feasible minimizing orientation loses at most k^{1/p}/m in norm by the Lipschitz bound for phi and Minkowski; its occupancies are near averages below phi_inverse(Z0)<0.35, so rounding remains feasible when m>=200(k+1). An extreme block at the nearest integer to Rm attains at least z_ext-1/(2m), by the local Lipschitz bound 1 for both continuous branches and the rounding lower bound. Thus m>2(k^{1/p}+1)/g excludes every interior block.

Within the extreme block the low uniform continuous powered cost L(s)=k phi(s/k)^p increases strictly, while high cost H(s)=phi(s)^p decreases on s>=1/2. The rounded low cost exceeds L(s) by at most K/m² where K=k p(p-1)/2 * (1/4)^{p-2}; this follows by Taylor's theorem (the first-order errors sum to zero and the second derivative is bounded above by p(p-1)(1/4)^{p-2}). For s in [R/2,R], L'(s)>=d0=(p/3)(3/(16k))^{p-1}, since R>1/2 and k>=3. Thus if m>K/d0 and m is sufficiently large that floor(Rm)/m>R/2, every a<=floor(Rm)-1 has rounded low cost <L(R) (use monotonicity for smaller a). If the floor candidate chooses low, monotonicity already dominates every earlier a; if it chooses high, its cost >=H(R)=L(R). For a>=ceil(Rm)+1, high is strictly decreasing and ceil chooses high since rounded low is at least continuous low>=H. The only possible maximizers are floor(Rm),ceil(Rm). In the floor-low case possible earlier ties are excluded by strict increase of U_k(a) for these small averages (every incremental cost is positive). This proves the exact eventual two-candidate rule.

The lower endpoint p=1 and qualitative large-p graph extremizer assertion should not be regarded as new results. For intermediate exponents p>2, no claim is made that the graph extremum is attained by a complete bipartite graph outside the range of the cited theorem.

See [literature and reproduction](LITERATURE.md).
