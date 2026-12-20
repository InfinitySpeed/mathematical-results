# Exact occupation decomposition for the directional correction

This is a restricted result, not a proof of D1(5) and not a Marcus frontier or priority claim. Baseline: [Prabha–Pattekar, Conjecture 5.1](https://arxiv.org/html/2612.27459v1), and the [prior-art ledger](README.md). Petkov’s order-six claim concerns the different, undirected inequality.

Let q_1,...,q_m be homogeneous complex forms of a common degree k>=2 in a unitary coordinate frame with e=z_0. Write P=product q_i and use the Fischer squared norm, in which monomial z^a has squared norm a!. For any multiset N of m degree-k monomial exponents, let c_N be the sum of coefficient products over choices from each form that use multiset N. Write a(N)=sum_(b) N_b b, B=N_(k e_0), and W_N=product_b N_b! (b!)^(N_b). Put G=Gram(q_i), H=Gram(z_0^k,q_i) and e_0=(1,0,...,0). Then exactly, for every integer r>=1:

    ||z_0^r P||² = sum_a (a+r e_0)! |sum_(N: a(N)=a)c_N|²,
    per G = sum_N W_N |c_N|²,
    per H − per G = sum_N [k!(B+1)−1] W_N |c_N|².

The first line is polynomial multiplication. For the second, expand each Gram entry in monomials. Each pair of ordered monomial choices contributes only when choices have the same counts, with exactly product_b N_b! matching permutations and factorial weights from the Fischer metric. For H, the fixed extra packet shifts the count of z_0^k by one.

## Theorem (sharp for collision-coherent products)

Assume |sum_(N: a(N)=a)c_N|² >= sum_(N: a(N)=a)|c_N|² for every a. Then

    per H − per G <= [(k!−1)/r!] ||z_0^r P||².

Thus D1 holds at every block count for collision-coherent complex quadrics (k=2,r=1), including arbitrary ranks. Coherence follows if distinct c_N in each fibre have nonnegative pairwise real scalar product, in particular for coefficientwise nonnegative forms up to individual global phases in the same frame. It also follows with arbitrary complex coefficients whenever each total exponent supports at most one nonzero multiset: for example all but one factor monomial, or disjoint coordinate supports.

To prove it, W_N <= a!: divide the a_j labelled occurrences of coordinate j into ordered packets of the given monomial multiset; permuting the packets within each type acts freely, so a!/W_N counts the resulting orbits. Moreover a_0 >= kB. For r>=1,

    [(a_0+r)!/a_0!]/r! >= a_0+1 >= kB+1,
    (k!−1)(kB+1) >= k!(B+1)−1,

since k(k!−1)>=k!. Multiply by a! and sum over a using coherence. The factor is optimal for every k,r; choose q_i nonzero monomials on mutually disjoint coordinates outside z_0. On that example the denominators are positive, W_N=a!, B=a_0=0, and every comparison is equality. For noncoherent products the displayed exact identities still hold, and a negative aggregate gap requires at least one fibre with strictly destructive interference.

## A sectorwise obstruction

In variables z_0,x,y,u,v take q_1=x(x+y), q_2=y(y−x), q_3=u² and q_4=v², all products of linear forms. The x²y²u²v² fibre combines two opposite coefficients, from multisets with {x²,y²} and {xy,xy}. Its first term vanishes while its contribution to per H−per G is 24. This disproves a universal certificate requiring D1 nonnegative on each exponent fibre separately, already on rank-two products. The full inequality is positive: ||z_0 P||²=48, per G=40, per H=80, giving D1=8. This does not refute D1(5).

## Replay

[verify.js](verify.js) uses integer polynomial multiplication with subset-DP permanents, versus independently grouping ordered choices by multisets. It matches all three quantities on 1,200 signed test instances. Additional controls: 600 nonnegative, 600 signed with one mixed factor, 120 disjoint-support equality tests, 120 scalar estimates, 30 sharp constants, and the explicit negative fibre. Complex validity is proved symbolically, not inferred from real tests.
