# Weighted box certificates for ternary separating codes

Research note. AI-assisted, not peer reviewed. No absolute priority claim.

## Problem and dated baseline

Costa and Della Fiore, *Sunflowers and Friends: New Bounds via Quasi-Additivity*, arXiv:2612.41326v1 (24 December 2026), Table 1 case I and Theorem 4.1, https://arxiv.org/html/2612.41326v1. Let W_I(n) be the largest size of C ⊆ {0,1,2}^n such that every triple of distinct words has a coordinate with multiset 001, 002, or 112. Their stated bound is W_I(n) ≤ (2n+1) B^n, B < 2.683447; the attached baseline-check.js proves B > 2.683445 using their variational formula. The capacity exists; its value is not determined here. Case II, which additionally allows 012 as a separating coordinate, is NOT addressed by the improvement below. This work builds upon the local interpolation arguments of that paper, especially Lemmas 2.2–2.3.

**Theorem.** For every n ≥ 1,
W_I(n) ≤ (2n+1) (2.5872)^n.
The comparison uses an exact rational certificate, not a floating-point optimizer's output. The quoted public exponential upper bound is reduced by approximately 3.59%. This is an exponential improvement for this particular code problem, not a solution of the sunflower conjecture.

## General weighted-box theorem

Let Q be a finite alphabet, k ≥ 2, and let a coordinate relation S ⊂ Q^k be invariant under permutations of participants. A code C ⊆ Q^n is strong if every tuple in C^k not consisting of k copies of one word has some coordinate lying in S. Suppose further that C is contained in a single layer of an additive potential Σ_j h(A_j), for a real-valued h:Q→R.

For every nonempty domain D ⊆ Q choose a basis of rational-valued functions on D, including 1, and assign nonnegative costs to its basis elements, with 1 of cost zero. For a product box H=(D_1,...,D_n), equip its product basis with the sum of costs. Put Z_D = Σ_b exp(-cost(b)). Let d(A,H) be the least cost bound t such that the singleton indicator of A, as a function on the finite set C∩H, is in the span of restrictions of basis functions of cost at most t.

First, for each H:
Σ_{A∈C∩H} exp(-d(A,H)) ≤ ∏_j Z_{D_j}. (1)
Indeed, all singleton indicators with d≤t are independent and contained in the restricted filtration of cost ≤t. Their number is at most the number of product basis vectors of cost ≤t. Integrate this inequality against exp(-t) dt over t≥0, using exp(-d)=∫_d^∞ exp(-t) dt. This proof permits arbitrary real nonnegative costs and does not require integer degrees.

For every a∈Q choose a permutation-invariant random local pattern ω=(D_1,...,D_k), with a∈D_i and h(b)≥h(a) for every b in the common intersection. Require moreover that equality h(b)=h(a) in that intersection forces b=a. Each pattern must possess a rational-valued function P_ω on the local product box, equal to 1 at (a,...,a), vanishing on S intersected with that box, and lying in the product filtration of cost ≤c_ω. Denote the common marginal law of D_i by q_a(D).

Fix A∈C. Independently draw local patterns at all its coordinates, producing boxes H_1,...,H_k, all containing A. The product of all local factors P is the indicator of (A,...,A) on (C∩H_1)×...×(C∩H_k). In fact a nonzero product requires all its words to be equal, by the strong-code requirement; their common word B has h(B_j)≥h(A_j) at every coordinate and the same sum, forcing B=A by the local equality assumption.

Write d_i=d(A,H_i). There exists a rational linear functional ℓ_i on functions on C∩H_i which sends the singleton indicator of A to 1 and annihilates the restricted filtration of cost < d_i. This follows from the definition of minimal cost and extension of a linear functional on a direct sum of a subspace and a one-dimensional complement. Applying the tensor product of these functionals to P gives 1. If Σ_i d_i exceeded Σ_j c_{ω_j}, then every product-basis term of P would have at least one participant block of cost <d_i and would be annihilated. Consequently,
Σ_i d_i ≤ Σ_j c_{ω_j}. (2)

