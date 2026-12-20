# The Kneser edge-scramble cut and its exact threshold

**Attribution correction.** The cut posed in [Ballinas–Caine–Hopkins–Rivera Laboy, v2, Conjecture 5.5](https://arxiv.org/html/2609.00258v2#S5.SS2) is already a consequence of [Jixiang Meng, On restricted edge-connectivity of graphs (2002)](https://www.sciencedirect.com/science/article/pii/S0012365X01002321), which gives restricted-cut optimality for connected edge-transitive nonstars. Ordinary Kneser graphs are edge-transitive, and the degree is at least three. In fact [Yu–Xu–Wu–Zheng (2024)](https://doi.org/10.1142/S012905412350017X) explicitly give super restricted edge-connectivity for every Kneser graph in this range. Their author abstract states the unrestricted parameters. This audit supersedes the preliminary literature gap in README. We make **no claim to a new solution to the cut question**. Below is a self-contained alternative cut proof plus precise analysis of the resulting one-scramble threshold, not of the unknown optimal gonality threshold.

## Exact cut

Fix integers k>=2 and n>=2k+1; put N=C(n,k) and d=C(n-k,k). Any partition in which each part contains an edge must cut at least 2(d-1) edges. Equality holds precisely when one side is an edge. In particular the minimum cut is 2(d-1).

Let S be the smaller part, of size s>=2. Its boundary is ds-2e(S). Let a=C(n-k-2,k-2). For any s the spectral lower bound is (d-a)s(1-s/N). For completeness, on the function f_R(X)=1[R subset X], with |R|=j, applying the adjacency matrix gives C(n-k-j,k-j)1[R disjoint X]. Inclusion–exclusion is (-1)^j C(n-k-j,k-j)f_R modulo the span for smaller j. These spans form a nested filtration: the sum of f_T over the j-sets T containing a given (j-1)-set R equals (k-j+1)f_R. The final span is the whole function space. Thus the largest eigenvalue off the constants is at most a, by monotonicity of the binomials and the eigenvalue signs. Apply the adjacency quadratic form to the part indicator minus its mean.

* For s=2 the boundary equals 2d-2 precisely for an edge. Removing endpoints of an edge leaves a nonempty graph of minimum degree at least d-2>=1, so that partition is feasible; also, every component after removal of its boundary has at least two vertices.
* For n=2k+1, the graph has no triangles, d=k+1 and d-a=2. If 3<=s<=2k-1, Mantel gives boundary at least s(k+1-s/2). On this interval its minimum is 3k-3/2>2k by concavity and evaluation at both endpoints. For s>=2k the spectral bound is strictly greater than 2k: the function s(1-s/N) is nondecreasing on [0,N/2], and N>4k. The latter follows from N>=C(2k+1,2)=k(2k+1) for k>=2.
* For n>=2k+2, d>=C(k+2,2)>=2k+2. For 3<=s<=2k the complete-graph bound gives ds-s(s-1)>2d-2 because the difference is (s-2)(d-s-1)>0. For s>=2k+1 the spectral bound is at least (d-a)(2k+1)/2. Here a/d=k(k-1)/((n-k)(n-k-1)) <= k(k-1)/((k+2)(k+1)), so the lower bound is at least d(2k+1)^2/((k+1)(k+2))>2d.

For the comparison to restricted edge-connectivity, deleting any partition boundary with an edge on each side could leave isolated vertices. Such isolates come from independent components within the sides, and each can be moved to the other side without destroying either selected edge or increasing the boundary. More formally, a minimum egg-cut cannot have a vertex with zero neighbors on its own side: moving it strictly decreases the boundary. Thus a minimum egg-cut is a restricted cut. Conversely, for any restricted cut, one surviving component and its complement give a qualifying partition of no greater cut cost. The two numbers therefore agree, independently of our alternative proof.

## Exact scope of the gonality consequence

By Erdős–Ko–Rado, the hitting number of the uniform edge scramble is h=C(n-1,k). Its order is exactly min(h,2(d-1)). It therefore certifies full graph scramble number and divisorial gonality h if and only if 2(d-1)>=h, using the upper bound h from [Ballinas et al., Corollary 3.2](https://arxiv.org/html/2609.00258v2). The 'only if' is about this particular certificate, **not** about either graph invariant. This conditional calculation in Ballinas et al. becomes unconditional by the earlier cut literature. Its exact integer threshold n_E(k) is the first integer n>=2k+1 satisfying the inequality. The ratio (2d-2)/h increases to 2: d/h is a product of the increasing positive factors 1-(k-1)/(n-1-j), 0<=j<k, and -2/h is increasing. 

For example k=3,10,20,50,100 give exact certificate thresholds 12, 140, 569, 3585, 14383, respectively, compared to 16, 156, 611, 3776, 15051 in Theorem 1.1. The earlier conditional sufficient bound Theorem 1.4 gives 14, 140, 575, 3680, 14855, respectively, and is also already unconditional by the known cut result. These are sufficient ranges; no exact lower threshold for the graph invariants is asserted.

## Asymptotic location of the threshold

Write A=k(k-1) and L=log(2). Extend the binomials by their products to real n>=2k+1. For sufficiently large k the continuous equality 2(d-1)=h has a unique solution r_k (indeed at n=2k+1 it fails for every k>=2). Then

    n_E(k) = ceil(r_k),    r_k = A/L + k + L/6 + O(1/k).

Proof: for n of order k^2, the Taylor expansion of the log of the ratio gives, uniformly,
    
    -log(d/h) = A/n + A k/n^2 + A (7k^2-k)/(6n^3) + O(k^5/n^4).

To see this, subtract the logs of the factors n-(j+k) and n-(j+1) in the two products, for j=0,...,k-1. The first three sums of differences of powers, divided by their power indices, are A, Ak, and A(7k^2-k)/6. This term follows by summing (k-1)(3(j+1)^2+3(k-1)(j+1)+(k-1)^2)/3. The elementary Taylor remainder gives the stated uniform bound. Evaluating at n~ck^2 with constants c on either side of 1/L first places the solution in that regime. The -1 in d-1 changes the log by O(1/d), negligible compared to any fixed negative power of k since d>=((n-2k+1)/k)^k. Substituting n=A/L+k+L/6 cancels through order k^-2 (the identity (7k^2-k)/6-k^2=A/6 gives the constant); the residual is O(k^-3). At n of this order, the derivative of log(d/h) is the sum of (k-1)/((n-k-j)(n-1-j)), hence of order k^-2, and the derivative of log(1-1/d) is nonnegative. Monotonicity and the mean-value theorem yield the O(1/k) displacement. It is not justified to remove the error term inside the ceiling.

Reproduction: [verify.mjs](verify.mjs) tests 5,850 exact bounds at range endpoints, independently counts 1,065,423 literal cuts in three small graphs and 16,000 sampled graph cuts, and prints exact thresholds. These controls are not substitutes for the proof.
