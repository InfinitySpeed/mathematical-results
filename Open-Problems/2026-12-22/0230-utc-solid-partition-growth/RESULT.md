# A stronger rigorous lower bound for solid-partition growth

Let p_d(n) count finite downsets of cardinality n in the coordinatewise ordered set Z_{>=0}^{d+1}. With natural logarithms,

**liminf(n→∞) log(p_3(n))/n^(3/4) > 1.4437.**

In particular, under the convergence theorem of Kalita–Rolen (arXiv:2612.20968v1), their constant alpha_3 is greater than 1.4437. The lower bound quoted in their introduction was approximately 1.2797. This does not resolve equality with the MacMahon constant (~1.7898) or validate the numerical estimates near 1.82. The argument is elementary and does not rely on the convergence theorem. See STATE-OF-THE-ART.md for source scope and priority caveats.

## 1. Entropy on a shell

Write D=d+1, R(a)=sum(a_i), choose an integer radius r and fixed depth J. Include all points of rank below r-J, exclude all above r+J, and first choose the bits of rank r. From rank r+1 outwards, a point is included with probability one half if all its immediate predecessors are included, and otherwise excluded. Independently conditional on the already exposed bits, toss these coins for each point of the rank. On the lower side from r-1 downwards, analogously omit with probability one half if all immediate successors are omitted, and otherwise include. Same-rank points are incomparable. Every adjacent-rank inequality now holds, so the resulting set is an ideal. The entropy is exactly that of the middle choices plus ln(2) times the expected number of eligible points on the other ranks. This is the entropy chain rule; counting random coins that are unused is not allowed.

For a bulk point at outer distance j in either direction, eligibility means all the rank-r points in its cone have the prescribed bit and all the closer outside-rank coins in that cone succeeded. To prove necessity and sufficiency, descend through all immediate boundary predecessors in the upper case (ascend in the lower case); repeat until rank r. The number of distinct middle bits is C(j+D-1,D-1), and the number of required independent closer coins is U_j=sum_{h=1}^{j-1} C(h+D-1,D-1). There is no assumption that different cone events are independent.

Consequently, fair independent middle bits give the all-dimensional lower bound
  ((D!)^((D-1)/D)/(D-1)!) ln(2) [1+2 sum_{j>=1} 2^(1-C(j+D,D))].
For the infinite sum establish the bound first for fixed J, then take the supremum. At D=4 even J=1 gives about 1.40924066. Boundary points need not follow the bulk formula; discarding their nonnegative entropy is safe, and their count is O(r^(D-2)) for fixed J.

## 2. A finite local variational bound

Project rank r to its first D-1 coordinates. Tile the projected orthant by translates of a fixed rectangular patch T, with V sites. Impose independent copies of any bit law mu on the complete patches; use deterministic bits on the remaining sites. For each of the 2J signed shells and each of the V residue locations, compute P(s,j,x), the probability that all middle bits of the cone take the desired value, using a product of the relevant within-patch marginals. The upper event uses ones; the lower event uses zeros. The middle offsets are all (D-1)-tuples of nonnegative integers of sum at most j, with a sign (minus upper, plus lower). In the bulk these describe the cone exactly because the final coordinate fills the rest. The number of points in rank r is asymptotic to r^(D-1)/(D-1)!; each residue has the proportion 1/V in fixed-width shells, since sites within a constant distance of the simplex faces contribute only O(r^(D-2)). Thus a valid entropy per middle site in natural units is
  E(T,mu,J)=[H(mu)+ln(2) sum_(s,j,x) P(s,j,x) 2^(-U_j)]/V.

To pass to individual cardinalities, let N_+(r)=C(r+J+D,D), the size of the full enclosing simplex. All possible cardinalities lie in an interval of O(r^(D-1)) integers. The number of distinct ideals in the support is at least exp(entropy), so some size m<=N_+(r) realizes at least exp(entropy)/O(r^(D-1)) ideals. For any n>=m the count is nondecreasing: extend the pure first-coordinate axis by n-m points; for fixed m remove exactly that many last axis points to invert. For each n choose the largest r with N_+(r)<=n. Then n is asymptotic to r^D/D!, and the loss of O(log r) in log count is negligible. This proves the claimed all-cardinality liminf bound with factor (D!)^((D-1)/D)/(D-1)! times E(T,mu,J).

## 3. Exact certificate for D=4

For T=[0,2]×[0,2]×[0,31], let k(b) be the number of eligible outer-distance-one cones entirely inside T for assignment b. Choose mu(b)=2^k(b)/Z. Then H(mu) plus ln(2) times the expected number of those internal choices is exactly ln Z. Thus at J=3 compute only crossing cones at distance one and all signed cones at distances two and three.

Transfer on consecutive 3×3 slices: a state is a 9-bit word. For adjacent states p and q, start the weight at 1. Double it for each plus tetrahedron with three vertices in q and one in p, all one; also double for each minus tetrahedron with three vertices in p and one in q, all zero. Precisely, the plus masks in q are (x,y),(x-1,y),(x,y-1), and the bit in p is (x,y); the minus masks in p are (x,y),(x+1,y),(x,y+1), and the bit in q is (x,y). Sum the 31 transfer products over all choices of 32 slices to obtain Z. Pin selected bits before summing for a patch marginal. Multiply pins' numerators for separate patches; Z to the number of patches is the common probability denominator. The submitted replay uses integer arithmetic for all partition functions and marginal ratios.

At distance j, use the common denominator Z^C(j+3,3) times 2^U_j, where U_1=0, U_2=4, U_3=14. The evaluated lower-bound expression (not the true growth constant) lies between 1.443729573528 and 1.443729573529. The exact numerical transcript is in verification/counts.json. Its decimal interval uses only rational arithmetic: reduce logs to arguments in [1,2], sum 64 terms of 2 atanh((x-1)/(x+1)), bound the geometric tail, and bound the radical by a rational fourth-power test (the volume conversion factor to the fourth power is 32/3). This yields the advertised strict inequality without invoking floating-point comparisons. The sum through j=2 alone also exceeds 1.4437. Longer ranges and alternative local laws may improve the lower bound. No claim is made about optimality of the weighting rule or of the patch shape.