Choose a probability R(D)>0 on all nonempty domains D. Average (1) divided by ∏_j Z_{D_j} over iid domains drawn from R. This gives
1 ≥ Σ_{A∈C} Σ_{H∋A} exp(-d(A,H)) ∏_j R(D_j)/Z_{D_j}.
Restrict each inner sum to boxes in the support of the corresponding product q_{A_j}. Reexpress the restricted inner sum as the expectation of exp(-d(A,H_i)) ∏_j R(D_{ij})/[q_{A_j}(D_{ij}) Z_{D_{ij}}] for any participant i, since the random H_i has exactly that marginal law. Thus the inner sum is at least the mean of these expectations over i. Apply arithmetic-geometric mean pointwise, use (2), and use independence across coordinates. The resulting bound on the inner sum is ∏_j K_{A_j}, where
K_a = E_ω [ exp(-c_ω/k) ∏_{i=1}^k ( R(D_i)/(q_a(D_i) Z_{D_i}) )^{1/k} ].
This expression never divides by zero because it is evaluated on the support of the pattern law.

In particular |C| ≤ (min_a K_a)^(-n). Jensen's inequality gives the convenient sufficient criterion
log K_a ≥ -S_a, where S_a = Σ_D q_a(D) log(q_a(D) Z_D/R(D)) + E_ω c_ω/k.
Terms with q=0 are omitted. Therefore |C| ≤ exp(n max_a S_a). All assertions above hold on any finite alphabet satisfying the stated assumptions. The theorem is a weighted extension of the interpolation/dimension strategy in Costa–Della Fiore; no blanket claim of priority for that underlying strategy is made.

## Specialization to ternary case I

Take a largest common sum-of-digits layer C from the original code. It contains at least W_I(n)/(2n+1) words. C is strong: if a tuple with precisely two equal words u,u and one unequal word v has no separating coordinate, u_j ≥ v_j for each j, contradicting equal sums unless u=v. Distinct triples already separate by definition. This layer reduction is standard and appears in the baseline paper.

Represent domains by masks 1={0}, 2={1}, 3={0,1}, 4={2}, 5={0,2}, 6={1,2}, 7={0,1,2}. Singleton bases consist of 1. Two-element bases consist of 1 and the indicator of the larger element. Their respective positive-cost weights exp(-cost) are:
3: 193/1000, 5: 192/1000, 6: 150/1000.
The domain 7 basis is 1, indicator of a nonzero element, indicator of 2, with respective weights 1, 192/1000, 150/1000. Thus Z_D times 1000, in mask order, is (1000,1000,1193,1000,1192,1150,1342).

Choose R_D times 10000 = (2034,1691,1639,1204,1390,1192,850). Local patterns are in the following table; each listed multiset is assigned probability p/1000 and symmetrized uniformly over the six argument permutations. The last column is exp(-c_ω). 

| anchor | masks | p | weight |
|---|---|---:|---:|
| 0 | 1,1,1 | 527 | 1 |
| 0 | 3,3,3 | 205 | .193 |
| 0 | 5,5,7 | 268 | .192 |
| 1 | 2,2,3 | 771 | 1 |
| 1 | 6,6,7 | 229 | .150 |
| 2 | 4,4,7 | 266 | 1 |
| 2 | 4,5,6 | 734 | 1 |

If weight=1 use P_ω=1 (no separating tuple exists on the local product). Otherwise use P_ω=1-Σ_i 1_{x_i>a}. Every summand is one of the chosen basis functions with the specified cost. For each of the seven patterns the minimum common symbol is a. Direct exhaustive inspection of 42 tuples in the unsymmetrized local boxes proves the factor requirements; invariance under permutations verifies all their symmetrizations. The attached exact checker performs this inspection.

The resulting q_a(D) numerators over 3000 are
a=0: (1581,0,615,0,536,0,268)
a=1: (0,1542,771,0,0,458,229)
a=2: (0,0,0,1266,734,734,266).

The terms exp(S_a) are approximately 2.587141806, 2.587161314, 2.587101876. For an exact comparison, write r_D=10000R(D), t_D=1000Z_D, q_D=3000q_a(D), and for a positive cost pattern let v=1000 exp(-c_ω), p=1000Pr(ω). Then exp(S_a)<25872/10000 is equivalent to
10000^3000 ∏_D(q_D t_D)^{q_D} ∏_{ω:c>0}1000^{p}
< 25872^3000 ∏_D(300 r_D)^{q_D} ∏_{ω:c>0}v^{p}.
All three inequalities hold by integer arithmetic. No optimizer or unverified real comparison enters the theorem.

## Limitations and reproducibility

Run node verify.js. The exact checker needs only integer arithmetic. Run node independent.js for a separately written exact certificate using rational products and all permuted boxes. See [LITERATURE.md](LITERATURE.md) for the comparison with related work. Run node baseline-check.js to verify the strict comparison with the published variational constant. This theorem concerns case I only; it does not determine the capacity, supply a sharp lower bound, or settle case II.
