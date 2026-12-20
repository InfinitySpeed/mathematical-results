# No universally log-concave corona attachment

Let H be any nonempty finite simple graph, Q(z)=I(H;z), and µ(t)=tQ'(t)/Q(t) at a positive activity t. Let L≥2 be an integer.

**Theorem.** If µ(t)≠1, there is a connected cograph G of order O_{H,t}(L⁴) for which the coefficients of I(G∘H;tx) admit L ordered high points separated by L−1 strictly lower points. In particular I(G∘H;x) has at least L−1 distinct strict local log-concavity failures. No nonempty H is therefore universally log-concave. If H=K_p−e, p≥2, the only tilt t with universal unimodality over G is t=1: ordinary unimodality is the known theorem of Levit–Mandrescu and Pham–Vu, and the conclusion here covers every t≠1. Moreover for H=K_p−e, a connected cograph base of order O(p²L⁴) suffices for L−1 failures of the unweighted log-concavity inequalities, uniformly in p.

“High points” here are not assumed to be strict local maxima at adjacent indices. The claim about the strict local log-concavity inequalities has no plateau ambiguity.

## 1. Corona polynomials and the transfer from tilts

For an N-vertex base, its independent sets S yield the summands x^|S| Q(x)^(N−|S|). A clique K_c has independence polynomial 1+cx; disjoint union multiplies and the join of L graphs adds those polynomials and subtracts L−1. Thus a join of clique unions gives a sum of products of N factors (Q or Q+cx) minus (L−1)Q^N. This is the join mechanism used by Baker/McBee, the Evidence Press clique-corona preprint, and Pham–Vu. The present extension balances the products away from activity 1, including the symmetric attachments that always pass unweighted unimodality.

A positive coefficient sequence a_k is log-concave exactly when successive ratios a_k/a_{k−1} are nonincreasing. The inequalities a_k²≥a_{k−1}a_{k+1} are unchanged after replacing a_k by t^k a_k. Between two high points with an intervening strictly lower point, one of the intervening log-concavity inequalities must fail. If there are ordered high and low points alternating, these failures lie in disjoint open intervals between the successive high points. All coefficients in the support of an independence polynomial are positive, since one can take subsets of a maximum independent set.

## 2. Arbitrary activity without a rationality hypothesis

Fix t>0, y=t/Q(t) and µ=µ(t)≠1. Set R_i=1+iy and θ_i=iy/(1+iy), i=1,2. Set h=log R_2/log R_1. Then 1<h<2 and hθ_1>θ_2: the function (1−1/z)/log z is strictly decreasing for z>1, by log z<z−1. Since H is nonempty, 0<y<1 and R_1<2.

Take m a large integer, g=(L−1)m. For i=0,...,L−1 let B_i be a disjoint union of i m copies of K_2 and floor(h(g−i m)) isolated vertices. Let G be the join of the L branches. The number of base vertices N is at most 2Lg. This is a connected cograph. The i-th polynomial in the sum of products described above has value M_i at t with M/R_1≤M_i≤M, where M=Q(t)^N R_2^g, by rounding down. The subtraction has mass (L−1)M/R_2^g.

Normalize the t-tilted i-th product by its mass. It is the distribution of a sum of N independent random variables supported in [0,d], where d=degree Q≥1. Its variance is at most V=Nd²/4, using the elementary range-variance bound for each factor. Its mean is
  Nµ + (1−µ)[floor(h(g−i m)) θ_1 + im θ_2].
The formula uses that replacing Q by Q+cx changes its mean by (1−µ)cy/(1+cy). The means differ from an arithmetic progression of spacing Δ=m|1−µ|(hθ_1−θ_2) by at most K=|1−µ|θ_1. In particular the spacing constant is positive.

For each ideal center, use the integer interval of radius floor(Δ/8) around the nearest integer; do the same at each midpoint between two consecutive ideal centers. All intervals have the same size and are disjoint for Δ large. If Δ≥32(K+1), the peak interval contains every degree within distance Δ/16 of its actual mean. Each valley interval is at distance at least (j+1/3)Δ from the means j steps farther away on either side. Chebyshev gives at least (1−256V/Δ²)M_i in its own peak interval, while total mass in any valley interval is at most 24 V M/Δ²: use 2 sum_{j≥0}(j+1/3)^−2 ≤ 24 by comparison with the integral. The subtractive term can only help in the valley and removes at most (L−1)M/R_2^g at a peak. Choose m a sufficiently large constant (depending only on H,t) times L² to ensure Δ≥32(K+1), V/Δ²≤1/1024, and (L−1)/R_2^g≤1/8. Peak mass is then at least M/4, valley mass at most 3M/128. Equal widths yield ordered high and lower coefficients by averaging. This proves the asserted O(L⁴) size and the L−1 separate strict failures. For any nonempty H one may take t=2: 2Q'(2)−Q(2)=−1 if deg Q=1 and ≥3 if deg Q≥2.

## 3. Uniform quadratic dependence on the missing-edge attachment order

For Q=1+px+x², put q=2p+2 and choose t>1 from t+t^−1=p+2. Then y=1/q, µ−1=(t−t^−1)/q, and δ=(µ−1)/4≥1/8 for p≥2. Use branch i consisting of 2(g−im) copies of K_q and im copies of K_{3q}. Now the products have exactly equal mass M=Q(t)^N4^g, spacing Δ=mδ, and N=Cm, C=5qL(L−1)/2. Here V≤N (d=2). For example take m=ceil(max(32/δ,1024C/δ²)); the same separated-interval argument works with correction (L−1)/4^g≤1/4. It gives base order O(p²L⁴) and no local minimum over all bases is claimed. In this special family µ(t)=1 iff t=1, which proves the exact universal-tilt assertion using the known result at t=1.

### Explicit independent check

With H=2K1, take G=(2000 K_12) join (1000 K_36) of order 60,000. Its polynomial is
  Q^58000 (Q+12x)^2000 + Q^59000 (Q+36x)^1000 − Q^60000.
There is a strict log-concavity failure at index 11,725 and by symmetry at 108,275. These are polynomial coefficient indices, not graph vertices. Exact arithmetic gives the sign using both the full logarithmic-derivative recurrence and an independent recurrence cancelling one factor (1+x) before constructing coefficients. The graph order 180,000 is only a reproducible witness, not a smallest-order claim.

### Sources and scope

[Levit–Mandrescu, Discrete Applied Mathematics 203 (2016)](https://www.sciencedirect.com/science/article/pii/S0166218X15004825); [Pham–Vu, Theorem 1.1 and §2](https://arxiv.org/html/2612.26438v1); [McBee §4](https://hexagonmath.org/pdf/2611.01250v1); [Evidence Press, Theorem 1 and Corollary 4](https://www.evidencepress.org/releases/clique-corona-unimodality-thresholds/); [AFTD one-vertex base theorem](https://rainwangphy.github.io/aftd-platform/d/op_3930_k1_corona_log_concave/). The critical tilt µ=1 for general nonsymmetric attachments, optimal size dependence and the number of strict adjacent peaks are not settled here. No claim is made to improve the prior K1 leaf minimum-order witness.
